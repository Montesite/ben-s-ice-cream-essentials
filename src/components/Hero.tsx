import { IceCream } from "lucide-react";
import logo from "@/assets/logo.png";
import heroImage from "@/assets/hero-icecream.jpg";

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
      className="relative min-h-screen flex items-center justify-center gradient-hero overflow-hidden pt-20"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-pink/30 blob-shape animate-float opacity-60" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary/30 blob-shape animate-float-delayed opacity-60" />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-blue-candy/40 blob-shape animate-float opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm rounded-full text-sm text-primary font-medium mb-6 shadow-soft">
              <IceCream className="w-4 h-4" />
              <span>Qualidade que dá sabor ao seu negócio</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6 leading-tight">
              Garagem do Ben
            </h1>

            <h2 className="text-xl md:text-2xl text-muted-foreground font-light mb-8 leading-relaxed">
              Produtos de qualidade para a produção de sorvetes artesanais e industriais.
              Atendemos sorveterias em toda a região com agilidade e preço justo.
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-mint-dark transition-all duration-300 shadow-elevated hover:shadow-soft hover:-translate-y-1"
              >
                Solicitar orçamento
              </a>
              <button
                onClick={handleScrollToProducts}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-semibold text-lg hover:bg-pink-dark hover:text-background transition-all duration-300 shadow-soft"
              >
                Nossos produtos
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-3xl scale-110" />
              <img
                src={heroImage}
                alt="Sorvetes artesanais coloridos com casquinhas, coberturas e toppings - Garagem do Ben"
                className="relative w-80 md:w-[28rem] lg:w-[32rem] h-auto rounded-3xl shadow-elevated animate-float object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
