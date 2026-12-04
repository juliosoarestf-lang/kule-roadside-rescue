import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { getZonaDoBairro, getBairrosVizinhos } from "@/data/bairros";

interface BairroTemplateProps {
  bairro: string;
  slug: string;
}

const BairroTemplate = ({ bairro, slug }: BairroTemplateProps) => {
  const whatsappLink = "https://wa.me/5511966227249?text=Olá%20Kulé,%20gostaria%20de%20solicitar%20guincho";
  const zona = getZonaDoBairro(slug);
  const vizinhos = getBairrosVizinhos(slug);

  return (
    <>
      <Helmet>
        <title>Guincho no {bairro} – Guincho 24h em São Paulo | Reboque e Auto Socorro</title>
        <meta 
          name="description" 
          content={`Guincho no ${bairro} em São Paulo. Atendimento 24h com reboque rápido, guincho leve e pesado, auto socorro e transporte de veículos.`} 
        />
        <meta 
          name="keywords" 
          content={`guincho ${bairro}, guincho no ${bairro}, guincho 24h ${bairro}, reboque ${bairro}, auto socorro ${bairro}, guincho são paulo ${bairro}, guincho perto de mim ${bairro}`} 
        />
        <link rel="canonical" href={`https://kuletransportes.com.br/guincho-${slug}`} />
        <meta property="og:title" content={`Guincho no ${bairro} – Guincho 24h São Paulo`} />
        <meta property="og:description" content={`Guincho no ${bairro} em São Paulo. Atendimento 24h com reboque rápido e auto socorro.`} />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-12 max-w-4xl">
          <h1 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-6 break-words">
            Guincho no {bairro} – Atendimento 24 Horas em São Paulo
          </h1>

          <p className="text-lg mb-6 leading-relaxed">
            Precisando de guincho no {bairro} em São Paulo? 
            Atendemos 24 horas por dia com guincho rápido, seguro e profissional. 
            Serviço de reboque veicular, auto socorro e transporte de veículos no {bairro}.
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Guincho 24h no {bairro}</h2>
            <p className="leading-relaxed">
              Nosso serviço de guincho 24h no {bairro} atende emergências como pane mecânica, 
              pane elétrica, bateria descarregada, acidentes e transporte programado.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Serviços de Guincho no {bairro}</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Guincho para carros no {bairro}</li>
              <li>Guincho para motos no {bairro}</li>
              <li>Guincho para caminhonetes no {bairro}</li>
              <li>Guincho leve e pesado no {bairro}</li>
              <li>Auto socorro 24h no {bairro}</li>
              <li>Reboque veicular no {bairro}</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Reboque Rápido no {bairro}</h3>
            <p className="leading-relaxed">
              O serviço de reboque no {bairro} é feito com equipamentos adequados 
              e profissionais experientes, garantindo segurança total ao veículo.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Guincho Perto de Mim no {bairro}</h3>
            <p className="leading-relaxed">
              Se você pesquisou por guincho perto de mim no {bairro}, 
              nosso atendimento local garante chegada rápida em qualquer ponto da região.
            </p>
          </section>

          <section className="mb-8">
            <h4 className="text-lg font-semibold mb-4">Atendimento em Ruas e Avenidas do {bairro}</h4>
            <p className="leading-relaxed">
              Atendemos todas as ruas, avenidas e áreas do {bairro} em São Paulo, 
              incluindo regiões residenciais, comerciais e vias de grande circulação.
            </p>
          </section>

          <hr className="my-8 border-border" />

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Guincho em São Paulo com Atendimento no {bairro}</h2>
            <p className="leading-relaxed mb-4">
              Atuamos em toda a cidade de São Paulo com cobertura estratégica 
              para atender o {bairro} com agilidade, preço justo e suporte 24 horas.
            </p>
            <p className="font-semibold">
              Guincho no {bairro} – São Paulo – Atendimento imediato.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Guincho em bairros próximos{zona ? ` da ${zona}` : ""}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
              {vizinhos.map((vizinho) => (
                <Link
                  key={vizinho.slug}
                  to={`/guincho-${vizinho.slug}`}
                  className="min-w-0 min-h-12 flex items-center justify-center text-center break-words bg-white border border-border rounded-xl px-2 sm:px-4 py-3 text-xs sm:text-sm md:text-base font-medium text-foreground hover:border-primary hover:text-primary hover:shadow-md transition-all"
                >
                  Guincho {vizinho.nome}
                </Link>
              ))}
            </div>
          </section>

          <nav className="mb-8 flex flex-col sm:flex-row gap-3 sm:justify-center text-center">
            <Link
              to="/guincho-sao-paulo"
              className="font-semibold text-primary hover:underline"
            >
              Ver todos os bairros de São Paulo
            </Link>
            <span aria-hidden="true" className="hidden sm:inline text-muted-foreground">
              •
            </span>
            <Link to="/" className="font-semibold text-primary hover:underline">
              Página inicial
            </Link>
          </nav>

          <section className="text-center py-8">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-4 sm:px-8 rounded-lg text-base sm:text-lg transition-colors"
            >
              Solicitar Guincho via WhatsApp
            </a>
          </section>
        </main>
      </div>
    </>
  );
};

export default BairroTemplate;
