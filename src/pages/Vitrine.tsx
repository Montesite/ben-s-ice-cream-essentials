import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logoHeader from "@/assets/logo-header.png";

const Vitrine = () => {
  const [iframeHeight, setIframeHeight] = useState(0);

  useEffect(() => {
    const calculateHeight = () => {
      const headerHeight = 80;
      const badgeHeight = 63;
      const availableHeight = window.innerHeight - headerHeight - badgeHeight;
      setIframeHeight(availableHeight);
    };

    // Trava o scroll do body
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    calculateHeight();
    window.addEventListener("resize", calculateHeight);

    return () => {
      window.removeEventListener("resize", calculateHeight);
      // Restaura o scroll ao sair da página
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      {/* Header fixo - 80px */}
      <header className="h-20 w-full bg-white shadow-sm flex items-center justify-between px-6 flex-shrink-0">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoHeader} alt="Garagem do Ben" className="h-12 w-auto" />
          <span className="text-xl font-heading font-bold text-primary">
            Garagem do Ben
          </span>
        </Link>
        <Link
          to="/"
          className="text-primary hover:text-primary/80 font-medium transition-colors"
        >
          ← Voltar ao Site
        </Link>
      </header>

      {/* Iframe ocupando o espaço restante */}
      <main className="w-full flex-shrink-0" style={{ height: `${iframeHeight}px` }}>
        <iframe
          src="https://garagemdobenprodutosparasorvetes.egestor.com.br/vitrine/"
          style={{ width: "100%", height: "100%", border: "none" }}
          title="Demonstração de Vitrine"
        />
      </main>
    </div>
  );
};

export default Vitrine;
