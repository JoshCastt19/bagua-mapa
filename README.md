# Práctica de laboratorio de mapas y geolocalización con Expo SDK 58, TypeScript, `react-native-maps`, `expo-location` y `expo-clipboard`

**Bagua Mapa**

La app abre el mapa en Bagua y, si la persona lo permite, pide la ubicación mientras está en primer plano. El punto azul representa el teléfono; los puntos de hospedaje son ejemplos ficticios que se cargan del archivo JSON. Se puede copiar la lectura de latitud y longitud, buscar una dirección o escribir coordenadas y tocar un pin para consultar su ficha.

## Comprobaciones y evidencias

1. En Expo Go, captura el mapa centrado en tu ubicación y el estado de permiso concedido.
2. Captura las coordenadas visibles y una confirmación del botón **Copiar coordenadas**.
3. Busca `-5.6390, -78.5320`; captura el marcador morado y el azul por separado. Mueve el mapa y usa **Seguir mi ubicación**.
4. Busca una dirección completa de Bagua y captura el resultado. Luego busca `95, -78` y captura el aviso de coordenadas fuera de rango.
5. Toca cada pin naranja y captura nombre, dirección y descripción. Incluye el cuarto hospedaje del JSON.
6. Repite la apertura denegando el permiso y confirma que el mapa base sigue utilizable.

## Respuestas a las preguntas de cierre

### ¿Por qué un mapa puede mostrarse sin permiso y tu posición no?

El mapa puede abrir directamente en Bagua porque la app ya tiene definida esa zona como punto de inicio. Para mostrar mi ubicación actual, en cambio, necesita pedir permiso al teléfono, porque esa información sí es personal. Si no doy permiso, puedo seguir mirando el mapa y los hospedajes; simplemente no aparece dónde estoy.

### ¿Cuál es la diferencia entre la coordenada del pin y el centro visible del mapa?

La coordenada del pin señala un punto concreto. El centro visible indica hacia dónde está mirando el mapa. Pueden coincidir, pero si arrastro el mapa para revisar otra calle, el centro cambia aunque el pin siga en el mismo lugar. El botón **Seguir mi ubicación** vuelve a centrar la vista en el teléfono.

### ¿Qué función convierte una dirección en coordenadas?

La app usa `Location.geocodeAsync()` de `expo-location`. Le envío una dirección y el geocodificador devuelve una latitud y una longitud. Si escribo las coordenadas directamente, la app solo comprueba que estén dentro de los rangos válidos.

### ¿Por qué se cancela la suscripción al cerrar la pantalla?

El seguimiento se inicia con `Location.watchPositionAsync()`. Al cerrar la pantalla, se cancela para que deje de enviar lecturas a una vista que ya no está abierta. Así se evita trabajo innecesario, consumo de batería y actualizaciones sobre una pantalla cerrada. En esta práctica, la ubicación se consulta mientras la app está abierta.

### ¿Qué parte funcionaría sin internet y cuál depende de un proveedor externo?

La interfaz, las fichas ficticias guardadas en el JSON, la validación de coordenadas y copiar texto al portapapeles son funciones locales. El GPS del teléfono puede obtener una ubicación sin internet si tiene permiso y señal suficiente, aunque la precisión puede variar. El mapa de calles necesita cargar datos de un proveedor, y buscar una dirección depende del servicio de geocodificación y normalmente requiere conexión.
