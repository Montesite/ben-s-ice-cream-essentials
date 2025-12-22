import { useEffect, useState } from "react";
import Header from "@/components/Header";

const Vitrine = () => {
  const [iframeHeight, setIframeHeight] = useState(0);

  useEffect(() => {
    const calculateHeight = () => {
      const headerHeight = 80;
      // Removido o badgeHeight - iframe ocupa todo o espaço restante
      const availableHeight = window.innerHeight - headerHeight;
      setIframeHeight(availableHeight);
    };

    // Trava o scroll do body
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Remove/oculta o badge do MonteSite APENAS nesta página
    const badgeEl = document.getElementById("montesite-footer-badge");
    const prevBadgeDisplay = badgeEl?.style.display;
    const prevBadgeHeight = badgeEl?.style.height;
    if (badgeEl) {
      badgeEl.innerHTML = "";
      badgeEl.style.display = "none";
      badgeEl.style.height = "0px";
    }

    calculateHeight();
    window.addEventListener("resize", calculateHeight);

    return () => {
      window.removeEventListener("resize", calculateHeight);

      // Restaura o scroll ao sair da página
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";

      // Restaura o badge nas outras páginas
      if (badgeEl) {
        badgeEl.style.display = prevBadgeDisplay ?? "";
        badgeEl.style.height = prevBadgeHeight ?? "";
      }
    };
  }, []);

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      {/* Header padrão do site */}
      <Header />

      {/* Espaçador para o header fixo */}
      <div className="h-20 flex-shrink-0" />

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
