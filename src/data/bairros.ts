export interface Bairro {
  nome: string;
  slug: string;
}

export const bairrosPorZona: Record<string, Bairro[]> = {
  "Zona Central": [
    { nome: "Sé", slug: "se" },
    { nome: "República", slug: "republica" },
    { nome: "Bela Vista", slug: "bela-vista" },
    { nome: "Consolação", slug: "consolacao" },
    { nome: "Liberdade", slug: "liberdade" },
    { nome: "Brás", slug: "bras" },
    { nome: "Bom Retiro", slug: "bom-retiro" },
    { nome: "Cambuci", slug: "cambuci" },
  ],
  "Zona Norte": [
    { nome: "Santana", slug: "santana" },
    { nome: "Tucuruvi", slug: "tucuruvi" },
    { nome: "Jaçanã", slug: "jacana" },
    { nome: "Casa Verde", slug: "casa-verde" },
    { nome: "Limão", slug: "limao" },
    { nome: "Freguesia do Ó", slug: "freguesia-do-o" },
  ],
  "Zona Leste": [
    { nome: "Mooca", slug: "mooca" },
    { nome: "Tatuapé", slug: "tatuape" },
    { nome: "Penha", slug: "penha" },
    { nome: "Vila Matilde", slug: "vila-matilde" },
    { nome: "Itaquera", slug: "itaquera" },
    { nome: "São Mateus", slug: "sao-mateus" },
    { nome: "São Miguel Paulista", slug: "sao-miguel-paulista" },
    { nome: "Guaianases", slug: "guaianases" },
    { nome: "Cidade Tiradentes", slug: "cidade-tiradentes" },
    { nome: "Aricanduva", slug: "aricanduva" },
    { nome: "Carrão", slug: "carrao" },
    { nome: "Vila Prudente", slug: "vila-prudente" },
    { nome: "Cidade Líder", slug: "cidade-lider" },
  ],
  "Zona Sul": [
    { nome: "Santo Amaro", slug: "santo-amaro" },
    { nome: "Jabaquara", slug: "jabaquara" },
    { nome: "Saúde", slug: "saude" },
    { nome: "Moema", slug: "moema" },
    { nome: "Brooklin", slug: "brooklin" },
    { nome: "Campo Belo", slug: "campo-belo" },
    { nome: "Interlagos", slug: "interlagos" },
    { nome: "Capão Redondo", slug: "capao-redondo" },
    { nome: "Campo Limpo", slug: "campo-limpo" },
    { nome: "Grajaú", slug: "grajau" },
    { nome: "Parelheiros", slug: "parelheiros" },
  ],
  "Zona Oeste": [
    { nome: "Lapa", slug: "lapa" },
    { nome: "Pinheiros", slug: "pinheiros" },
    { nome: "Perdizes", slug: "perdizes" },
    { nome: "Pompeia", slug: "pompeia" },
    { nome: "Barra Funda", slug: "barra-funda" },
    { nome: "Butantã", slug: "butanta" },
    { nome: "Morumbi", slug: "morumbi" },
  ],
};

export const todasZonas = Object.entries(bairrosPorZona);

export const totalBairros = Object.values(bairrosPorZona).reduce(
  (total, bairros) => total + bairros.length,
  0,
);

/** Finds the zone a neighborhood belongs to. */
export const getZonaDoBairro = (slug: string): string | undefined =>
  Object.keys(bairrosPorZona).find((zona) =>
    bairrosPorZona[zona].some((bairro) => bairro.slug === slug),
  );

/** Other neighborhoods in the same zone, excluding the current one. */
export const getBairrosVizinhos = (slug: string, limite = 8): Bairro[] => {
  const zona = getZonaDoBairro(slug);
  if (!zona) return [];
  return bairrosPorZona[zona]
    .filter((bairro) => bairro.slug !== slug)
    .slice(0, limite);
};
