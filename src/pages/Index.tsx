import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { TowRequestModal } from "@/components/TowRequestModal";
import { GallerySection } from "@/components/GallerySection";
import { trackClick } from "@/lib/clickTracker";
import kuleLogo from "@/assets/kule-logo.png";
import mobileCover from "@/assets/mobile-cover.jpg";
import desktopCover from "@/assets/desktop-cover.jpg";
import heroBg1 from "@/assets/hero-bg-1.png";
import heroBg2 from "@/assets/hero-bg-2.png";
import heroBg3 from "@/assets/hero-bg-3.png";
import mobileBg1 from "@/assets/mobile-bg-1.png";
import mobileBg2 from "@/assets/mobile-bg-2.png";
import mobileBg3 from "@/assets/mobile-bg-3.png";
const Index = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [headerButtonText, setHeaderButtonText] = useState("Solicitar Guincho");
  const [whatsappMessage, setWhatsappMessage] = useState<string | null>(null);
  const backgrounds = [heroBg1, heroBg2, heroBg3];
  const mobileBackgrounds = [mobileBg1, mobileBg2, mobileBg3];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex(prev => (prev + 1) % backgrounds.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const textInterval = setInterval(() => {
      setHeaderButtonText(prev => prev === "Solicitar Guincho" ? "Solicite Agora" : "Solicitar Guincho");
    }, 3000);
    return () => clearInterval(textInterval);
  }, []);
  useEffect(() => {
    const firstMessageTimer = setTimeout(() => {
      setWhatsappMessage("Olá como podemos ajudar");
      const hideFirstTimer = setTimeout(() => {
        setWhatsappMessage(null);
      }, 5000);
      return () => clearTimeout(hideFirstTimer);
    }, 10000);
    const secondMessageTimer = setTimeout(() => {
      setWhatsappMessage("Estamos próximos de você");
      const hideSecondTimer = setTimeout(() => {
        setWhatsappMessage(null);
      }, 5000);
      return () => clearTimeout(hideSecondTimer);
    }, 20000);
    return () => {
      clearTimeout(firstMessageTimer);
      clearTimeout(secondMessageTimer);
    };
  }, []);
  return <>
      <Helmet>
        <title>Kule Guincho, Guaianases e região - Auto socorro 24 horas</title>
        <meta name="description" content="Guincho 24 horas em Guaianases e região. Atendimento rápido e seguro para reboque, pane seca e acidentes. Atendemos toda Zona Leste de São Paulo." />
        <link rel="canonical" href="https://kuleguincho.com/" />
        <meta property="og:title" content="Kule Guincho, Guaianases e região - Auto socorro 24h" />
        <meta property="og:description" content="Guincho 24 horas em Guaianases e região Leste de SP" />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
      {/* Fixed WhatsApp Button with Message Bubble - Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden flex items-end gap-3">
        {/* Message Bubble */}
        {whatsappMessage && <div className="bg-white text-foreground px-4 py-3 rounded-2xl shadow-lg max-w-[200px] animate-fade-in" style={{
        animation: 'fade-in 0.5s ease-out'
      }}>
            <p className="text-sm font-medium">{whatsappMessage}</p>
            <div className="absolute -right-2 bottom-4 w-0 h-0 border-t-8 border-t-transparent border-l-8 border-l-white border-b-8 border-b-transparent" />
          </div>}
        
        {/* WhatsApp Button */}
        <a href="https://wa.me/5511966227249?text=Ol%C3%A1%20Kule%20Quero%20Solicitar%20Guincho" target="_blank" rel="noopener noreferrer" onClick={() => trackClick('whatsappFlutuante')} className="bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110 flex-shrink-0" aria-label="WhatsApp">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <img src={kuleLogo} alt="KULE Guincho" className="h-12 md:h-16" />
          <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 md:px-8 py-5 md:py-6 text-base md:text-lg transition-all duration-500">
            {headerButtonText}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 md:pt-40 pb-16 md:pb-24 px-4 overflow-hidden">
        {/* Background Images - Desktop */}
        <div className="hidden md:block absolute inset-0 z-0">
          {backgrounds.map((bg, index) => <div key={index} className="absolute inset-0 transition-opacity duration-1000 ease-in-out" style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: currentBgIndex === index ? 1 : 0
        }} />)}
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background/90" />
        </div>
        
        {/* Background Images - Mobile */}
        <div className="md:hidden absolute inset-0 z-0">
          {mobileBackgrounds.map((bg, index) => <div key={index} className="absolute inset-0 transition-opacity duration-1000 ease-in-out" style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: currentBgIndex === index ? 1 : 0
        }} />)}
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background/90" />
        </div>
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <div className="space-y-4 mb-8">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground">
              <span className="block text-animate-slide">Solicite</span>
              <span className="block text-animate-slide text-animate-delay-1 text-black md:text-primary">
                Guincho
              </span>
            </h2>
          </div>
          
          
          
          <p className="text-lg md:text-xl text-black mb-8 text-animate-slide text-animate-delay-2 font-semibold">
            Atendimento rápido e seguro onde você estiver
          </p>

          <div className="flex flex-col items-center gap-4 mb-12">
            <Button onClick={() => { trackClick('solicitarGuincho'); setIsModalOpen(true); }} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-5 text-base md:px-12 md:py-7 md:text-xl animate-fade-in relative overflow-hidden" style={{
            animation: 'fade-in 0.6s ease-out, pulse-soft 1s ease-in-out 5s infinite'
          }}>
              <span className="relative z-10">Solicitar Guincho Agora</span>
              <span className="absolute inset-0 z-0" style={{
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
              animation: 'shimmer 3s ease-in-out infinite',
              transform: 'translateX(-100%)'
            }} />
            </Button>

            <Button asChild size="lg" variant="outline" className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background font-semibold px-6 py-5 text-base md:px-12 md:py-7 md:text-xl animate-fade-in">
              <a href="tel:11966227249" onClick={() => trackClick('ligueAgora')}>
                Ligue agora
              </a>
            </Button>
          </div>

          {/* Hero Image */}
          <div className="rounded-2xl overflow-hidden shadow-2xl animate-fade-in">
            
            
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
            Guincho para todos os tipos de veículos
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">🏍️</span>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Motos</h3>
                    <p className="text-muted-foreground">Transporte seguro e especializado</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">🚗</span>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Carros</h3>
                    <p className="text-muted-foreground">Atendimento para todos os modelos</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">🚙</span>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Caminhonetes</h3>
                    <p className="text-muted-foreground">Equipamento adequado para veículos pesados</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">🚐</span>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Vans</h3>
                    <p className="text-muted-foreground">Transporte especializado para vans e utilitários</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="text-primary text-xl">✓</span>
                  <p className="text-foreground">Atendimento para seguradoras</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary text-xl">✓</span>
                  <p className="text-foreground">Resposta rápida em emergências</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary text-xl">✓</span>
                  <p className="text-foreground">Equipe treinada e profissional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <GallerySection />

      {/* Cities Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Onde atendemos
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {["Guaianases", "Itaquera", "Cidade Líder", "Tatuapé", "São Mateus"].map(city => <div key={city} className="bg-white border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                <p className="text-lg font-medium text-foreground">{city}</p>
                <p className="text-sm text-muted-foreground mt-1">São Paulo - SP</p>
              </div>)}
          </div>
          
          <p className="text-muted-foreground mt-8">
            E região - consulte-nos para outras localidades
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Solicite Agora
          </h2>
          
          <Button onClick={() => setIsModalOpen(true)} size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-12 py-7 text-xl">
            Solicitar Guincho
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-white border-t border-border">
        <div className="container mx-auto max-w-4xl text-center">
          <img src={kuleLogo} alt="KULE Guincho" className="h-16 mx-auto mb-6" />
          <p className="text-muted-foreground mb-4">
            KULE Guincho - Auto Socorro 24 Horas
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Atendimento 24/7 • São Paulo - SP
          </p>
          <p className="text-sm text-muted-foreground">
            Todos os direitos Reservados. Feito por{" "}
            <a 
              href="https://agenciampp.com.br" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 font-medium transition-colors underline"
            >
              MPP
            </a>
          </p>
        </div>
      </footer>

      {/* Modal */}
      <TowRequestModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  </>;
};
export default Index;