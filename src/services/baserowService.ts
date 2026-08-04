import fallbackData from '../fallback_data.json';

/**
 * Baserow REST API client.
 *
 * This project was originally built against Airtable. To keep the migration
 * self-contained, this service exposes the exact same public shape that the
 * Airtable client used ({ id, fields }) so the context and all components did
 * NOT need to change. Baserow's response quirks are normalized here:
 *
 *   - rows are flat            -> wrapped into { id, fields }
 *   - single_select {id,value} -> its plain string `value`
 *   - link_row [{id,value}]    -> array of linked row ids (as strings)
 *   - file [{url,...}]          -> Airtable-like attachment objects ({ url, filename, type, ... })
 *   - number fields (strings)  -> coerced to real numbers
 *
 * Auth: Baserow uses `Authorization: Token <token>` (not Bearer).
 */

const token = (import.meta as any).env.VITE_BASEROW_TOKEN;
// Defaults to Baserow Cloud; override with VITE_BASEROW_API_URL for self-hosted instances.
const API_URL = (((import.meta as any).env.VITE_BASEROW_API_URL as string) || 'https://api.baserow.io').replace(/\/+$/, '');

// Table ids for the "Luma Villas Uluwatu" Baserow database (database id 508532).
// These ids are not secret — the token in .env is what grants access to them.
const TABLE_IDS = {
  'CONFIGURACIÓN': 1106561,
  'SECCIONES': 1106562,
  'IMAGENES': 1106563,
  'NAVEGACIÓN': 1106566,
  'TIPOLOGÍAS': 1106558,
  'UNIDADES': 1106559,
  'ANEXOS': 1106560,
  'AMENIDADES': 1106564,
  'ZONAS_COMUNES': 1106565,
  'LEADS': 1106567,
  // Created via the Baserow UI in a later step. Ids are filled in once the
  // tables exist; until then the getters fail gracefully to fallback data.
  'DESTACADOS': 1114693,
  'NUMEROS_VILLA': 1114694,
  'NUMEROS_ROI': 1114695,
} as const;

type TableName = keyof typeof TABLE_IDS;

// Baserow returns `number` fields as strings (to preserve precision). Coerce these back.
const NUMERIC_FIELDS = new Set<string>([
  'Id', 'ID Anexo', 'Uds. Totales', 'Habitaciones', 'm² Construidos',
  'm² Terraza', 'm2 Vivienda', 'Precio de Venta (PVP)', 'PVP Mercado',
  'Precio', 'Orden',
]);

// Checkbox fields imported via CSV can land as the strings "true"/"false".
// Coerce to real booleans so `Activo !== false` filters work in both directions.
const BOOLEAN_FIELDS = new Set<string>(['Activo', 'Acepta Marketing', 'Reservado']);

// Option id for the LEADS "Estado" single-select value "Nuevo".
const LEAD_STATUS_NUEVO_OPTION_ID = 7015515;

export interface BaserowRecord<T> {
  id: string;
  fields: T;
}

// Kept for backwards compatibility with any external importer.
export type AirtableRecord<T> = BaserowRecord<T>;

export interface ConfigFields {
  "Nombre Promoción": string;
  "Tagline Hero": string;
  "Descripción Hero"?: string;
  "Subtítulo Hero"?: string;
  "Localización"?: string;
  "Precio Desde"?: string;
  "Estado Comercialización"?: string;
  "URL Vídeo"?: string;
  "URL Visita Virtual"?: string;
  "Teléfono"?: string;
  "Dirección Promoción"?: string;
  "CP Promoción"?: string;
  "Ciudad Promoción"?: string;
  "Dirección Oficina"?: string;
  "CP Oficina"?: string;
  "Ciudad Oficina"?: string;
  "Horario L-V"?: string;
  "Horario Sábado"?: string;
  "Horario Domingo"?: string;
  "URL Dossier"?: string;
  "URL Memoria Calidades"?: string;
  "URL Aviso Legal"?: string;
  "URL Privacidad"?: string;
  "URL Política de Cookies"?: string;
  "Nombre Marca"?: string;
  "Crédito Footer"?: string;
  "Copyright"?: string;
  "URL_maps"?: string;
  "geolocalizacion"?: string;
  "Logo"?: Array<{
    id: string;
    url: string;
    filename: string;
    type: string;
  }>;
}

export interface SectionFields {
  "Clave": string;
  "Título"?: string;
  "Subtítulo"?: string;
  "Etiqueta Superior"?: string;
  "Párrafo 1"?: string;
  "Párrafo 2"?: string;
  "Párrafo 3"?: string;
  "Activo"?: boolean;
  "IMAGENES"?: string[]; // Linked image record ids
}

export interface ImageFields {
  "Nombre": string;
  "Sección"?: string[]; // Linked section record ids
  "Imagen": Array<{
    id: string;
    url: string;
    filename: string;
    type: string;
    thumbnails?: {
      small?: { url: string; width: number; height: number };
      large?: { url: string; width: number; height: number };
      full?: { url: string; width: number; height: number };
    };
  }>;
  "Texto Alt"?: string;
  "Orden"?: number;
  "Activo"?: boolean;
}

export interface NavigationFields {
  "Etiqueta": string;
  "ID Sección": string;
  "Orden": number;
  "Activo"?: boolean;
}

export interface TypologyFields {
  "Id": number;
  "Nombre": "Estudio" | "1 Dormitorio" | "2 Dormitorios" | "3 Dormitorios" | "Áticos" | "Aticos" | string;
  "Rango de m²"?: string;
  "Rango Tamaño"?: string;
  "Descripción Comercial"?: string;
  "Zonas Comunes"?: string;
  "Uds. Totales"?: number;
  "UNIDADES"?: string[]; // Linked units
  "Imagen Principal"?: Array<{ url: string; id: string }>;
  "Planos de Tipología"?: Array<{ url: string; id: string; filename: string }>;
  "Renders de Interior"?: Array<{ url: string; id: string; filename: string }>;
}

export interface UnitFields {
  "Referencia": string;
  "Tipología"?: string[]; // Linked typology ids
  "Planta": "PB" | "P1" | "P2" | "P3" | "Ático" | string;
  "Habitaciones": number;
  "m² Construidos": number;
  "m² Terraza"?: number;
  "m2 Vivienda"?: number;
  "Precio de Venta (PVP)": number;
  "PVP Mercado"?: number;
  "Estado": "Disponible" | "Reservado" | "Vendido" | string;
  "Reservado"?: boolean;
  "Documentación"?: Array<{ url: string; filename: string; size: number; type: string }>;
  "ANEXOS"?: string[]; // Linked annexes
}

export interface AnnexFields {
  "ID Anexo": number;
  "Tipo": "Garaje" | "Trastero" | string;
  "Precio"?: number;
  "Unidad Vinculada"?: string[]; // Linked unit ids
}

export interface AmenityFields {
  "Nombre": string;
  "Icono": string;
  "Orden": number;
  "Activo"?: boolean;
}

export interface CommonZoneFields {
  "Nombre": string;
  "Descripción": string;
  "Orden": number;
  "Activo"?: boolean;
}

// Generic highlight/stat rows. One table feeds several UI blocks, grouped by
// the "Grupo" single-select: 'qualities' | 'bali_stats' | 'location'.
export interface DestacadoFields {
  "Grupo": string;
  "Título"?: string;
  "Texto"?: string;
  "Icono"?: string;
  "Orden"?: number;
  "Activo"?: boolean;
}

// "The Numbers" — villa card + investment headline (single row).
export interface NumerosVillaFields {
  "Etiqueta Superior"?: string;
  "Título"?: string;
  "Villa Título"?: string;
  "Villa Precio"?: string;
  "Villa Land Size"?: string;
  "Villa Build Size"?: string;
  "Villa Features"?: string; // one feature per line
  "ROI Tipología"?: string;
  "ROI Inversión"?: string;
  "ROI Incremento Valor"?: string;
  "ROI Ingreso Pasivo"?: string;
  "ROI Nota 1"?: string;
  "ROI Nota 2"?: string;
  "Imagen"?: Array<{ id: string; url: string; filename: string; type: string }>;
  "Activo"?: boolean;
}

// "The Numbers" — ROI matrix, one row per occupancy scenario.
export interface NumerosRoiFields {
  "Escenario": string; // column header, e.g. "75% (Low)"
  "Nightly Rate"?: string;
  "Monthly Revenue"?: string;
  "Monthly Expenses"?: string;
  "Monthly Profits"?: string;
  "Annual Profits"?: string;
  "Annual ROI"?: string;
  "Orden"?: number;
  "Activo"?: boolean;
}

export interface LeadFields {
  "Nombre": string;
  "Apellidos": string;
  "Teléfono": string;
  "Email": string;
  "Acepta Marketing": boolean;
  "Estado": "Nuevo" | "Contactado" | "Descartado";
}

// ---------------------------------------------------------------------------
// Normalization: Baserow row -> Airtable-compatible { id, fields }
// ---------------------------------------------------------------------------

function normalizeAttachment(f: any) {
  return {
    id: f.name,
    url: f.url,
    filename: f.visible_name || f.name,
    type: f.mime_type,
    ...(f.thumbnails
      ? {
          thumbnails: {
            small: f.thumbnails.small,
            large: f.thumbnails.card_cover || f.thumbnails.small,
            full: f.thumbnails.card_cover || f.thumbnails.small,
          },
        }
      : {}),
  };
}

function normalizeField(key: string, value: any): any {
  if (value === null || value === undefined) return value;

  // single_select -> { id, value, color }  =>  plain string value
  if (!Array.isArray(value) && typeof value === 'object') {
    if ('value' in value) return (value as any).value;
    return value;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) return [];
    const first: any = value[0];
    if (first && typeof first === 'object') {
      if ('url' in first) return value.map(normalizeAttachment);            // file field
      if ('id' in first && 'value' in first) return value.map((l: any) => String(l.id)); // link_row
    }
    return value;
  }

  // number fields arrive as strings -> coerce back to numbers
  if (NUMERIC_FIELDS.has(key) && typeof value === 'string' && value.trim() !== '') {
    const n = Number(value);
    if (!Number.isNaN(n)) return n;
  }

  // checkbox fields imported as text -> coerce to real boolean
  if (BOOLEAN_FIELDS.has(key) && typeof value === 'string') {
    const v = value.trim().toLowerCase();
    if (v === 'true') return true;
    if (v === 'false') return false;
  }

  return value;
}

function normalizeRow<T>(row: any): BaserowRecord<T> {
  const fields: any = {};
  for (const [key, value] of Object.entries(row)) {
    if (key === 'id' || key === 'order') continue; // Baserow row metadata
    fields[key] = normalizeField(key, value);
  }
  return { id: String(row.id), fields: fields as T };
}

// ---------------------------------------------------------------------------
// REST client
// ---------------------------------------------------------------------------

async function fetchTableRecords<T>(tableName: TableName): Promise<BaserowRecord<T>[]> {
  if (!token) {
    console.warn(`Baserow token missing. Using fallback data for table "${tableName}".`);
    return (fallbackData as any)[tableName] || [];
  }

  try {
    const tableId = TABLE_IDS[tableName];
    if (!tableId) {
      // Table id not configured yet (e.g. created later in Baserow).
      return (fallbackData as any)[tableName] || [];
    }
    const records: BaserowRecord<T>[] = [];
    const size = 200;
    let page = 1;

    // Paginate manually (build https URLs ourselves — Baserow's `next` link is
    // returned as http:// and would be blocked as mixed content on an https page).
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const url = `${API_URL}/api/database/rows/table/${tableId}/?user_field_names=true&size=${size}&page=${page}`;
      const response = await fetch(url, {
        headers: {
          'Authorization': `Token ${token}`,
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      (data.results || []).forEach((row: any) => records.push(normalizeRow<T>(row)));

      if (!data.next) break; // null on the last page
      page += 1;
    }

    return records;
  } catch (error) {
    console.error(`Error fetching table "${tableName}" from Baserow, using local fallback.`, error);
    return (fallbackData as any)[tableName] || [];
  }
}

export const baserowService = {
  async getConfig(): Promise<BaserowRecord<ConfigFields>[]> {
    return fetchTableRecords<ConfigFields>('CONFIGURACIÓN');
  },

  async getSections(): Promise<BaserowRecord<SectionFields>[]> {
    return fetchTableRecords<SectionFields>('SECCIONES');
  },

  async getImages(): Promise<BaserowRecord<ImageFields>[]> {
    return fetchTableRecords<ImageFields>('IMAGENES');
  },

  async getNavigation(): Promise<BaserowRecord<NavigationFields>[]> {
    return fetchTableRecords<NavigationFields>('NAVEGACIÓN');
  },

  async getTypologies(): Promise<BaserowRecord<TypologyFields>[]> {
    return fetchTableRecords<TypologyFields>('TIPOLOGÍAS');
  },

  async getUnits(): Promise<BaserowRecord<UnitFields>[]> {
    return fetchTableRecords<UnitFields>('UNIDADES');
  },

  async getAnnexes(): Promise<BaserowRecord<AnnexFields>[]> {
    return fetchTableRecords<AnnexFields>('ANEXOS');
  },

  async getAmenities(): Promise<BaserowRecord<AmenityFields>[]> {
    return fetchTableRecords<AmenityFields>('AMENIDADES');
  },

  async getCommonZones(): Promise<BaserowRecord<CommonZoneFields>[]> {
    return fetchTableRecords<CommonZoneFields>('ZONAS_COMUNES');
  },

  async getDestacados(): Promise<BaserowRecord<DestacadoFields>[]> {
    return fetchTableRecords<DestacadoFields>('DESTACADOS');
  },

  async getNumerosVilla(): Promise<BaserowRecord<NumerosVillaFields>[]> {
    return fetchTableRecords<NumerosVillaFields>('NUMEROS_VILLA');
  },

  async getNumerosRoi(): Promise<BaserowRecord<NumerosRoiFields>[]> {
    return fetchTableRecords<NumerosRoiFields>('NUMEROS_ROI');
  },

  async createLead(lead: LeadFields): Promise<boolean> {
    if (!token) {
      console.warn('Baserow token not configured. Simulating lead submission.', lead);
      return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
    }

    try {
      const url = `${API_URL}/api/database/rows/table/${TABLE_IDS.LEADS}/?user_field_names=true`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Token ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          "Nombre": lead.Nombre,
          "Apellidos": lead.Apellidos,
          "Teléfono": lead.Teléfono,
          "Email": lead.Email,
          "Acepta Marketing": lead["Acepta Marketing"],
          // single-select: Baserow accepts the option id
          "Estado": LEAD_STATUS_NUEVO_OPTION_ID,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to create lead in Baserow: ${response.status} ${response.statusText}`);
      }

      return true;
    } catch (error) {
      console.error('Error submitting lead to Baserow:', error);
      return false;
    }
  },
};
