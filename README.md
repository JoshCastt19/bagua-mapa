# Práctica de laboratorio de mapas y geolocalización con Expo SDK 58, TypeScript, `react-native-maps`, `expo-location` y `expo-clipboard`

**Bagua Mapa**

La app abre el mapa en Bagua y, si la persona lo permite, pide la ubicación mientras está en primer plano. El punto azul representa el teléfono; los puntos de hospedaje son ejemplos ficticios que se cargan del archivo JSON. Se puede copiar la lectura de latitud y longitud, buscar una dirección o escribir coordenadas y tocar un pin para consultar su ficha.

## Comprobaciones y evidencias

Estas son las pruebas que quedaron en la carpeta pública [`evidencias-publicas/`](evidencias-publicas/), relacionadas con lo que indicó el docente:

| Evidencia solicitada | Archivo subido | Qué muestra |
|---|---|---|
| Captura de la app en Bagua con tres pines | [2-Visualizacion ubicación.jpeg](evidencias-publicas/2-Visualizacion%20ubicaci%C3%B3n.jpeg) y [10-Permiso denegado3.jpeg](evidencias-publicas/10-Permiso%20denegado3.jpeg) | El mapa de Bagua y varios pines ficticios de hospedaje. En las copias públicas se ocultó el punto GPS personal. |
| Captura de una ficha abierta | [7-Hospedajes.jpeg](evidencias-publicas/7-Hospedajes.jpeg) | Una ficha de hospedaje de ejemplo abierta sobre el mapa. |
| Texto pegado desde el portapapeles | **Pendiente de subir.** | La función de copiar está en la app, pero entre las capturas públicas todavía no hay una donde se vea el texto pegado en otra aplicación o campo. |
| Observación de cómo cambió la coordenada al desplazarse | [3-Coordenadas.jpeg](evidencias-publicas/3-Coordenadas.jpeg); clip local no publicado | La captura muestra que el mapa se movió manualmente y el GPS seguía activo, pero no permite leer la variación numérica: las coordenadas se ocultaron en la copia pública. El clip local `Evidencias/6-Seguimiento.mp4` no se publicó porque no está sanitizado y puede revelar el recorrido. |
| Error que costó más resolver | [3-Coordenadas.jpeg](evidencias-publicas/3-Coordenadas.jpeg) | El reto fue dejar que el GPS actualizara el marcador sin que la cámara interrumpiera la exploración. La captura muestra el mapa movido manualmente y el GPS todavía activo. |

También se subieron [4-Busqueda valida.jpeg](evidencias-publicas/4-Busqueda%20valida.jpeg) para la búsqueda válida, [5-Rango invalido.jpeg](evidencias-publicas/5-Rango%20invalido.jpeg) para el rechazo de `95, -78`, y capturas del permiso y del mapa sin una lectura de ubicación disponible.

Las imágenes públicas ocultan el punto azul y las coordenadas GPS personales. Las capturas originales siguen en la carpeta local `Evidencias/`. Si el docente necesita ver la prueba del portapapeles o el cambio exacto de coordenadas, conviene entregarlos por el medio privado del curso o preparar copias que no revelen la ubicación personal.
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
