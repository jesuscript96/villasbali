import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  baserowService,
  ConfigFields,
  SectionFields,
  ImageFields,
  NavigationFields,
  TypologyFields,
  UnitFields,
  AmenityFields,
  CommonZoneFields,
  DestacadoFields,
  NumerosVillaFields,
  NumerosRoiFields,
  LeadFields
} from '../services/baserowService';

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
    title: string;
    orden: number;
  }>;
}

// A generic highlight/stat item (from the DESTACADOS table), grouped by "Grupo".
export interface ResolvedHighlight {
  titulo: string;
  texto: string;
  icono: string;
  orden: number;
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

interface BaserowContextType {
  config: ConfigFields;
  sections: Record<string, ResolvedSection>;
  navigation: NavigationFields[];
  typologies: ResolvedTypology[];
  units: ResolvedUnit[];
  amenities: AmenityFields[];
  commonZones: CommonZoneFields[];
  destacados: Record<string, ResolvedHighlight[]>;
  numeros: NumerosVillaFields | null;
  roi: NumerosRoiFields[];
  loading: boolean;
  error: string | null;
  submitLead: (lead: Omit<LeadFields, 'Estado'>) => Promise<boolean>;
}

const BaserowContext = createContext<BaserowContextType | undefined>(undefined);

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

export const BaserowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<ConfigFields>(defaultConfig);
  const [sections, setSections] = useState<Record<string, ResolvedSection>>({});
  const [navigation, setNavigation] = useState<NavigationFields[]>([]);
  const [typologies, setTypologies] = useState<ResolvedTypology[]>([]);
  const [units, setUnits] = useState<ResolvedUnit[]>([]);
  const [amenities, setAmenities] = useState<AmenityFields[]>([]);
  const [commonZones, setCommonZones] = useState<CommonZoneFields[]>([]);
  const [destacados, setDestacados] = useState<Record<string, ResolvedHighlight[]>>({});
  const [numeros, setNumeros] = useState<NumerosVillaFields | null>(null);
  const [roi, setRoi] = useState<NumerosRoiFields[]>([]);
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
          commonZonesRes,
          destacadosRes,
          numerosVillaRes,
          numerosRoiRes
        ] = await Promise.all([
          baserowService.getConfig(),
          baserowService.getSections(),
          baserowService.getImages(),
          baserowService.getNavigation(),
          baserowService.getTypologies(),
          baserowService.getUnits(),
          baserowService.getAmenities(),
          baserowService.getCommonZones(),
          baserowService.getDestacados(),
          baserowService.getNumerosVilla(),
          baserowService.getNumerosRoi()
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
                  title: img.Nombre || '',
                  orden: img.Orden || 0
                };
              })
              .filter((item): item is { url: string; alt: string; title: string; orden: number } => item !== null)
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

        // 8. Process Destacados (grouped highlights: qualities / bali_stats / location)
        const destacadosMap: Record<string, ResolvedHighlight[]> = {};
        destacadosRes
          .map(d => d.fields)
          .filter(d => d.Activo !== false && d.Grupo)
          .forEach(d => {
            const grupo = d.Grupo;
            if (!destacadosMap[grupo]) destacadosMap[grupo] = [];
            destacadosMap[grupo].push({
              titulo: d.Título || '',
              texto: d.Texto || '',
              icono: d.Icono || '',
              orden: d.Orden || 0
            });
          });
        Object.keys(destacadosMap).forEach(g =>
          destacadosMap[g].sort((a, b) => a.orden - b.orden)
        );
        setDestacados(destacadosMap);

        // 9. Process "The Numbers" — villa card (single row) + ROI matrix
        const activeNumeros = numerosVillaRes
          .map(n => n.fields)
          .filter(n => n.Activo !== false);
        setNumeros(activeNumeros[0] || null);

        const activeRoi = numerosRoiRes
          .map(r => r.fields)
          .filter(r => r.Activo !== false)
          .sort((a, b) => (a.Orden || 0) - (b.Orden || 0));
        setRoi(activeRoi);

        setError(null);
      } catch (err) {
        console.error("Failed to process CMS data from Baserow:", err);
        setError("Error cargando los datos desde la base de datos.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const submitLead = async (lead: Omit<LeadFields, 'Estado'>): Promise<boolean> => {
    return baserowService.createLead({
      ...lead,
      Estado: 'Nuevo'
    });
  };

  return (
    <BaserowContext.Provider value={{
      config,
      sections,
      navigation,
      typologies,
      units,
      amenities,
      commonZones,
      destacados,
      numeros,
      roi,
      loading,
      error,
      submitLead
    }}>
      {children}
    </BaserowContext.Provider>
  );
};

export const useBaserow = () => {
  const context = useContext(BaserowContext);
  if (context === undefined) {
    throw new Error('useBaserow must be used within a BaserowProvider');
  }
  return context;
};
