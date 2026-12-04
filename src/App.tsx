import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Clique from "./pages/Clique";

// Página Hub SEO
import GuinchoSaoPaulo from "./pages/GuinchoSaoPaulo";

// Zona Central
import GuinchoSe from "./pages/bairros/GuinchoSe";
import GuinchoRepublica from "./pages/bairros/GuinchoRepublica";
import GuinchoBelaVista from "./pages/bairros/GuinchoBelaVista";
import GuinchoConsolacao from "./pages/bairros/GuinchoConsolacao";
import GuinchoLiberdade from "./pages/bairros/GuinchoLiberdade";
import GuinchoBras from "./pages/bairros/GuinchoBras";
import GuinchoBomRetiro from "./pages/bairros/GuinchoBomRetiro";
import GuinchoCambuci from "./pages/bairros/GuinchoCambuci";

// Zona Norte
import GuinchoSantana from "./pages/bairros/GuinchoSantana";
import GuinchoTucuruvi from "./pages/bairros/GuinchoTucuruvi";
import GuinchoJacana from "./pages/bairros/GuinchoJacana";
import GuinchoCasaVerde from "./pages/bairros/GuinchoCasaVerde";
import GuinchoLimao from "./pages/bairros/GuinchoLimao";
import GuinchoFreguesiaDoO from "./pages/bairros/GuinchoFreguesiaDoO";

// Zona Leste
import GuinchoMooca from "./pages/bairros/GuinchoMooca";
import GuinchoTatuape from "./pages/bairros/GuinchoTatuape";
import GuinchoPenha from "./pages/bairros/GuinchoPenha";
import GuinchoVilaMatilde from "./pages/bairros/GuinchoVilaMatilde";
import GuinchoItaquera from "./pages/bairros/GuinchoItaquera";
import GuinchoSaoMateus from "./pages/bairros/GuinchoSaoMateus";
import GuinchoSaoMiguelPaulista from "./pages/bairros/GuinchoSaoMiguelPaulista";
import GuinchoGuaianases from "./pages/bairros/GuinchoGuaianases";
import GuinchoCidadeTiradentes from "./pages/bairros/GuinchoCidadeTiradentes";
import GuinchoAricanduva from "./pages/bairros/GuinchoAricanduva";
import GuinchoCarrao from "./pages/bairros/GuinchoCarrao";
import GuinchoVilaPrudente from "./pages/bairros/GuinchoVilaPrudente";
import GuinchoCidadeLider from "./pages/bairros/GuinchoCidadeLider";

// Zona Sul
import GuinchoSantoAmaro from "./pages/bairros/GuinchoSantoAmaro";
import GuinchoJabaquara from "./pages/bairros/GuinchoJabaquara";
import GuinchoSaude from "./pages/bairros/GuinchoSaude";
import GuinchoMoema from "./pages/bairros/GuinchoMoema";
import GuinchoBrooklin from "./pages/bairros/GuinchoBrooklin";
import GuinchoCampoBelo from "./pages/bairros/GuinchoCampoBelo";
import GuinchoInterlagos from "./pages/bairros/GuinchoInterlagos";
import GuinchoCapaoRedondo from "./pages/bairros/GuinchoCapaoRedondo";
import GuinchoCampoLimpo from "./pages/bairros/GuinchoCampoLimpo";
import GuinchoGrajau from "./pages/bairros/GuinchoGrajau";
import GuinchoParelheiros from "./pages/bairros/GuinchoParelheiros";

// Zona Oeste
import GuinchoLapa from "./pages/bairros/GuinchoLapa";
import GuinchoPinheiros from "./pages/bairros/GuinchoPinheiros";
import GuinchoPerdizes from "./pages/bairros/GuinchoPerdizes";
import GuinchoPompeia from "./pages/bairros/GuinchoPompeia";
import GuinchoBarraFunda from "./pages/bairros/GuinchoBarraFunda";
import GuinchoButanta from "./pages/bairros/GuinchoButanta";
import GuinchoMorumbi from "./pages/bairros/GuinchoMorumbi";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/clique" element={<Clique />} />
          
          {/* Página Hub SEO */}
          <Route path="/guincho-sao-paulo" element={<GuinchoSaoPaulo />} />
          
          {/* Zona Central */}
          <Route path="/guincho-se" element={<GuinchoSe />} />
          <Route path="/guincho-republica" element={<GuinchoRepublica />} />
          <Route path="/guincho-bela-vista" element={<GuinchoBelaVista />} />
          <Route path="/guincho-consolacao" element={<GuinchoConsolacao />} />
          <Route path="/guincho-liberdade" element={<GuinchoLiberdade />} />
          <Route path="/guincho-bras" element={<GuinchoBras />} />
          <Route path="/guincho-bom-retiro" element={<GuinchoBomRetiro />} />
          <Route path="/guincho-cambuci" element={<GuinchoCambuci />} />
          
          {/* Zona Norte */}
          <Route path="/guincho-santana" element={<GuinchoSantana />} />
          <Route path="/guincho-tucuruvi" element={<GuinchoTucuruvi />} />
          <Route path="/guincho-jacana" element={<GuinchoJacana />} />
          <Route path="/guincho-casa-verde" element={<GuinchoCasaVerde />} />
          <Route path="/guincho-limao" element={<GuinchoLimao />} />
          <Route path="/guincho-freguesia-do-o" element={<GuinchoFreguesiaDoO />} />
          
          {/* Zona Leste */}
          <Route path="/guincho-mooca" element={<GuinchoMooca />} />
          <Route path="/guincho-tatuape" element={<GuinchoTatuape />} />
          <Route path="/guincho-penha" element={<GuinchoPenha />} />
          <Route path="/guincho-vila-matilde" element={<GuinchoVilaMatilde />} />
          <Route path="/guincho-itaquera" element={<GuinchoItaquera />} />
          <Route path="/guincho-sao-mateus" element={<GuinchoSaoMateus />} />
          <Route path="/guincho-sao-miguel-paulista" element={<GuinchoSaoMiguelPaulista />} />
          <Route path="/guincho-guaianases" element={<GuinchoGuaianases />} />
          <Route path="/guincho-cidade-tiradentes" element={<GuinchoCidadeTiradentes />} />
          <Route path="/guincho-aricanduva" element={<GuinchoAricanduva />} />
          <Route path="/guincho-carrao" element={<GuinchoCarrao />} />
          <Route path="/guincho-vila-prudente" element={<GuinchoVilaPrudente />} />
          <Route path="/guincho-cidade-lider" element={<GuinchoCidadeLider />} />
          
          {/* Zona Sul */}
          <Route path="/guincho-santo-amaro" element={<GuinchoSantoAmaro />} />
          <Route path="/guincho-jabaquara" element={<GuinchoJabaquara />} />
          <Route path="/guincho-saude" element={<GuinchoSaude />} />
          <Route path="/guincho-moema" element={<GuinchoMoema />} />
          <Route path="/guincho-brooklin" element={<GuinchoBrooklin />} />
          <Route path="/guincho-campo-belo" element={<GuinchoCampoBelo />} />
          <Route path="/guincho-interlagos" element={<GuinchoInterlagos />} />
          <Route path="/guincho-capao-redondo" element={<GuinchoCapaoRedondo />} />
          <Route path="/guincho-campo-limpo" element={<GuinchoCampoLimpo />} />
          <Route path="/guincho-grajau" element={<GuinchoGrajau />} />
          <Route path="/guincho-parelheiros" element={<GuinchoParelheiros />} />
          
          {/* Zona Oeste */}
          <Route path="/guincho-lapa" element={<GuinchoLapa />} />
          <Route path="/guincho-pinheiros" element={<GuinchoPinheiros />} />
          <Route path="/guincho-perdizes" element={<GuinchoPerdizes />} />
          <Route path="/guincho-pompeia" element={<GuinchoPompeia />} />
          <Route path="/guincho-barra-funda" element={<GuinchoBarraFunda />} />
          <Route path="/guincho-butanta" element={<GuinchoButanta />} />
          <Route path="/guincho-morumbi" element={<GuinchoMorumbi />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
