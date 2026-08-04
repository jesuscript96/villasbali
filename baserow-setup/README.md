# Setup de las 3 tablas nuevas en Baserow

Este directorio contiene todo lo necesario para crear las 3 tablas que faltan
(`DESTACADOS`, `NUMEROS_VILLA`, `NUMEROS_ROI`) en la base de datos **Luma Villas
Uluwatu** de Baserow, de forma que el contenido pase a ser 100% editable desde
ahí.

El token que hay en `.env` solo permite leer/escribir **filas**, no crear tablas
ni campos. Por eso la creación se hace a mano una sola vez (5 minutos) y después
ya todo se gestiona por código.

---

## Cómo crear cada tabla (5 min en total)

Para cada uno de los 3 archivos CSV:

1. En Baserow, abre la base de datos **Luma Villas Uluwatu**.
2. Junto al título de la base (arriba a la izquierda, en la barra de pestañas de
   tablas) pulsa el botón **`+`** (o "Create table").
3. Activa la opción **Import from file** / **Importar desde archivo**.
4. Selecciona el CSV correspondiente (los de esta carpeta).
5. **Tabla name**: usa exactamente estos nombres:
   - `01_DESTACADOS.csv` → tabla **`DESTACADOS`**
   - `02_NUMEROS_VILLA.csv` → tabla **`NUMEROS_VILLA`**
   - `03_NUMEROS_ROI.csv` → tabla **`NUMEROS_ROI`**
6. En la preview confirma:
   - **Column separator**: `Comma (,)`
   - **Encoding**: `UTF-8`
   - **First row is header**: ✓ marcado
7. Pulsa **Create table**. Baserow crea los campos (auto-detectando el tipo) y
   vuelca las filas del CSV.

Repite para los 3 archivos. Al terminar tendrás 3 tablas nuevas con sus filas ya
cargadas (16 + 1 + 3 = 20 filas).

---

## Estructura esperada de cada tabla (referencia)

Baserow inferirá casi todos los tipos automáticamente al importar el CSV. Si
algún campo no se infiere bien, ajústalo a mano según esta tabla.

### `DESTACADOS` — 16 filas
Una sola tabla que alimenta 3 bloques de la web, diferenciados por la columna
`Grupo`. La web lee por grupos: `qualities`, `bali_stats`, `location`.

| Campo            | Tipo            | Notas                                                       |
|------------------|-----------------|-------------------------------------------------------------|
| Grupo            | single_select   | opciones: `qualities`, `bali_stats`, `location` (también vale como `text`) |
| Título           | text (o long_text) |                                                           |
| Texto            | long_text       |                                                             |
| Icono            | text            | nombre del icono lucide (ver `src/lib/icons.ts`)            |
| Orden            | number (entero) |                                                             |
| Activo           | boolean (checkbox) |                                                          |

> `Icono` solo se usa en los grupos `qualities` y `bali_stats`. Las filas de
> `location` lo dejan vacío a propósito.

### `NUMEROS_VILLA` — 1 fila (registro único)
Controla la cabecera + la tarjeta de villa + la columna izquierda de ROI de la
sección "The Numbers".

| Campo                 | Tipo            |
|-----------------------|-----------------|
| Etiqueta Superior     | text            |
| Título                | text            |
| Villa Título          | text            |
| Villa Precio          | text            |
| Villa Land Size       | text            |
| Villa Build Size      | text            |
| Villa Features        | long_text       |
| ROI Tipología         | text            |
| ROI Inversión         | text            |
| ROI Incremento Valor  | text            |
| ROI Ingreso Pasivo    | text            |
| ROI Nota 1            | long_text       |
| ROI Nota 2            | long_text       |
| Activo                | boolean         |

> En `Villa Features`, el CSV trae las 9 características separadas por ` || ` en
> una sola línea. La web las separa automáticamente (`||`, `;` o salto de línea
> son válidos). Si prefieres editarlas en líneas distintas, adelante: funcionará
> igual.
>
> Opcional: puedes añadir un campo `Imagen` de tipo **File** para la foto de la
> villa. Si no se añade, la web usa una imagen local por defecto.

### `NUMEROS_ROI` — 3 filas (una por escenario de ocupación)
Cada fila es una columna de la tabla ROI de la sección "The Numbers".

| Campo            | Tipo            |
|------------------|-----------------|
| Escenario        | text            |
| Nightly Rate     | text            |
| Monthly Revenue  | text            |
| Monthly Expenses | text            |
| Monthly Profits  | text            |
| Annual Profits   | text            |
| Annual ROI       | text            |
| Orden            | number (entero) |
| Activo           | boolean         |

---

## Después de crear las 3 tablas

Pégame aquí las 3 **URLs** de las tablas nuevas (una por línea). La URL de una
tabla abierta en Baserow tiene esta pinta:

```
https://baserow.io/database/508532/table/XXXXXXXXX/[...]
                                    ↑          ↑
                              db_id (508532)  table_id  ← este número necesito
```

Abre cada tabla nueva, copia la URL entera de la barra del navegador y pégarla.
Yo extraigo el `table_id` de las 3, los conecto en
`src/services/baserowService.ts` y verifico en vivo: cambio un valor en Baserow
→ se refleja en la web.

> Si tu URL tiene otro formato, no pasa nada: pégala igual y la resolvemos.

---

## Verificación rápida de los datos

- `DESTACADOS`: 8 filas `qualities` + 4 `bali_stats` + 4 `location` = 16 ✓
- `NUMEROS_VILLA`: 1 fila ✓
- `NUMEROS_ROI`: 3 filas (75% / 85% / 95%) ✓
