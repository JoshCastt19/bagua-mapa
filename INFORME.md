# Informe de la práctica: mapas y geolocalización

## Qué hace la aplicación

La app abre el mapa en Bagua y, si la persona lo permite, pide la ubicación mientras está en primer plano. El punto azul representa el teléfono; los puntos de hospedaje son ejemplos ficticios que se cargan del archivo JSON. Se puede copiar la lectura de latitud y longitud, buscar una dirección o escribir coordenadas y tocar un pin para consultar su ficha.

## Respuestas

### ¿De dónde salen las coordenadas que muestra el teléfono?

Las entrega el servicio de ubicación del sistema del celular. Este combina las señales disponibles en ese momento —por ejemplo GPS y redes cercanas— y la app recibe latitud y longitud mediante `expo-location`. La lectura puede variar un poco al moverse o según la señal. Los puntos naranjas no vienen del GPS: están escritos como datos de ejemplo en `data/hospedajes.bagua.json`.

### ¿Por qué se solicita permiso antes de usar la ubicación?

Porque la ubicación pertenece a la persona y el sistema operativo controla qué aplicaciones pueden leerla. Si se concede, la app muestra el punto del teléfono y actualiza su posición mientras permanece abierta. Si se deniega, el mapa de Bagua y los hospedajes siguen disponibles; simplemente no hay una ubicación actual que mostrar.

### ¿Qué diferencia hay entre mover el marcador y mover la cámara del mapa?

El marcador azul indica la coordenada recibida del teléfono. La cámara es la vista que se ve en pantalla. Al explorar el mapa con el dedo o buscar otro punto, la app deja de recentrar la cámara para que la vista no salte mientras se consulta. El seguimiento de ubicación puede seguir actualizando el dato; el botón **Seguir mi ubicación** vuelve a centrar la cámara en el teléfono.

### ¿Cómo se convierte una dirección en coordenadas?

Cuando se envía una dirección, la app consulta el geocodificador de `expo-location`, que intenta encontrar una ubicación y devolver su latitud y longitud. El resultado depende del servicio disponible en el teléfono y de tener conexión. Si la entrada ya son dos números, se validan directamente: la latitud debe estar entre −90 y 90 y la longitud entre −180 y 180. Por eso `95, -78` se rechaza.

### ¿Qué información contiene el JSON y para qué se usa?

Cada registro incluye un identificador, nombre, dirección descriptiva, texto de presentación y coordenadas. La app recorre esa lista para dibujar los marcadores naranjas y presentar la ficha al tocarlos. Los alojamientos son ficticios, creados para el ejercicio; no deben tomarse como recomendaciones o negocios reales. Para añadir otro, se agrega un registro al JSON, sin escribir otro marcador a mano en la interfaz.

## Revisión con las evidencias

Las capturas incluidas en `evidencias-publicas/` muestran el permiso, el mapa con ubicación, la búsqueda por coordenadas, el rechazo de valores fuera de rango, las fichas de hospedaje y la pantalla sin ubicación activa. Las coordenadas GPS personales y el punto azul se cubrieron en estas copias antes de subirlas. Las capturas originales permanecen en la carpeta local `Evidencias/`; el video de seguimiento no se publica porque muestra el movimiento de la ubicación.

La guía pide comprobar también el seguimiento al desplazarse y la copia al portapapeles. Se implementaron en la app, pero esas acciones no quedan demostradas por las capturas públicas de este repositorio. Para entregar la práctica, conviene adjuntar esas pruebas por el medio indicado por el curso, cuidando que no expongan una ubicación personal.
