import { IceCream } from "lucide-react";
import logo from "@/assets/logo.png";
import heroBackground from "@/assets/hero-background.jpg";

export default function Hero() {
  const handleScrollToProducts = () => {
    const element = document.querySelector("#produtos");
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleScrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20 pb-8 sm:pb-0"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left max-w-2xl order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-background/80 backdrop-blur-sm rounded-full text-xs sm:text-sm text-primary font-medium mb-4 sm:mb-6 shadow-soft">
              <IceCream className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Qualidade que dá sabor ao seu negócio</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4 sm:mb-6 leading-tight">
              Garagem do Ben
            </h1>

            <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground font-light mb-6 sm:mb-8 leading-relaxed px-2 sm:px-0">
              Produtos de qualidade para a produção de sorvetes artesanais e industriais.
              Atendemos sorveterias em toda a região com agilidade e preço justo.
            </h2>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-4 sm:px-0">
              <a
                href="https://wa.me/5511993620160"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-full font-semibold text-base sm:text-lg hover:bg-mint-dark transition-all duration-300 shadow-elevated hover:shadow-soft hover:-translate-y-1"
              >
                Solicitar orçamento
              </a>
              <button
                onClick={handleScrollToProducts}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-secondary text-secondary-foreground rounded-full font-semibold text-base sm:text-lg hover:bg-pink-dark hover:text-background transition-all duration-300 shadow-soft"
              >
                Nossos produtos
              </button>
            </div>
          </div>

          {/* Logo/Image */}
          <div className="flex-1 flex justify-center lg:justify-end order-1 lg:order-2 mb-4 lg:mb-0">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-110" />
              <img
                src={logo}
                alt="Garagem do Ben - Produtos para Sorvete - Logo com casquinha de sorvete"
                className="relative w-48 sm:w-64 md:w-80 lg:w-96 xl:w-[28rem] h-auto drop-shadow-2xl animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
