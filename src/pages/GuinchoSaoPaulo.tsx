import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

const bairrosPorZona = {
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

const GuinchoSaoPaulo = () => {
  return (
    <>
      <Helmet>
        <title>Guincho em São Paulo – Todos os Bairros | Guincho 24h SP</title>
        <meta 
          name="description" 
          content="Guincho em São Paulo com atendimento em todos os bairros. Serviço de reboque 24h, auto socorro, guincho leve e pesado em toda capital paulista." 
        />
        <meta 
          name="keywords" 
          content="guincho são paulo, guincho sp, guincho 24h são paulo, reboque são paulo, auto socorro sp, guincho todos os bairros sp" 
        />
        <link rel="canonical" href="https://kuletransportes.com.br/guincho-sao-paulo" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <main className="container mx-auto px-4 py-8 max-w-5xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            Guincho em São Paulo – Atendimento em Todos os Bairros
          </h1>

          <p className="text-lg mb-6 leading-relaxed">
            Serviço de guincho em São Paulo com cobertura completa em todos os bairros da capital. 
            Atendimento 24 horas por dia, 7 dias por semana, com guincho rápido, seguro e profissional. 
            Reboque veicular, auto socorro e transporte de veículos em toda São Paulo.
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Guincho 24h em São Paulo</h2>
            <p className="leading-relaxed">
              Nosso serviço de guincho 24h em São Paulo atende emergências como pane mecânica, 
              pane elétrica, bateria descarregada, acidentes e transporte programado em qualquer 
              região da cidade. Cobertura total na capital paulista.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Serviços de Guincho em São Paulo</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Guincho para carros em São Paulo</li>
              <li>Guincho para motos em São Paulo</li>
              <li>Guincho para caminhonetes em São Paulo</li>
              <li>Guincho leve e pesado em São Paulo</li>
              <li>Auto socorro 24h em São Paulo</li>
              <li>Reboque veicular em São Paulo</li>
              <li>Transporte de veículos em São Paulo</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-6">Bairros Atendidos em São Paulo</h2>
            <p className="mb-6 leading-relaxed">
              Atendemos todos os bairros de São Paulo com guincho 24h. Confira abaixo a lista 
              completa de bairros com cobertura do nosso serviço de guincho e reboque.
            </p>

            {Object.entries(bairrosPorZona).map(([zona, bairros]) => (
              <div key={zona} className="mb-8">
                <h3 className="text-xl font-semibold mb-4">{zona}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {bairros.map((bairro) => (
                    <Link
                      key={bairro.slug}
                      to={`/guincho-${bairro.slug}`}
                      className="text-primary hover:underline"
                    >
                      Guincho {bairro.nome}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Por que escolher nosso Guincho em São Paulo?</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Atendimento 24 horas em toda São Paulo</li>
              <li>Equipe profissional e experiente</li>
              <li>Equipamentos modernos e seguros</li>
              <li>Preço justo e transparente</li>
              <li>Chegada rápida em qualquer bairro</li>
              <li>Guincho leve e pesado disponível</li>
            </ul>
          </section>

          <section className="text-center py-8">
            <p className="text-lg mb-4 font-semibold">
              Guincho em São Paulo – Atendimento imediato em todos os bairros.
            </p>
            <a
              href="https://wa.me/5511966227249?text=Olá%20Kulé,%20gostaria%20de%20solicitar%20guincho"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              Solicitar Guincho via WhatsApp
            </a>
          </section>
        </main>
      </div>
    </>
  );
};

export default GuinchoSaoPaulo;
