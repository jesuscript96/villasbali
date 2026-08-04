# Guía para editar la web Luma Villas Uluwatu desde Baserow

> **Para quién es esta guía:** para cualquier persona del equipo, sin conocimientos
> técnicos, que necesite cambiar textos, imágenes, precios o cifras de la web.
>
> **Qué vas a poder hacer:** editar casi todo el contenido de la web tú misma, sin
> pedir ayuda a un desarrollador, desde una pantalla parecida a un Excel que se
> llama **Baserow**.

---

## 1. Cómo entrar a Baserow (1 minuto)

1. Ve a **https://baserow.io** y pulsa **Iniciar sesión**.
2. Escribe tu correo y contraseña (los que te haya dado el administrador).
3. Verás una base de datos llamada **Luma Villas Uluwatu**. Ábrela.
4. A la izquierda verás una lista de "pestañas" con nombres en mayúsculas:
   **CONFIGURACIÓN, SECCIONES, IMAGENES, DESTACADOS, NUMEROS_VILLA, NUMEROS_ROI…**
   Cada una es una **tabla**. Piensa en ellas como pestañas de un Excel.

> 💡 **Truco:** mientras editas, ten la web abierta en otra pestaña. Cada vez que
> guardes un cambio en Baserow, **recarga la web** (botón de refrescar del
> navegador, o `Cmd+R` en Mac / `Ctrl+R` en Windows). El cambio aparece al instante.

---

## 2. Cuatro ideas que se repiten siempre (léelo una vez)

| Idea | Qué significa |
|---|---|
| **Tabla** | Una pestaña con datos (como una hoja de Excel). Ej: `DESTACADOS`. |
| **Fila** | Cada línea horizontal de una tabla. Ej: una cualidad, una imagen, un hito. |
| **Campo** | Cada columna. Ej: `"Título"`, `"Texto"`, `"Imagen"`, `"Orden"`, `"Activo"`. |
| **`Activo`** | Es un **interruptor de mostrar/ocultar**. ✓ activado = se ve en la web. ✗ desactivado = no se ve (pero no se borra). Úsalo para quitar algo temporalmente. |
| **`Orden`** | Es la **posición** en la que aparece algo. `1` = primero, `2` = segundo, etc. |
| **`Clave`** / **`Grupo`** | Son **identificadores internos** (`hero`, `qualities`, `bali_stats`…). **No los cambies**: la web los usa para encontrar el contenido. Si los modificas, esa parte de la web se queda vacía. |

**Regla de oro:** solo cambia el texto o la imagen que quieres actualizar.
No renombres columnas, no borres la columna `Clave`/`Grupo`, y si dudas, deja
`Activo` como esté.

---

## 3. Mapa rápido: "Veo esto en la web → lo cambio aquí"

| Si quieres cambiar… (en la web) | Ve a la tabla | Y busca la fila por… |
|---|---|---|
| El logo de texto "LUMA VILLAS ULUWATU" (arriba izquierda) | **CONFIGURACIÓN** | (solo hay una fila) → `"Nombre Marca"` |
| Los enlaces del menú superior (HOME, THE PROJECT, BALI…) | **NAVEGACIÓN** | el texto del enlace → `"Etiqueta"` |
| El título y subtítulo gigante del inicio (Hero) | **CONFIGURACIÓN** | → `"Nombre Promoción"`, `"Tagline Hero"`, `"Subtítulo Hero"` |
| La foto de fondo de la pantalla inicial | **IMAGENES** | Nombre = `HeroImage` → `"Imagen"` |
| El bloque "The Project" | **SECCIONES** | Clave = `proyecto` |
| El bloque "BALI" y sus 4 cifras (15M+, FitchRatings, #2, #3) | **DESTACADOS** | Grupo = `bali_stats` |
| La pestaña "Qualities" (tarjetas con icono) | **DESTACADOS** | Grupo = `qualities` |
| La lista de distancias de "Location" (7 minutes, 5 minutes…) | **DESTACADOS** | Grupo = `location` |
| Toda la sección "The Numbers" (villa + inversión) | **NUMEROS_VILLA** | (solo hay una fila) |
| Las columnas de la tabla ROI (75% / 85% / 95%) | **NUMEROS_ROI** | una fila por escenario |
| Los hitos del calendario (CONSTRUCTION STARTED…) | **SECCIONES** | Clave = `timeline_1`, `timeline_2`, `timeline_3` |
| Los pasos de pago (40% deposit, 20% at 25% progress…) | **SECCIONES** | Clave = `payment_1` … `payment_6` |
| El teléfono, dirección y horario de Contacto | **CONFIGURACIÓN** | → `"Teléfono"`, `"Dirección Oficina"`, `"Horario L-V"`… |
| El texto del pie de página y el crédito final | **CONFIGURACIÓN** | → `"Copyright"`, `"Crédito Footer"` |

> 👀 **Para encontrar una fila rápido:** dentro de cada tabla hay un **buscador**
> (arriba a la derecha). Escribe una palabra del texto que quieres cambiar y te
> lleva directo a la fila.

---

## 4. Edición sección por sección (de arriba a abajo de la web)

En cada apartado te decimos **qué ves en la web** y **dónde está cada trozo**.

### 4.1 — Barra superior (menú)

- **El texto "LUMA / VILLAS ULUWATU"** → tabla **CONFIGURACIÓN** → campo `"Nombre Marca"`.
- **Cada enlace del menú** (HOME, THE PROJECT, BALI, THE VILLAS, CONTACT) → tabla **NAVEGACIÓN**, una fila por enlace → campo `"Etiqueta"`.
- **Reordenar enlaces** → cambia el número del campo `"Orden"` (1 = primero).
- **Ocultar un enlace** → pon su `"Activo"` en ✗.

### 4.2 — Pantalla inicial (Hero)

- **El título gigante "LUMA VILLAS"** → **CONFIGURACIÓN** → `"Nombre Promoción"`.
- **"ULUWATU"** (debajo) → **CONFIGURACIÓN** → `"Tagline Hero"`.
- **"A Sanctuary of Modern Tropical Design"** → **CONFIGURACIÓN** → `"Subtítulo Hero"`.
- **"Exclusive Villa Collection"** (etiqueta pequeña) → **CONFIGURACIÓN** → `"Descripción Hero"`.
- **La imagen de fondo** → tabla **IMAGENES**, busca la fila con **Nombre = `HeroImage`** → cambia el campo `"Imagen"` (sube un archivo nuevo).

### 4.3 — "The Project"

Todo está en una sola fila. Ve a **SECCIONES**, busca la fila con **Clave = `proyecto`**:

| En la web | Campo a editar |
|---|---|
| Etiqueta dorada "About" | `"Etiqueta Superior"` |
| Título "The Project" | `"Título"` |
| Párrafo grande | `"Párrafo 1"` |
| Párrafo siguiente | `"Párrafo 2"` |
| Último párrafo | `"Párrafo 3"` |
| La imagen lateral | se cambia desde la tabla **IMAGENES** (ver §5.2) |

### 4.4 — "A Closer Look" (carrusel de imágenes)

Las imágenes del carrusel vienen de la tabla **IMAGENES**, en filas con
**Sección = galería**. Para:
- **Cambiar una foto** → edita su campo `"Imagen"`.
- **Cambiar el texto de abajo** → edita `"Texto Alt"`.
- **Reordenar** → cambia el campo `"Orden"` (1 = primera).
- **Quitar una** → pon `"Activo"` en ✗.

> ⚠️ Los textos "Design & Details" y "A Closer Look" **no** se editan aquí (son
> fijos; pídelo a tu desarrollador).

### 4.5 — "Materials & Qualities" (las dos pestañas)

**Pestaña "Qualities" (tarjetas con icono):** ve a **DESTACADOS**, filtra por
**Grupo = `qualities`**. Verás 8 filas (Modern Tropical Design, Fully Furnished,
Kitchen Appliances, Private Swimming Pool…).

| En la web | Campo a editar |
|---|---|
| Título de la tarjeta (ej. "Fully Furnished") | `"Título"` |
| Texto descriptivo | `"Texto"` |
| El icono | `"Icono"` (ver lista de iconos en §6.4) |
| Orden de las tarjetas | `"Orden"` |
| Mostrar/ocultar una | `"Activo"` |

**Pestaña "Materials" (las 4 fotos):** actualmente son fijas. Si quieres que sean
editables, pídelo a tu desarrollador (hay que crear la fila `materiales` en
SECCIONES).

### 4.6 — "BALI" (sección con las 4 cifras grandes)

Dos cosas se editan aquí:

**a) Los textos del título "BALI":** tabla **SECCIONES**, fila con **Clave = `nosotros`** → `"Etiqueta Superior"` y `"Título"`. La imagen de fondo se cambia en **IMAGENES** (Sección = `nosotros`).

**b) Las 4 cifras** (15M+ / FitchRatings / #2 / #3): tabla **DESTACADOS**, filtra por **Grupo = `bali_stats`**. Hay 4 filas:

| En la web | Campo a editar |
|---|---|
| La cifra o nombre grande ("15M+") | `"Título"` |
| El texto de debajo ("Tourists in 2024") | `"Texto"` |
| El icono | `"Icono"` |
| Orden de las 4 tarjetas | `"Orden"` |

### 4.7 — "Location" (mapa + lista de distancias)

**Lista de distancias** (7 minutes, 5 minutes, 45 minutes…): tabla **DESTACADOS**,
filtra por **Grupo = `location`**.

| En la web | Campo a editar |
|---|---|
| Tiempo en negrita ("7 minutes") | `"Título"` |
| Texto que lo explica ("to pristine white-sand beaches") | `"Texto"` |
| Orden | `"Orden"` |

**Datos del mapa y la dirección:** tabla **CONFIGURACIÓN** → `"Dirección Promoción"`,
`"Ciudad Promoción"`, `"geolocalizacion"` (coordenadas), `"URL_maps"` (enlace
"Open in Google Maps").

> ⚠️ Los textos "Location" y "THE SURROUNDINGS" son fijos (no editables en Baserow).

### 4.8 — "THE AREA" (sección con foto y texto a la izquierda)

- **El párrafo descriptivo** → **SECCIONES**, fila con **Clave = `detalles`** → campo `"Párrafo 1"`.
- **La imagen de fondo** → **IMAGENES** (Sección = `detalles`).
- El título "THE AREA" es fijo (no editable).

### 4.9 — "The Numbers" (la sección más completa)

Toda esta sección se controla desde **dos tablas**:

#### A) La tarjeta de la villa y la cabecera de inversión → tabla NUMEROS_VILLA

Solo hay **una fila**. Edita estos campos:

| En la web | Campo a editar |
|---|---|
| Etiqueta dorada "The Investment" | `"Etiqueta Superior"` |
| Título "The Numbers" | `"Título"` |
| Título "2 BEDROOM" | `"Villa Título"` |
| Precio "USD $199,000" | `"Villa Precio"` |
| Las etiquetas redondas (Modern tropical design, Fully furnished…) | `"Villa Features"` (una por línea) |
| "100m²" (Land Size) | `"Villa Land Size"` |
| "112m²" (Build Size) | `"Villa Build Size"` |
| "1 BEDROOM" (bajo Return on Investment) | `"ROI Tipología"` |
| "$159,000" (precio grande dorado) | `"ROI Inversión"` |
| "20–30%" (revalorización) | `"ROI Incremento Valor"` |
| "$976,404" (ingreso pasivo 25 años) | `"ROI Ingreso Pasivo"` |
| Nota al pie con * | `"ROI Nota 1"` |
| Nota al pie con ** | `"ROI Nota 2"` |
| La foto de la villa | `"Imagen"` (sube un archivo) |

> 💡 **Para la lista "Villa Features":** escribe cada característica en una línea
> (pulsa Enter). La web las convierte automáticamente en etiquetas redondas.

#### B) La tabla de la derecha (escenarios de ocupación) → tabla NUMEROS_ROI

**Importante:** en la web, cada **columna** de la tabla es una **fila** de
NUMEROS_ROI. Hay 3 filas: `75% (Low)`, `85% (Mid)`, `95% (High)`.

Para cambiar un número, abre la fila del escenario y edita el campo que
corresponda:

| Fila de la tabla (en la web) | Campo a editar (en Baserow) |
|---|---|
| Cabecera de columna "75% (Low)" | `"Escenario"` |
| Nightly Rate | `"Nightly Rate"` |
| Monthly Revenue | `"Monthly Revenue"` |
| Monthly Expenses* | `"Monthly Expenses"` |
| Monthly Profits | `"Monthly Profits"` |
| Annual Profits (negrita) | `"Annual Profits"` |
| Annual ROI | `"Annual ROI"` |

- Para **reordenar columnas**: cambia `"Orden"` (1 = izquierda).
- Para **ocultar una columna**: pon `"Activo"` en ✗.
- Para **añadir un 4.º escenario** (ej. "100% (Peak)"): crea una fila nueva, rellena los 7 valores y pon `"Orden"` = 4.

> ⚠️ Los nombres de la izquierda (Nightly Rate, Monthly Profits…) **son fijos** y
> no se pueden cambiar ni añadir desde Baserow.

### 4.10 — "Development Timeline" (calendario de hitos)

Ve a **SECCIONES**. Hay 3 filas con claves `timeline_1`, `timeline_2`, `timeline_3`:

| En la web | Campo a editar |
|---|---|
| El nombre del hito ("CONSTRUCTION STARTED") | `"Título"` |
| La fecha destacada en dorado ("AT APR 2025") | `"Subtítulo"` |
| La descripción | `"Párrafo 1"` |

> ℹ️ El estado (Completed / In progress / Upcoming) **se calcula solo** comparando
> la fecha con el día de hoy. Para añadir un hito nuevo, crea una fila con
> Clave = `timeline_4`. El orden es por el número de la Clave (`_1`, `_2`…).

### 4.11 — "Payment Structure" (pasos de pago)

Ve a **SECCIONES**. Hay 6 filas con claves `payment_1` … `payment_6`:

| En la web | Campo a editar |
|---|---|
| El número (1, 2, 3…) | `"Título"` |
| El texto del paso ("40% deposit") | `"Subtítulo"` |

Debajo hay un bloque "OWNERSHIP" que se edita en la fila con **Clave = `ownership`** → campo `"Título"`.

### 4.12 — "Let's Stay in Touch" (formulario de contacto)

**Los textos de la cabecera:** tabla **SECCIONES**, fila con **Clave = `propiedad`**:
- Título "LET'S STAY IN TOUCH" → `"Título"`.
- Subtítulo → `"Subtítulo"`.
- Párrafo → `"Párrafo 1"`.

**Los datos de contacto:** tabla **CONFIGURACIÓN**:
- `"Dirección Oficina"`, `"CP Oficina"`, `"Ciudad Oficina"`.
- `"Teléfono"`.
- `"Horario L-V"`, `"Horario Sábado"`, `"Horario Domingo"`.

> 📩 **Dato:** cuando alguien envía el formulario, su datos se guardan
> automáticamente en la tabla **LEADS** con `"Estado"` = `Nuevo`. Revisa esa
> tabla para ver los contactos nuevos.

### 4.13 — Pie de página (Footer)

Todo en **CONFIGURACIÓN**:
- Texto del copyright → `"Copyright"`.
- Crédito en dorado "by NARA Capital & GOOR.STUDIO" → `"Crédito Footer"`.
- Enlaces legales (Aviso Legal, Privacidad, Cookies) → pega la URL en `"URL Aviso Legal"`, `"URL Privacidad"`, `"URL Política de Cookies"`.

---

## 5. Recetas paso a paso (lo que más se hace)

### 5.1 Cambiar un texto cualquiera
1. Busca la tabla y la fila con la tabla de la sección §3.
2. Haz clic en la celda, borra y escribe el nuevo texto.
3. Pulsa Enter (o fuera de la celda) para guardar.
4. Recarga la web. Listo.

### 5.2 Cambiar una imagen
1. Abre la tabla **IMAGENES**.
2. Busca la fila por el **Nombre** (ej. `HeroImage`, `Galería 1 – Render`).
3. En el campo `"Imagen"`, haz clic en **+** o arrastra el archivo nuevo.
4. Espera a que se suba (verás la miniatura).
5. Recarga la web.

> 💡 Usa imágenes con buena resolución (recomendado 1500 px de ancho o más).
> Formatos: JPG o PNG.

### 5.3 Cambiar el orden de algo
- Busca el campo `"Orden"` en esa fila y pon un número menor para que salga antes,
  mayor para que salga después. Ej.: para que "Fully Furnished" salga la primera,
  pon su `"Orden"` a `1` y desplaza las demás.

### 5.4 Ocultar algo temporalmente (sin borrarlo)
- Pon el campo `"Activo"` de esa fila en ✗. Para volver a mostrarlo, vuelvelo a ✓.

### 5.5 Añadir una nueva cualidad / estadística / distancia
1. Abre **DESTACADOS** y pulsa **+ Nueva fila**.
2. En `"Grupo"` escribe exactamente uno de estos tres valores, según dónde quieras que aparezca:
   - `qualities` → en la pestaña "Qualities".
   - `bali_stats` → en el bloque "BALI".
   - `location` → en la lista de "Location".
3. Rellena `"Título"`, `"Texto"`, `"Icono"` (si aplica) y `"Orden"`.
4. Deja `"Activo"` en ✓.

### 5.6 Cambiar un número de la tabla ROI
1. Abre **NUMEROS_ROI**.
2. Clic en la fila del escenario (75% Low / 85% Mid / 95% High).
3. Cambia el campo del valor que quieras (Nightly Rate, Monthly Profits…).
4. Recarga la web.

### 5.7 Cambiar el precio de la villa o sus características
- Tabla **NUMEROS_VILLA** → campos `"Villa Precio"`, `"Villa Título"`,
  `"Villa Features"` (una característica por línea), `"Villa Land Size"`,
  `"Villa Build Size"`.

---

## 6. Cosas importantes que debes saber

### 6.1 ¿Dónde guardo? ¿Hay que pulsar algo?
Baserow **guarda automáticamente** cuando sales de una celda. No hay botón
"Guardar". Si dudas, ya está guardado.

### 6.2 ¿Los cambios aparecen solos en la web?
No. **Recarga la pestaña del navegador** donde tienes la web. Aparecen al instante.

### 6.3 ¿Puedo romper algo?
Si solo cambias textos, números o imágenes, **no**. Lo peor que puede pasar es
que una zona se quede vacía. Para recuperarla, vuelve a poner el texto que tenía.

**Solo hay 2 cosas con cuidado especial:**
- **No cambies el contenido de `Clave` ni de `Grupo`** (son identificadores
  internos: `hero`, `proyecto`, `qualities`…). Si los renombras, esa parte de la
  web deja de encontrar su contenido y se ve vacía.
- **No borres columnas** (campos). Solo cambia los valores de las celdas.

### 6.4 Iconos disponibles (campo `"Icono"`)
Para DESTACADOS (groups `qualities` y `bali_stats`), el campo `"Icono"` acepta
estos nombres (escríbelos en minúsculas; el guion es opcional):

**Más usados:**
`sparkles` ✨ · `sofa` 🛋 · `utensils` 🍴 (o `kitchen`) · `waves` 🌊 (o `pool`) ·
`fish` 🐟 (o `aquarium`) · `armchair` 🪑 (o `lounge`) · `car` 🚗 (o `parking`) ·
`shield-check` 🛡 (o `shield`) · `users` 👥 · `trending-up` 📈 · `award` 🏆 ·
`home` 🏠 · `check` ✓

**Otros disponibles:**
`bed` 🛏 (o `bedroom`) · `maximize` · `layers` · `compass` 🧭 · `map-pin` 📍 (o
`location`) · `star` ⭐ · `building` 🏢 · `tree` 🌲 (o `nature`) · `sun` ☀️ ·
`droplet` 💧 · `wifi` 📶 · `dumbbell` 🏋️ (o `gym`) · `wind` 💨 (o `ac`) ·
`wrench` 🔧 · `key` 🔑 · `grid` · `layout-grid`

Si escribes un nombre que no existe (o dejas el campo vacío), saldrá el icono
por defecto (`sparkles` ✨). No rompe nada.

### 6.5 ¿Qué pasa con los datos del formulario de contacto?
Cada envío se guarda como una fila nueva en la tabla **LEADS**, con el campo
`"Estado"` = `Nuevo`. Para gestionarlos, abre esa tabla y cambia `"Estado"` a
`Contactado` o `Descartado` según los vayas tratando.

---

## 7. Lo que NO se puede cambiar desde aquí

Estos textos son **fijos** en la web (están "incrustados" en el código). Si los
necesitas cambiar, pídelo a tu desarrollador:

- Los textos de los botones: "Descubrir Proyecto", "Ver Unidades", "CONTACT",
  "Enviar Solicitud", "Open in Google Maps".
- Los títulos fijos: "THE AREA", "THE SURROUNDINGS", "DEVELOPMENT TIMELINE",
  "PAYMENT STRUCTURE", "OWNERSHIP", "Return on Investment", "Feature & Inclusions".
- Las etiquetas del formulario: "Nombre", "Apellidos", "Email", "Teléfono",
  "Mensaje", y el texto legal del checkbox.
- Los nombres de las filas de la tabla ROI (Nightly Rate, Monthly Profits…).
- Las imágenes de fondo que no estén en la tabla IMAGENES.

---

## 8. Si algo no aparece en la web (checklist)

Sigue estos pasos en orden:

1. **¿`Activo` está en ✓?** Si está en ✗, la fila está oculta.
2. **¿El texto está vacío?** Un campo vacío puede hacer que ese trozo no se vea.
3. **¿`Clave` o `Grupo` están escritos exactamente igual?** Deben ir en
   minúsculas y sin espacios (`hero`, `qualities`, `bali_stats`, `location`).
4. **Recargaste la web** después del cambio.
5. Si sigue sin verse, toma una captura de la pantalla de Baserow y pide ayuda.

---

## 9. Resumen en una frase

> **"Lo que ves en la web está en Baserow. Cada bloque tiene su tabla; dentro de
> la tabla, busca la fila por un texto que reconozcas y cambia la celda que
> quieras. Recarga la web y ya está."**

---

*Última actualización de esta guía: junto con la conexión de las tablas
DESTACADOS, NUMEROS_VILLA y NUMEROS_ROI.*
