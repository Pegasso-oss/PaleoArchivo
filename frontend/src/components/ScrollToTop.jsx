import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Vuelve arriba al cambiar de página. Si la dirección señala una ficha (?ficha=…), la página que la
// muestra se encarga de llevarla a la vista, así que aquí no se desplaza.
const ScrollToTop = () => {
  const { pathname, search } = useLocation();
  const focused = new URLSearchParams(search).has("ficha");

  useEffect(() => {
    if (focused) return undefined;
    // Le damos unos milisegundos para que la página termine de renderizar
    const timeoutId = setTimeout(() => window.scrollTo(0, 0), 5);
    return () => clearTimeout(timeoutId);
  }, [pathname, focused]);

  return null;
};

export default ScrollToTop;
