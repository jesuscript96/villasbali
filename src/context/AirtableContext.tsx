import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  airtableService, 
  ConfigFields, 
  SectionFields, 
  ImageFields, 
  NavigationFields, 
  TypologyFields, 
  UnitFields, 
  AmenityFields, 
  CommonZoneFields,
  LeadFields
} from '../services/airtableService';

export interface ResolvedSection {
  clave: string;
  title: string;
  subtitle: string;
  tagline: string;
  p1: string;
  p2: string;
  p3: string;
  images: Array<{
    url: string;
    alt: string;
    orden: number;
  }>;
}

export interface ResolvedUnit extends Omit<UnitFields, 'Tipología'> {
  id: string;
  typologyName: string;
  typologyRecordId: string;
}

export interface ResolvedTypology extends TypologyFields {
  id: string;
  resolvedUnits: ResolvedUnit[];
}

interface AirtableContextType {
  config: ConfigFields;
  sections: Record<string, ResolvedSection>;
  navigation: NavigationFields[];
  typologies: ResolvedTypology[];
  units: ResolvedUnit[];
  amenities: AmenityFields[];
  commonZones: CommonZoneFields[];
  loading: boolean;
  error: string | null;
  submitLead: (lead: Omit<LeadFields, 'Estado'>) => Promise<boolean>;
}

const AirtableContext = createContext<AirtableContextType | undefined>(undefined);

// Helper default values for local fallback styling
const defaultConfig: ConfigFields = {
  "Nombre Promoción": "Luma Villas",
  "Tagline Hero": "Uluwatu",
  "Subtítulo Hero": "A Sanctuary of Modern Tropical Design",
  "Descripción Hero": "Exclusive villa collection",
  "Precio Desde": "$159,000 USD",
  "Localización": "Uluwatu, Bali",
  "Teléfono": "+598 9620 2240",
  "Copyright": "Luma Villas Uluwatu. All rights reserved.",
  "Crédito Footer": "by NARA Capital & GOOR.STUDIO"
};

export const AirtableProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<ConfigFields>(defaultConfig);
  const [sections, setSections] = useState<Record<string, ResolvedSection>>({});
  const [navigation, setNavigation] = useState<NavigationFields[]>([]);
  const [typologies, setTypologies] = useState<ResolvedTypology[]>([]);
  const [units, setUnits] = useState<ResolvedUnit[]>([]);
  const [amenities, setAmenities] = useState<AmenityFields[]>([]);
  const [commonZones, setCommonZones] = useState<CommonZoneFields[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        
        // Fetch all tables in parallel
        const [
          configRes,
          sectionsRes,
          imagesRes,
          navigationRes,
          typologiesRes,
          unitsRes,
          amenitiesRes,
          commonZonesRes
        ] = await Promise.all([
          airtableService.getConfig(),
          airtableService.getSections(),
          airtableService.getImages(),
          airtableService.getNavigation(),
          airtableService.getTypologies(),
          airtableService.getUnits(),
          airtableService.getAmenities(),
          airtableService.getCommonZones()
        ]);

        // 1. Process Config
        if (configRes.length > 0) {
          setConfig(configRes[0].fields);
          // Set dynamic title
          if (configRes[0].fields["Nombre Promoción"]) {
            document.title = configRes[0].fields["Nombre Promoción"];
          }
        }

        // 2. Process Images for Section Resolution
        const imageMap = new Map<string, ImageFields>();
        imagesRes.forEach(img => {
          if (img.fields.Activo !== false) {
            imageMap.set(img.id, img.fields);
          }
        });

        // 3. Process Sections
        const resolvedSectionsMap: Record<string, ResolvedSection> = {};
        sectionsRes.forEach(section => {
          if (section.fields.Activo !== false) {
            const clave = section.fields.Clave;
            if (!clave) return;

            // Resolve linked images
            const sectionImages = (section.fields.IMAGENES || [])
              .map(imgId => {
                const img = imageMap.get(imgId);
                if (!img || !img.Imagen || img.Imagen.length === 0) return null;
                return {
                  url: img.Imagen[0].url,
                  alt: img["Texto Alt"] || img.Nombre || '',
                  orden: img.Orden || 0
                };
              })
              .filter((item): item is { url: string; alt: string; orden: number } => item !== null)
              .sort((a, b) => a.orden - b.orden);

            resolvedSectionsMap[clave] = {
              clave,
              title: section.fields.Título || '',
              subtitle: section.fields.Subtítulo || '',
              tagline: section.fields["Etiqueta Superior"] || '',
              p1: section.fields["Párrafo 1"] || '',
              p2: section.fields["Párrafo 2"] || '',
              p3: section.fields["Párrafo 3"] || '',
              images: sectionImages
            };
          }
        });
        setSections(resolvedSectionsMap);

        // 4. Process Navigation
        const activeNav = navigationRes
          .map(nav => nav.fields)
          .filter(nav => nav.Activo !== false)
          .sort((a, b) => a.Orden - b.Orden);
        setNavigation(activeNav);

        // 5. Process Typologies & Units
        const typologiesMap = new Map<string, typeof typologiesRes[0]>();
        typologiesRes.forEach(t => {
          typologiesMap.set(t.id, t);
        });

        // Resolve Units (map linked typologies)
        const resolvedUnitsList: ResolvedUnit[] = unitsRes.map(unit => {
          const linkedTypoIds = unit.fields.Tipología || [];
          let typologyName = 'Generic';
          let typologyRecordId = '';
          
          if (linkedTypoIds.length > 0) {
            const typo = typologiesMap.get(linkedTypoIds[0]);
            if (typo) {
              typologyName = typo.fields.Nombre || 'Generic';
              typologyRecordId = typo.id;
            }
          }

          return {
            ...unit.fields,
            id: unit.id,
            typologyName,
            typologyRecordId
          };
        }).sort((a, b) => a.Referencia.localeCompare(b.Referencia, undefined, { numeric: true, sensitivity: 'base' }));
        setUnits(resolvedUnitsList);

        // Resolve Typologies with their units
        const resolvedTypologiesList: ResolvedTypology[] = typologiesRes.map(typo => {
          const typoUnits = resolvedUnitsList.filter(u => u.typologyRecordId === typo.id);
          return {
            ...typo.fields,
            id: typo.id,
            resolvedUnits: typoUnits
          };
        }).sort((a, b) => (a.Id || 0) - (b.Id || 0));
        setTypologies(resolvedTypologiesList);

        // 6. Process Amenities
        const activeAmenities = amenitiesRes
          .map(a => a.fields)
          .filter(a => a.Activo !== false)
          .sort((a, b) => a.Orden - b.Orden);
        setAmenities(activeAmenities);

        // 7. Process Common Zones
        const activeCommonZones = commonZonesRes
          .map(cz => cz.fields)
          .filter(cz => cz.Activo !== false)
          .sort((a, b) => a.Orden - b.Orden);
        setCommonZones(activeCommonZones);

        setError(null);
      } catch (err) {
        console.error("Failed to process Airtable CMS data:", err);
        setError("Error cargando los datos desde la base de datos.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const submitLead = async (lead: Omit<LeadFields, 'Estado'>): Promise<boolean> => {
    return airtableService.createLead({
      ...lead,
      Estado: 'Nuevo'
    });
  };

  return (
    <AirtableContext.Provider value={{
      config,
      sections,
      navigation,
      typologies,
      units,
      amenities,
      commonZones,
      loading,
      error,
      submitLead
    }}>
      {children}
    </AirtableContext.Provider>
  );
};

export const useAirtable = () => {
  const context = useContext(AirtableContext);
  if (context === undefined) {
    throw new Error('useAirtable must be used within an AirtableProvider');
  }
  return context;
};
