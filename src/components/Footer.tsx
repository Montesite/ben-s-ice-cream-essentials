import { IceCream } from "lucide-react";
import logo from "@/assets/logo.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Garagem do Ben"
              className="h-16 w-auto brightness-0 invert opacity-90"
            />
          </div>

          {/* Slogan */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-background/80">
              <IceCream className="w-5 h-5" />
              <span className="font-medium">Qualidade que dá sabor ao seu negócio</span>
            </div>
          </div>

          {/* Contact */}
          <div className="text-right">
            <p className="text-background/80 text-sm">
              Av. Nova América, 1371 - Guarulhos, SP
            </p>
            <a
              href="mailto:garagemdoben@hotmail.com"
              className="text-background/80 text-sm hover:text-background transition-colors duration-200"
            >
              garagemdoben@hotmail.com
            </a>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-background/60 text-sm">
            © {currentYear} Garagem do Ben - Produtos para Sorvete. Todos os direitos reservados.
          </p>
          <p className="text-background/40 text-xs mt-2">
            CNPJ: 54.130.466/0001-30
          </p>
        </div>
      </div>
    </footer>
  );
}
