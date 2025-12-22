import { Target, Eye, Heart, Users, Award, Truck } from "lucide-react";
import aboutImage from "@/assets/about-image.jpg";

const values = [
  {
    icon: Award,
    title: "Qualidade",
    description: "Trabalhamos apenas com produtos que garantam bons resultados.",
  },
  {
    icon: Users,
    title: "Compromisso",
    description: "O cliente é nossa prioridade em todas as decisões.",
  },
  {
    icon: Heart,
    title: "Honestidade",
    description: "Relações claras e responsáveis com clientes e parceiros.",
  },
  {
    icon: Truck,
    title: "Agilidade",
    description: "Rapidez no atendimento e na entrega.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="py-12 sm:py-16 md:py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-mint-light text-mint-dark rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            Conheça nossa história
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4 sm:mb-6">
            Sobre a Garagem do Ben
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-3xl mx-auto px-2 sm:px-0">
            Nascemos com a proposta de facilitar o dia a dia de quem trabalha com sorvetes.
          </p>
        </div>

        {/* Image Banner */}
        <div className="relative mb-10 sm:mb-12 md:mb-16 rounded-2xl sm:rounded-3xl overflow-hidden shadow-elevated">
          <img
            src={aboutImage}
            alt="Produção artesanal de sorvetes - sorvetes coloridos sendo preparados em ambiente profissional"
            className="w-full h-48 sm:h-56 md:h-80 lg:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
            <p className="text-background text-sm sm:text-base md:text-lg lg:text-xl font-medium drop-shadow-lg">
              Mais de uma década dedicando-se ao universo dos sorvetes
            </p>
          </div>
        </div>

        {/* History Card */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center mb-12 sm:mb-16 md:mb-20">
          <div className="relative">
            <div className="absolute -top-2 sm:-top-4 -left-2 sm:-left-4 w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 bg-pink/30 blob-shape hidden sm:block" />
            <div className="relative bg-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 xl:p-10 shadow-card border border-border">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground mb-3 sm:mb-4">
                Nossa história
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                A Garagem do Ben Produtos para Sorvetes surgiu com a proposta de facilitar 
                o dia a dia de quem trabalha no seguimento de sorvetes. O negócio nasceu de 
                forma simples, inspirado no espírito empreendedor e na vontade de oferecer 
                produtos de qualidade, bom atendimento e soluções práticas.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                Desde o início, a Garagem do Ben se dedicou a selecionar cuidadosamente seus 
                produtos, buscando sempre atender às necessidades reais dos clientes. Com 
                atendimento próximo, agilidade e compromisso, a empresa conquistou a confiança 
                do mercado.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Hoje, somos reconhecidos pelo relacionamento transparente com clientes e 
                parceiros, mantendo nossa essência: <strong className="text-foreground">crescer junto com quem vive do sorvete</strong>.
              </p>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-mint-light rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 border border-primary/20">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl sm:rounded-2xl bg-primary/20 flex items-center justify-center">
                  <Target className="w-5 sm:w-6 h-5 sm:h-6 text-mint-dark" />
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground">
                  Missão
                </h3>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Oferecer produtos de qualidade para a produção de sorvetes, atendendo nossos 
                clientes com agilidade, confiança e preço justo, contribuindo para o sucesso 
                de cada negócio atendido.
              </p>
            </div>

            <div className="bg-pink-light rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 border border-secondary/20">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl sm:rounded-2xl bg-secondary/30 flex items-center justify-center">
                  <Eye className="w-5 sm:w-6 h-5 sm:h-6 text-pink-dark" />
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground">
                  Visão
                </h3>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Ser reconhecida como referência em produtos para sorvetes na região, 
                destacando-se pela excelência no atendimento, variedade de produtos e 
                compromisso com a satisfação dos clientes.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-foreground text-center mb-8 sm:mb-10 md:mb-12">
            Nossos valores
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group bg-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-border hover:border-primary/40 hover:shadow-card transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-5 sm:w-6 md:w-7 h-5 sm:h-6 md:h-7 text-primary" />
                </div>
                <h4 className="text-sm sm:text-base md:text-lg font-heading font-bold text-foreground mb-1 sm:mb-2">
                  {value.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
