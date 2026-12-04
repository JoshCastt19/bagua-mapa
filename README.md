# Bagua Mapa

Práctica de laboratorio de mapas y geolocalización con Expo SDK 58, TypeScript, `react-native-maps`, `expo-location` y `expo-clipboard`.

## Ejecutar

```bash
npm install
npx expo start
```

Abre el QR con Expo Go SDK 58 en un teléfono con ubicación activada. La app usa ubicación solo en primer plano. El mapa requiere conexión a internet; la búsqueda de direcciones depende del geocodificador disponible en el dispositivo.

## Funciones de la práctica

- Mapa inicial centrado en Bagua y desplazable con el dedo.
- Solicitud de permiso de ubicación en primer plano y seguimiento mientras la app está abierta.
- Marcador azul y coordenadas del teléfono; copiar latitud y longitud al portapapeles.
- Búsqueda de direcciones en Bagua o coordenadas `latitud, longitud`, con validación de rango.
- Marcador morado para el resultado de búsqueda. El marcador azul del GPS continúa actualizándose; buscar o mover el mapa pausa el seguimiento de cámara.
- Botón para volver a centrar la cámara en el teléfono.
- Fichas de hospedajes ficticios desde `data/hospedajes.bagua.json`, incluido un cuarto registro para el ejercicio de ampliación del JSON.

## Comprobaciones y evidencias sugeridas

1. En Expo Go, captura el mapa centrado en tu ubicación y el estado de permiso concedido.
2. Captura las coordenadas visibles y una confirmación del botón **Copiar coordenadas**.
3. Busca `-5.6390, -78.5320`; captura el marcador morado y el azul por separado. Mueve el mapa y usa **Seguir mi ubicación**.
4. Busca una dirección completa de Bagua y captura el resultado. Luego busca `95, -78` y captura el aviso de coordenadas fuera de rango.
5. Toca cada pin naranja y captura nombre, dirección y descripción. Incluye el cuarto hospedaje del JSON.
6. Repite la apertura denegando el permiso y confirma que el mapa base sigue utilizable.

La guía no prescribe un formato formal de entrega de evidencias; estas capturas cubren las comprobaciones que solicita.
