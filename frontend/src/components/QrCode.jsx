// src/components/QrCode.jsx
// Código QR en SVG (librería qrcode-generator). Se dibuja con rectángulos a partir de la matriz del
// código, sin insertar HTML. Nivel de corrección M: aguanta algo de suciedad o un pliegue al imprimirlo.
import React, { useMemo } from "react";
import qrcode from "qrcode-generator";

export default function QrCode({ value, size = 120, title }) {
  const { count, path } = useMemo(() => {
    const qr = qrcode(0, "M");
    qr.addData(value);
    qr.make();
    const n = qr.getModuleCount();
    let d = "";
    for (let row = 0; row < n; row++) {
      for (let col = 0; col < n; col++) {
        if (qr.isDark(row, col)) d += `M${col + 4} ${row + 4}h1v1h-1z`;
      }
    }
    return { count: n, path: d };
  }, [value]);

  const box = count + 8; // margen de 4 módulos, el que pide el estándar
  return (
    <svg viewBox={`0 0 ${box} ${box}`} width={size} height={size} role="img" aria-label={title ?? value}
      shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect width={box} height={box} fill="#fff" />
      <path d={path} fill="#000" />
    </svg>
  );
}
