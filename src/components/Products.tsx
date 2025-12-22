import { IceCream, Droplets, Cherry, Package, Sparkles } from "lucide-react";
import productCones from "@/assets/product-cones.jpg";
import productToppings from "@/assets/product-toppings-new.jpg";
import productIngredients from "@/assets/product-ingredients.jpg";

const products = [
  {
    icon: IceCream,
    title: "Casquinhas para sorvetes",
    description: "Variedade de casquinhas para todos os tipos de sorvete, garantindo qualidade e sabor.",
    color: "primary",
    image: productCones,
  },
  {
    icon: Droplets,
    title: "Bases, ligas e emulsificantes",
    description: "Preparados especiais para a produção de sorvetes cremosos e consistentes.",
    color: "secondary",
    image: productIngredients,
  },
  {
    icon: Package,
    title: "Ingredientes e insumos",
    description: "Tudo que você precisa para criar sorvetes únicos e deliciosos.",
    color: "accent",
    image: productIngredients,
  },
  {
    icon: Cherry,
    title: "Coberturas e toppings",
    description: "Complementos irresistíveis para finalizar seu sorvete com perfeição.",
    color: "primary",
    image: productToppings,
  },
  {
    icon: Sparkles,
    title: "Produtos auxiliares",
    description: "Itens essenciais para auxiliar na produção e apresentação dos sorvetes.",
    color: "secondary",
    image: productCones,
  },
];

const colorClasses = {
  primary: {
    bg: "bg-mint-light",
    icon: "bg-primary/20 text-mint-dark",
    border: "border-primary/20 hover:border-primary/40",
  },
  secondary: {
    bg: "bg-pink-light",
    icon: "bg-secondary/30 text-pink-dark",
    border: "border-secondary/20 hover:border-secondary/40",
  },
  accent: {
    bg: "bg-accent/30",
    icon: "bg-accent/40 text-accent-foreground",
    border: "border-accent/20 hover:border-accent/40",
  },
};

export default function Products() {
  return (
    <section id="produtos" className="py-12 sm:py-16 md:py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-secondary/30 text-pink-dark rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            O que oferecemos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4 sm:mb-6">
            Nossos produtos
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-3xl mx-auto px-2 sm:px-0">
            Trabalhamos com uma linha completa de produtos para atender todas as 
            necessidades da sua sorveteria.
          </p>
        </div>

        {/* Featured Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12 md:mb-16">
          <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-card group">
            <img
              src={productCones}
              alt="Casquinhas e cones de sorvete variados"
              className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
              <h3 className="text-background font-heading font-bold text-base sm:text-lg">Casquinhas</h3>
              <p className="text-background/80 text-xs sm:text-sm">Variedade para todos os gostos</p>
            </div>
          </div>
          <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-card group">
            <img
              src={productToppings}
              alt="Coberturas e toppings coloridos para sorvetes"
              className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
              <h3 className="text-background font-heading font-bold text-base sm:text-lg">Coberturas</h3>
              <p className="text-background/80 text-xs sm:text-sm">Sabores irresistíveis</p>
            </div>
          </div>
          <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-card group sm:col-span-2 md:col-span-1">
            <img
              src={productIngredients}
              alt="Ingredientes para produção de sorvetes"
              className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
              <h3 className="text-background font-heading font-bold text-base sm:text-lg">Ingredientes</h3>
              <p className="text-background/80 text-xs sm:text-sm">Qualidade garantida</p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {products.map((product, index) => {
            const colors = colorClasses[product.color as keyof typeof colorClasses];
            return (
              <div
                key={product.title}
                className={`group relative bg-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 border ${colors.border} shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-2`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute top-0 right-0 w-20 sm:w-24 lg:w-32 h-20 sm:h-24 lg:h-32 ${colors.bg} rounded-bl-[60px] sm:rounded-bl-[80px] lg:rounded-bl-[100px] rounded-tr-2xl sm:rounded-tr-3xl -z-10 opacity-50`} />
                
                <div className={`w-12 sm:w-14 lg:w-16 h-12 sm:h-14 lg:h-16 rounded-xl sm:rounded-2xl ${colors.icon} flex items-center justify-center mb-4 sm:mb-5 lg:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <product.icon className="w-6 sm:w-7 lg:w-8 h-6 sm:h-7 lg:h-8" />
                </div>
                
                <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-2 sm:mb-3">
                  {product.title}
                </h3>
                
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-10 sm:mt-12 md:mt-16 px-4 sm:px-0">
          <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
            Quer conhecer nossa linha completa de produtos?
          </p>
          <a
            href="https://wa.me/5511993620160"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-full font-semibold text-base sm:text-lg hover:bg-mint-dark transition-all duration-300 shadow-elevated hover:shadow-soft"
          >
            Solicite nosso catálogo
          </a>
        </div>
      </div>
    </section>
  );
}
