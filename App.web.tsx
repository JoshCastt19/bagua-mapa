import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import hospedajesData from './data/hospedajes.bagua.json';

type Hospedaje = {
  id: string;
  nombre: string;
  direccion: string;
  descripcion: string;
  latitud: number;
  longitud: number;
};

const HOSPEDAJES = hospedajesData as Hospedaje[];
const POSICIONES: Record<string, { top: string; left: string }> = {
  H01: { top: '32%', left: '34%' },
  H02: { top: '51%', left: '54%' },
  H03: { top: '70%', left: '67%' },
  H04: { top: '39%', left: '78%' },
};

export default function App() {
  const [hospedajeActivo, setHospedajeActivo] = useState<Hospedaje | null>(null);
  const [estado, setEstado] = useState('Mapa de Bagua listo · vista web');

  function seleccionarHospedaje(hospedaje: Hospedaje) {
    setHospedajeActivo(hospedaje);
    setEstado(`${hospedaje.nombre} · punto ficticio de práctica`);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.mapCanvas}>
          <View style={styles.park} />
          <View style={[styles.park, styles.parkTwo]} />
          <View style={[styles.road, styles.roadOne]} />
          <View style={[styles.road, styles.roadTwo]} />
          <View style={[styles.road, styles.roadThree]} />
          <View style={[styles.road, styles.roadFour]} />
          <View style={[styles.road, styles.roadFive]} />
          <View style={[styles.road, styles.roadSix]} />
          <View style={[styles.road, styles.roadSeven]} />
          <View style={[styles.road, styles.roadEight]} />
          <View style={[styles.road, styles.roadMain]} />
          <Text style={[styles.streetLabel, { top: '25%', left: '9%' }]}>JR. AMAZONAS</Text>
          <Text style={[styles.streetLabel, { top: '61%', left: '17%' }]}>JR. CAJAMARCA</Text>
          <Text style={[styles.streetLabel, { top: '81%', left: '59%' }]}>JR. LIMA</Text>
          <View style={styles.cityBadge}>
            <Text style={styles.cityEyebrow}>AMAZONAS · PERÚ</Text>
            <Text style={styles.cityName}>Bagua</Text>
          </View>
          <View style={styles.mapNote}>
            <View style={styles.mapNoteDot} />
            <Text style={styles.mapNoteText}>Vista esquemática para navegador</Text>
          </View>

          {HOSPEDAJES.map((hospedaje) => (
            <Pressable
              key={hospedaje.id}
              style={({ pressed }) => [
                styles.marker,
                POSICIONES[hospedaje.id],
                hospedajeActivo?.id === hospedaje.id && styles.markerSelected,
                pressed && styles.pressed,
              ]}
              onPress={() => seleccionarHospedaje(hospedaje)}
              accessibilityRole="button"
              accessibilityLabel={`Ver ${hospedaje.nombre}`}
            >
              <Text style={styles.markerText}>{hospedaje.id}</Text>
            </Pressable>
          ))}

          {hospedajeActivo && (
            <View style={[styles.mapCallout, POSICIONES[hospedajeActivo.id]]}>
              <Text style={styles.mapCalloutTitle}>{hospedajeActivo.nombre}</Text>
              <Text style={styles.mapCalloutText}>{hospedajeActivo.direccion}</Text>
            </View>
          )}
        </View>

        <View style={styles.statusPill} accessibilityLiveRegion="polite">
          <View style={[styles.statusDot, hospedajeActivo && styles.statusDotActive]} />
          <Text style={styles.statusText} numberOfLines={2}>{estado}</Text>
        </View>

        <View style={styles.panel}>
          <View style={styles.headingRow}>
            <View style={styles.headingText}>
              <Text style={styles.eyebrow}>MAPA INTERACTIVO</Text>
              <Text style={styles.title}>Explorar Bagua</Text>
            </View>
            <View style={styles.badge}><Text style={styles.badgeText}>VISTA WEB</Text></View>
          </View>

          <Text style={styles.coordinates}>
            {hospedajeActivo
              ? `Lat ${hospedajeActivo.latitud.toFixed(6)}   ·   Lon ${hospedajeActivo.longitud.toFixed(6)}`
              : 'Toca un pin naranja para ver su ficha de ejemplo.'}
          </Text>

          <View style={styles.placesHeading}>
            <Text style={styles.placesTitle}>Hospedajes ficticios</Text>
            <Text style={styles.placesHint}>Selecciona un pin o una ficha</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.placesList}>
            {HOSPEDAJES.map((hospedaje) => (
              <Pressable
                key={hospedaje.id}
                style={({ pressed }) => [
                  styles.placeChip,
                  hospedajeActivo?.id === hospedaje.id && styles.placeChipActive,
                  pressed && styles.pressed,
                ]}
                onPress={() => seleccionarHospedaje(hospedaje)}
              >
                <View style={styles.placeDot} />
                <Text style={[styles.placeName, hospedajeActivo?.id === hospedaje.id && styles.placeNameActive]} numberOfLines={1}>
                  {hospedaje.nombre.replace('Hospedaje de ejemplo ', '')}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {hospedajeActivo && (
            <View style={styles.callout}>
              <Text style={styles.calloutTitle}>{hospedajeActivo.nombre}</Text>
              <Text style={styles.calloutAddress}>{hospedajeActivo.direccion}</Text>
              <Text style={styles.calloutDescription}>{hospedajeActivo.descripcion}</Text>
            </View>
          )}
          <Text style={styles.note}>Para GPS, geocodificación y mapa real, ejecuta la app móvil en Expo Go.</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: '100vh' as unknown as number, backgroundColor: '#eaf0ed' },
  mapCanvas: {
    ...StyleSheet.absoluteFill, overflow: 'hidden', backgroundColor: '#e9f0ea',
  },
  park: { position: 'absolute', top: '36%', left: '9%', width: '16%', height: '14%', backgroundColor: '#cde2c7', borderRadius: 18, transform: [{ rotate: '-12deg' }] },
  parkTwo: { top: '68%', left: '77%', width: '13%', height: '16%', backgroundColor: '#d4e7cf', transform: [{ rotate: '18deg' }] },
  road: { position: 'absolute', height: 11, backgroundColor: '#fffdf5', borderWidth: 1, borderColor: '#e2ded2', borderRadius: 12 },
  roadOne: { top: '18%', left: '-8%', width: '116%', transform: [{ rotate: '7deg' }] },
  roadTwo: { top: '36%', left: '-8%', width: '116%', transform: [{ rotate: '-5deg' }] },
  roadThree: { top: '56%', left: '-8%', width: '116%', transform: [{ rotate: '4deg' }] },
  roadFour: { top: '76%', left: '-8%', width: '116%', transform: [{ rotate: '-7deg' }] },
  roadFive: { top: '95%', left: '-8%', width: '116%', transform: [{ rotate: '3deg' }] },
  roadSix: { top: '-6%', left: '20%', width: '114%', transform: [{ rotate: '83deg' }] },
  roadSeven: { top: '-6%', left: '49%', width: '114%', transform: [{ rotate: '95deg' }] },
  roadEight: { top: '-6%', left: '76%', width: '114%', transform: [{ rotate: '86deg' }] },
  roadMain: { top: '47%', left: '-8%', width: '116%', height: 15, backgroundColor: '#f5d59b', borderColor: '#e8c27e', transform: [{ rotate: '-2deg' }] },
  streetLabel: { position: 'absolute', color: '#9aa59d', fontSize: 8, fontWeight: '700', letterSpacing: 1.2, transform: [{ rotate: '-3deg' }] },
  cityBadge: { position: 'absolute', top: 28, left: 22, padding: 13, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.9)', elevation: 3 },
  cityEyebrow: { color: '#718078', fontSize: 8, fontWeight: '800', letterSpacing: 1.2 },
  cityName: { color: '#17413a', fontSize: 23, fontWeight: '800', letterSpacing: -0.7 },
  mapNote: { position: 'absolute', top: 32, right: 20, flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 11, paddingVertical: 8, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.9)' },
  mapNoteDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#0f766e' },
  mapNoteText: { color: '#62736b', fontSize: 9, fontWeight: '600' },
  marker: { position: 'absolute', width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 18, borderWidth: 3, borderColor: '#fff', backgroundColor: '#f97316', elevation: 6, shadowColor: '#7c2d12', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  markerSelected: { backgroundColor: '#c2410c', transform: [{ scale: 1.18 }] },
  markerText: { color: '#fff', fontSize: 9, fontWeight: '900' },
  mapCallout: { position: 'absolute', maxWidth: 185, padding: 9, borderRadius: 11, backgroundColor: '#fff', elevation: 5, transform: [{ translateY: -48 }] },
  mapCalloutTitle: { color: '#102a43', fontSize: 10, fontWeight: '800' },
  mapCalloutText: { color: '#627d98', fontSize: 8, marginTop: 3 },
  statusPill: { position: 'absolute', top: 10, left: 16, right: 16, flexDirection: 'row', alignItems: 'center', gap: 9, maxWidth: 560, alignSelf: 'center', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.96)', elevation: 4, shadowColor: '#0f172a', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#0f766e' },
  statusDotActive: { backgroundColor: '#f97316' },
  statusText: { flex: 1, color: '#334155', fontSize: 12, fontWeight: '600' },
  panel: { position: 'absolute', left: 12, right: 12, bottom: 8, alignSelf: 'center', maxWidth: 560, padding: 16, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.98)', elevation: 8, shadowColor: '#0f172a', shadowOpacity: 0.16, shadowRadius: 18, shadowOffset: { width: 0, height: 6 } },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  headingText: { flex: 1 },
  eyebrow: { color: '#64748b', fontSize: 9, fontWeight: '800', letterSpacing: 1.3, marginBottom: 2 },
  title: { color: '#102a43', fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  badge: { paddingHorizontal: 9, paddingVertical: 6, borderRadius: 9, backgroundColor: '#e6fffb' },
  badgeText: { color: '#0f766e', fontSize: 9, fontWeight: '800', letterSpacing: 0.8 },
  coordinates: { color: '#627d98', fontSize: 10, marginBottom: 11 },
  placesHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  placesTitle: { color: '#102a43', fontSize: 12, fontWeight: '800' },
  placesHint: { color: '#8793a4', fontSize: 9 },
  placesList: { gap: 7, paddingBottom: 2 },
  placeChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 8, borderWidth: 1, borderColor: '#e0e7ef', borderRadius: 12, backgroundColor: '#fff' },
  placeChipActive: { borderColor: '#fb923c', backgroundColor: '#fff7ed' },
  placeDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#f97316' },
  placeName: { maxWidth: 122, color: '#425466', fontSize: 10, fontWeight: '700' },
  placeNameActive: { color: '#9a3412' },
  callout: { marginTop: 9, padding: 10, borderRadius: 12, backgroundColor: '#fff7ed' },
  calloutTitle: { color: '#102a43', fontSize: 12, fontWeight: '800', marginBottom: 3 },
  calloutAddress: { color: '#334e68', fontSize: 10, marginBottom: 2 },
  calloutDescription: { color: '#627d98', fontSize: 9, lineHeight: 14 },
  note: { color: '#94a3b8', fontSize: 8, textAlign: 'center', marginTop: 8 },
  pressed: { opacity: 0.78 },
});
