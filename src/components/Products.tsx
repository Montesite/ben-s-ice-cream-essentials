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
    <section id="produtos" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary/30 text-pink-dark rounded-full text-sm font-medium mb-4">
            O que oferecemos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Nossos produtos
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Trabalhamos com uma linha completa de produtos para atender todas as 
            necessidades da sua sorveteria.
          </p>
        </div>

        {/* Featured Images */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-card group">
            <img
              src={productCones}
              alt="Casquinhas e cones de sorvete variados"
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-background font-heading font-bold text-lg">Casquinhas</h3>
              <p className="text-background/80 text-sm">Variedade para todos os gostos</p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-card group">
            <img
              src={productToppings}
              alt="Coberturas e toppings coloridos para sorvetes"
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-background font-heading font-bold text-lg">Coberturas</h3>
              <p className="text-background/80 text-sm">Sabores irresistíveis</p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-card group">
            <img
              src={productIngredients}
              alt="Ingredientes para produção de sorvetes"
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-background font-heading font-bold text-lg">Ingredientes</h3>
              <p className="text-background/80 text-sm">Qualidade garantida</p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const colors = colorClasses[product.color as keyof typeof colorClasses];
            return (
              <div
                key={product.title}
                className={`group relative bg-card rounded-3xl p-8 border ${colors.border} shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-2`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 ${colors.bg} rounded-bl-[100px] rounded-tr-3xl -z-10 opacity-50`} />
                
                <div className={`w-16 h-16 rounded-2xl ${colors.icon} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <product.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                  {product.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Quer conhecer nossa linha completa de produtos?
          </p>
          <a
            href="https://wa.me/5511985898953"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-mint-dark transition-all duration-300 shadow-elevated hover:shadow-soft"
          >
            Solicite nosso catálogo
          </a>
        </div>
      </div>
    </section>
  );
}
