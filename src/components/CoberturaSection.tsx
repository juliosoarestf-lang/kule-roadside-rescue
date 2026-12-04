import { Link } from "react-router-dom";
import { todasZonas, totalBairros } from "@/data/bairros";

/**
 * Cobertura section for the home page.
 *
 * Gives search engines and visitors a real path from the landing page into
 * the neighborhood pages, which were previously unreachable from home.
 */
export const CoberturaSection = () => {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
          Onde atendemos
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Atendimento 24 horas em {totalBairros} bairros de São Paulo. Escolha o
          seu para ver os serviços de guincho da região.
        </p>

        <div className="space-y-10">
          {todasZonas.map(([zona, bairros]) => (
            <div key={zona}>
              <h3 className="text-xl font-semibold text-foreground mb-4 border-b border-border pb-2">
                {zona}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                {bairros.map((bairro) => (
                  <Link
                    key={bairro.slug}
                    to={`/guincho-${bairro.slug}`}
                    className="min-w-0 min-h-12 flex items-center justify-center text-center break-words bg-white border border-border rounded-xl px-2 sm:px-4 py-3 text-xs sm:text-sm md:text-base font-medium text-foreground hover:border-primary hover:text-primary hover:shadow-md transition-all"
                  >
                    Guincho {bairro.nome}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/guincho-sao-paulo"
            className="inline-block border-2 border-foreground text-foreground hover:bg-foreground hover:text-background font-semibold px-8 py-4 rounded-lg transition-colors"
          >
            Ver todos os bairros de São Paulo
          </Link>
          <p className="text-muted-foreground mt-6">
            E região — consulte-nos para outras localidades
          </p>
        </div>
      </div>
    </section>
  );
};
