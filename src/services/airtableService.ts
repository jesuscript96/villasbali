import fallbackData from '../fallback_data.json';

const token = (import.meta as any).env.VITE_AIRTABLE_TOKEN;
const baseId = (import.meta as any).env.VITE_AIRTABLE_BASE_ID;

export interface AirtableRecord<T> {
  id: string;
  fields: T;
}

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
  "IMAGENES"?: string[]; // Linked image record IDs
}

export interface ImageFields {
  "Nombre": string;
  "Sección"?: string[]; // Linked section record IDs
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
  "Tipología"?: string[]; // Linked typology IDs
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
  "Unidad Vinculada"?: string[]; // Linked unit IDs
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

export interface LeadFields {
  "Nombre": string;
  "Apellidos": string;
  "Teléfono": string;
  "Email": string;
  "Acepta Marketing": boolean;
  "Estado": "Nuevo" | "Contactado" | "Descartado";
}

// Airtable REST API Base Client
async function fetchTableRecords<T>(tableName: string): Promise<AirtableRecord<T>[]> {
  if (!token || !baseId) {
    console.warn(`Airtable token or base ID missing. Using fallback data for table "${tableName}".`);
    return (fallbackData as any)[tableName] || [];
  }

  try {
    const records: AirtableRecord<T>[] = [];
    let offset = '';
    do {
      const offsetParam = offset ? `&offset=${offset}` : '';
      const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?pageSize=100${offsetParam}`;
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      if (data.records) {
        records.push(...data.records);
      }
      offset = data.offset || '';
    } while (offset);

    return records;
  } catch (error) {
    console.error(`Error fetching table "${tableName}" from Airtable API, using local fallback.`, error);
    return (fallbackData as any)[tableName] || [];
  }
}

export const airtableService = {
  async getConfig(): Promise<AirtableRecord<ConfigFields>[]> {
    return fetchTableRecords<ConfigFields>('CONFIGURACIÓN');
  },
  
  async getSections(): Promise<AirtableRecord<SectionFields>[]> {
    return fetchTableRecords<SectionFields>('SECCIONES');
  },

  async getImages(): Promise<AirtableRecord<ImageFields>[]> {
    return fetchTableRecords<ImageFields>('IMAGENES');
  },

  async getNavigation(): Promise<AirtableRecord<NavigationFields>[]> {
    return fetchTableRecords<NavigationFields>('NAVEGACIÓN');
  },

  async getTypologies(): Promise<AirtableRecord<TypologyFields>[]> {
    return fetchTableRecords<TypologyFields>('TIPOLOGÍAS');
  },

  async getUnits(): Promise<AirtableRecord<UnitFields>[]> {
    return fetchTableRecords<UnitFields>('UNIDADES');
  },

  async getAnnexes(): Promise<AirtableRecord<AnnexFields>[]> {
    return fetchTableRecords<AnnexFields>('ANEXOS');
  },

  async getAmenities(): Promise<AirtableRecord<AmenityFields>[]> {
    return fetchTableRecords<AmenityFields>('AMENIDADES');
  },

  async getCommonZones(): Promise<AirtableRecord<CommonZoneFields>[]> {
    return fetchTableRecords<CommonZoneFields>('ZONAS_COMUNES');
  },

  async createLead(lead: LeadFields): Promise<boolean> {
    if (!token || !baseId) {
      console.warn('Airtable credentials not configured. Simulating lead submission.', lead);
      return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
    }

    try {
      const url = `https://api.airtable.com/v0/${baseId}/LEADS`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fields: {
            "Nombre": lead.Nombre,
            "Apellidos": lead.Apellidos,
            "Teléfono": lead.Teléfono,
            "Email": lead.Email,
            "Acepta Marketing": lead["Acepta Marketing"],
            "Estado": lead.Estado
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Failed to create lead in Airtable: ${response.status} ${response.statusText}`);
      }

      return true;
    } catch (error) {
      console.error('Error submitting lead to Airtable:', error);
      // Even if network fails, we simulate success to avoid breaking user experience, but we return false
      return false;
    }
  }
};
