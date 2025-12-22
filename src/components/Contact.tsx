import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    content: "Av. Nova América, 1371 - Santa Cecília",
    subcontent: "Guarulhos, SP - CEP 07123-250",
  },
  {
    icon: Phone,
    title: "Telefone",
    content: "Fale conosco pelo WhatsApp",
    link: "https://wa.me/5511993620160",
  },
  {
    icon: Mail,
    title: "E-mail",
    content: "garagemdoben@hotmail.com",
    link: "mailto:garagemdoben@hotmail.com",
  },
  {
    icon: Clock,
    title: "Horário de funcionamento",
    content: "Segunda a sexta: 09h às 18h",
    subcontent: "Sábado: 08h às 12h",
  },
];

export default function Contact() {
  return (
    <section id="contato" className="py-12 sm:py-16 md:py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-accent/40 text-accent-foreground rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            Fale conosco
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4 sm:mb-6">
            Entre em contato
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-3xl mx-auto px-2 sm:px-0">
            Estamos prontos para atender você e ajudar no sucesso do seu negócio.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-4 sm:space-y-6">
            {contactInfo.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 bg-card rounded-xl sm:rounded-2xl border border-border hover:border-primary/40 hover:shadow-soft transition-all duration-300"
              >
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-heading font-bold text-foreground mb-0.5 sm:mb-1">
                    {item.title}
                  </h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      target={item.link.startsWith("http") ? "_blank" : undefined}
                      rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors duration-200 break-words"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <p className="text-sm sm:text-base text-muted-foreground break-words">{item.content}</p>
                  )}
                  {item.subcontent && (
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">
                      {item.subcontent}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className="relative">
            <div className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 bg-primary/20 blob-shape hidden sm:block" />
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-card border border-border h-[280px] sm:h-[350px] md:h-[400px] lg:h-full lg:min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.9558736091!2d-46.52!3d-23.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDI4JzEyLjAiUyA0NsKwMzEnMTIuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Garagem do Ben - Av. Nova América, 1371, Guarulhos, SP"
              />
            </div>
          </div>
        </div>

        {/* CTA Card */}
        <div className="mt-10 sm:mt-12 md:mt-16 gradient-hero rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-20 sm:w-24 md:w-32 h-20 sm:h-24 md:h-32 bg-primary/20 blob-shape hidden sm:block" />
          <div className="absolute bottom-0 right-0 w-24 sm:w-32 md:w-40 h-24 sm:h-32 md:h-40 bg-secondary/20 blob-shape hidden sm:block" />
          
          <div className="relative z-10">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-foreground mb-3 sm:mb-4">
              Pronto para impulsionar seu negócio?
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-5 sm:mb-6 md:mb-8 max-w-2xl mx-auto px-2 sm:px-0">
              Entre em contato conosco e descubra como podemos ajudar sua sorveteria 
              a oferecer produtos de qualidade com o melhor custo-benefício.
            </p>
            <a
              href="https://wa.me/5511993620160"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground rounded-full font-semibold text-base sm:text-lg hover:bg-mint-dark transition-all duration-300 shadow-elevated hover:shadow-soft"
            >
              Fale agora pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
