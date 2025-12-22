import { IceCream } from "lucide-react";
import logo from "@/assets/logo-header.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-8 sm:py-10 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center text-center sm:text-left">
          {/* Logo */}
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <img
              src={logo}
              alt="Garagem do Ben"
              className="h-12 sm:h-14 md:h-16 w-auto brightness-0 invert opacity-90"
            />
          </div>

          {/* Slogan */}
          <div className="sm:text-center">
            <div className="flex items-center justify-center gap-2 text-background/80">
              <IceCream className="w-4 sm:w-5 h-4 sm:h-5" />
              <span className="font-medium text-sm sm:text-base">Qualidade que dá sabor ao seu negócio</span>
            </div>
          </div>

          {/* Contact */}
          <div className="sm:text-right">
            <p className="text-background/80 text-xs sm:text-sm">
              Av. Nova América, 1371 - Guarulhos, SP
            </p>
            <a
              href="mailto:garagemdoben@hotmail.com"
              className="text-background/80 text-xs sm:text-sm hover:text-background transition-colors duration-200 break-all"
            >
              garagemdoben@hotmail.com
            </a>
          </div>
        </div>

        <div className="border-t border-background/20 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-background/60 text-xs sm:text-sm">
            © {currentYear} Garagem do Ben - Produtos para Sorvete. Todos os direitos reservados.
          </p>
          <p className="text-background/40 text-xs mt-1 sm:mt-2">
            CNPJ: 54.130.466/0001-30
          </p>
        </div>
      </div>
    </footer>
  );
}
