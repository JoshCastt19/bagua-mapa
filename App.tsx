import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Location from 'expo-location';
import MapView, { Callout, Marker, type Region } from 'react-native-maps';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import hospedajesData from './data/hospedajes.bagua.json';

type Punto = { latitude: number; longitude: number };
type Hospedaje = {
  id: string;
  nombre: string;
  direccion: string;
  descripcion: string;
  latitud: number;
  longitud: number;
};

const BAGUA: Region = {
  latitude: -5.639,
  longitude: -78.532,
  latitudeDelta: 0.025,
  longitudeDelta: 0.025,
};
const HOSPEDAJES = hospedajesData as Hospedaje[];

export default function App() {
  const mapaRef = useRef<MapView>(null);
  const seguirRef = useRef(true);
  const [posicion, setPosicion] = useState<Punto | null>(null);
  const [destino, setDestino] = useState<Punto | null>(null);
  const [estado, setEstado] = useState('Solicitando permiso de ubicación…');
  const [consulta, setConsulta] = useState('');
  const [buscando, setBuscando] = useState(false);

  function centrarEn(punto: Punto) {
    mapaRef.current?.animateToRegion(
      { ...punto, latitudeDelta: 0.01, longitudeDelta: 0.01 },
      450,
    );
  }

  useEffect(() => {
    let activo = true;
    let suscripcion: Location.LocationSubscription | undefined;

    async function iniciarSeguimiento() {
      try {
        const permiso = await Location.requestForegroundPermissionsAsync();
        if (!permiso.granted) {
          if (activo) setEstado('Permiso denegado. El mapa sigue disponible.');
          return;
        }

        const primera = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        if (!activo) return;

        const puntoInicial = {
          latitude: primera.coords.latitude,
          longitude: primera.coords.longitude,
        };
        setPosicion(puntoInicial);
        centrarEn(puntoInicial);
        setEstado('Ubicación activa en primer plano');

        suscripcion = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.Balanced,
            distanceInterval: 5,
            timeInterval: 2000,
          },
          (lectura) => {
            if (!activo) return;
            const nuevoPunto = {
              latitude: lectura.coords.latitude,
              longitude: lectura.coords.longitude,
            };
            setPosicion(nuevoPunto);
            if (seguirRef.current) centrarEn(nuevoPunto);
          },
          (razon) => {
            if (activo) setEstado(`Error de ubicación: ${razon}`);
          },
        );

        if (!activo) suscripcion.remove();
      } catch {
        if (activo) setEstado('No se pudo iniciar la ubicación. Revisa GPS y permisos.');
      }
    }

    void iniciarSeguimiento();
    return () => {
      activo = false;
      suscripcion?.remove();
    };
  }, []);

  async function copiarCoordenadas() {
    if (!posicion) {
      Alert.alert('Ubicación pendiente', 'Espera la primera lectura del teléfono.');
      return;
    }
    const texto = `${posicion.latitude.toFixed(6)}, ${posicion.longitude.toFixed(6)}`;
    await Clipboard.setStringAsync(texto);
    Alert.alert('Coordenadas copiadas', texto);
  }

  async function buscarLugar() {
    Keyboard.dismiss();
    const entrada = consulta.trim();
    if (!entrada) {
      Alert.alert('Búsqueda vacía', 'Escribe una dirección o latitud, longitud.');
      return;
    }

    setBuscando(true);
    try {
      let punto: Punto;
      const par = entrada.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
      if (par) {
        punto = { latitude: Number(par[1]), longitude: Number(par[2]) };
        if (Math.abs(punto.latitude) > 90 || Math.abs(punto.longitude) > 180) {
          throw new Error('Las coordenadas deben estar entre -90/90 y -180/180.');
        }
      } else {
        const resultados = await Location.geocodeAsync(
          `${entrada}, Bagua, Amazonas, Perú`,
        );
        if (resultados.length === 0) {
          throw new Error('No se encontró esa dirección. Prueba con una dirección más completa.');
        }
        punto = { latitude: resultados[0].latitude, longitude: resultados[0].longitude };
      }

      setDestino(punto);
      seguirRef.current = false;
      centrarEn(punto);
      setEstado('Resultado seleccionado. El GPS continúa actualizando el marcador.');
    } catch (error) {
      Alert.alert(
        'No se pudo buscar',
        error instanceof Error ? error.message : 'Revisa el texto y la conexión a internet.',
      );
    } finally {
      setBuscando(false);
    }
  }

  function volverASeguir() {
    if (!posicion) {
      Alert.alert('Ubicación pendiente', 'Espera la primera lectura del teléfono.');
      return;
    }
    seguirRef.current = true;
    setDestino(null);
    centrarEn(posicion);
    setEstado('La cámara sigue tu ubicación');
  }

  function dejarDeSeguirAlMoverMapa() {
    if (!seguirRef.current) return;
    seguirRef.current = false;
    setEstado('Mapa movido manualmente. El GPS sigue activo.');
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <MapView
          ref={mapaRef}
          style={StyleSheet.absoluteFill}
          initialRegion={BAGUA}
          onPanDrag={dejarDeSeguirAlMoverMapa}
          showsUserLocation={false}
          showsMyLocationButton={false}
          showsCompass
          loadingEnabled
        >
          {posicion && (
            <Marker coordinate={posicion} title="Mi ubicación" pinColor="#2563eb" />
          )}
          {destino && (
            <Marker coordinate={destino} title="Resultado de búsqueda" pinColor="#7c3aed" />
          )}
          {HOSPEDAJES.map((hospedaje) => (
            <Marker
              key={hospedaje.id}
              coordinate={{ latitude: hospedaje.latitud, longitude: hospedaje.longitud }}
              title={hospedaje.nombre}
              pinColor="#f97316"
            >
              <Callout tooltip>
                <View style={styles.callout}>
                  <Text style={styles.calloutTitle}>{hospedaje.nombre}</Text>
                  <Text style={styles.calloutAddress}>{hospedaje.direccion}</Text>
                  <Text style={styles.calloutDescription}>{hospedaje.descripcion}</Text>
                  <Text style={styles.demoTag}>PUNTO FICTICIO DE PRÁCTICA</Text>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>

        <View style={styles.statusPill} accessibilityLiveRegion="polite">
          <View style={[styles.statusDot, posicion ? styles.statusDotActive : null]} />
          <Text style={styles.statusText} numberOfLines={2}>{estado}</Text>
        </View>

        <View style={styles.panel}>
          <View style={styles.panelHeading}>
            <View>
              <Text style={styles.eyebrow}>MAPA INTERACTIVO</Text>
              <Text style={styles.title}>Explorar Bagua</Text>
            </View>
            <View style={styles.pinLegend}>
              <View style={styles.legendRow}><View style={[styles.legendDot, { backgroundColor: '#2563eb' }]} /><Text style={styles.legendText}>Tú</Text></View>
              <View style={styles.legendRow}><View style={[styles.legendDot, { backgroundColor: '#f97316' }]} /><Text style={styles.legendText}>Hospedajes</Text></View>
            </View>
          </View>

          <Text style={styles.coordinates}>
            {posicion
              ? `Lat ${posicion.latitude.toFixed(6)}   ·   Lon ${posicion.longitude.toFixed(6)}`
              : 'Coordenadas pendientes de lectura'}
          </Text>

          <View style={styles.searchRow}>
            <TextInput
              style={styles.input}
              value={consulta}
              onChangeText={setConsulta}
              onSubmitEditing={() => void buscarLugar()}
              placeholder="Dirección o -5.639, -78.532"
              placeholderTextColor="#8793a4"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              accessibilityLabel="Dirección o coordenadas para buscar"
            />
            <Pressable
              style={({ pressed }) => [styles.searchButton, pressed && styles.pressed]}
              onPress={() => void buscarLugar()}
              disabled={buscando}
              accessibilityRole="button"
              accessibilityLabel="Buscar en el mapa"
            >
              {buscando ? <ActivityIndicator color="#fff" /> : <Text style={styles.searchButtonText}>Buscar</Text>}
            </Pressable>
          </View>

          <View style={styles.actionsRow}>
            <Pressable
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
              onPress={() => void copiarCoordenadas()}
              accessibilityRole="button"
            >
              <Text style={styles.secondaryButtonText}>Copiar coordenadas</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
              onPress={volverASeguir}
              accessibilityRole="button"
            >
              <Text style={styles.primaryButtonText}>◎  Seguir mi ubicación</Text>
            </Pressable>
          </View>
          <Text style={styles.hint}>Arrastra el mapa para explorar · toca un pin naranja para ver su ficha</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#e9eef5' },
  statusPill: {
    position: 'absolute', top: 10, left: 16, right: 16, flexDirection: 'row',
    alignItems: 'center', alignSelf: 'center', gap: 9, maxWidth: 460,
    paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.96)', elevation: 4,
    shadowColor: '#0f172a', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
  },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#f59e0b' },
  statusDotActive: { backgroundColor: '#16a34a' },
  statusText: { flex: 1, color: '#334155', fontSize: 12, fontWeight: '600' },
  panel: {
    position: 'absolute', left: 12, right: 12, bottom: 8, alignSelf: 'center',
    maxWidth: 520, padding: 16, borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.98)', elevation: 8,
    shadowColor: '#0f172a', shadowOpacity: 0.16, shadowRadius: 18, shadowOffset: { width: 0, height: 6 },
  },
  panelHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  eyebrow: { color: '#64748b', fontSize: 9, fontWeight: '800', letterSpacing: 1.3, marginBottom: 2 },
  title: { color: '#102a43', fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  pinLegend: { gap: 5 },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 7, height: 7, borderRadius: 4 },
  legendText: { color: '#526174', fontSize: 10, fontWeight: '600' },
  coordinates: { color: '#425466', fontSize: 11, fontVariant: ['tabular-nums'], marginBottom: 10 },
  searchRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  input: {
    flex: 1, minWidth: 0, height: 46, paddingHorizontal: 13, borderWidth: 1,
    borderColor: '#d6dee8', borderRadius: 13, backgroundColor: '#f8fafc',
    color: '#102a43', fontSize: 13,
  },
  searchButton: {
    minWidth: 82, height: 46, alignItems: 'center', justifyContent: 'center',
    borderRadius: 13, backgroundColor: '#0f766e', paddingHorizontal: 14,
  },
  searchButtonText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  actionsRow: { flexDirection: 'row', gap: 8 },
  secondaryButton: {
    flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 13, backgroundColor: '#fff', paddingHorizontal: 8,
  },
  secondaryButtonText: { color: '#334155', fontSize: 12, fontWeight: '700' },
  primaryButton: {
    flex: 1.15, minHeight: 44, alignItems: 'center', justifyContent: 'center',
    borderRadius: 13, backgroundColor: '#1d4ed8', paddingHorizontal: 8,
  },
  primaryButtonText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  pressed: { opacity: 0.78 },
  hint: { color: '#7b8794', fontSize: 9, textAlign: 'center', marginTop: 9 },
  callout: {
    width: 238, padding: 13, borderRadius: 16, backgroundColor: '#fff',
    elevation: 5, shadowColor: '#102a43', shadowOpacity: 0.14, shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  calloutTitle: { color: '#102a43', fontSize: 14, fontWeight: '800', marginBottom: 5 },
  calloutAddress: { color: '#334e68', fontSize: 11, marginBottom: 4 },
  calloutDescription: { color: '#627d98', fontSize: 10, lineHeight: 15 },
  demoTag: { color: '#c2410c', fontSize: 8, fontWeight: '800', letterSpacing: 0.7, marginTop: 9 },
});
