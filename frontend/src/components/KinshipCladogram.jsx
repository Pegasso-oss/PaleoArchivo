// src/components/KinshipCladogram.jsx
// Cladograma pequeño de la ficha: el animal y sus parientes del catálogo dentro de un clado raíz.
// Se despliegan los clados de la rama del animal; el resto se muestra plegado (con su número de fichas)
// salvo que sean pequeños. Pulsar un clado lo convierte en raíz; pulsar un animal abre su ficha.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { GitBranch, ZoomOut, Crosshair } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { CLADES, animalColor, animalPath, cladeLabel, getClade, isInClade } from "../data/taxonomy";

const NEAR_MIN = 5;      // el nivel "cercanos" es el clado más concreto con al menos tantas fichas
const SMALL_GROUP = 3;   // un clado fuera de la rama con estas fichas o menos se muestra abierto
const ROW_H = 24;
const COL_W = 105;       // ancho de columna máximo
const MIN_COL_W = 56;    // por debajo, el cladograma se desplaza en horizontal
const LEAF_W = 160;      // espacio para el nombre de cada ficha
const GRAY = "#78716c";

const countIn = (id) => allAnimals.filter((a) => isInClade(a, id)).length;
const usedChildren = (id) => CLADES.filter((c) => c.parent === id && countIn(c.id) > 0).map((c) => c.id);

function nearRoot(animal) {
  const path = animalPath(animal);
  for (let i = path.length - 1; i >= 0; i -= 1) if (countIn(path[i]) >= NEAR_MIN) return path[i];
  return path[0];
}

// Árbol a dibujar desde `rootId`. Las cadenas de un solo hijo sin fichas propias se funden.
function buildTree(rootId, animal) {
  const onPath = new Set(animalPath(animal));
  const build = (startId, isRoot) => {
    let id = startId;
    while (usedChildren(id).length === 1 && !allAnimals.some((a) => a.clado === id)) id = usedChildren(id)[0];
    const total = countIn(id);
    const open = isRoot || onPath.has(id) || total <= SMALL_GROUP;
    if (!open) return { kind: "folded", id, total, me: false };
    const kids = [
      ...usedChildren(id).map((c) => build(c, false)),
      ...allAnimals.filter((a) => a.clado === id).map((a) => ({ kind: "animal", animal: a, me: a.id === animal.id })),
    ];
    return { kind: "clade", id, kids, me: kids.some((k) => k.me) };
  };
  return build(rootId, true);
}

function layout(root, colW) {
  const items = [];
  let row = 0; let maxDepth = 0;
  const walk = (n, depth) => {
    n.depth = depth; maxDepth = Math.max(maxDepth, depth);
    if (n.kind === "clade") { n.kids.forEach((k) => walk(k, depth + 1)); n.row = (n.kids[0].row + n.kids[n.kids.length - 1].row) / 2; }
    else n.row = row++;
    items.push(n);
  };
  walk(root, 0);
  return { items, rows: row, maxDepth, leafX: 12 + (maxDepth + 1) * colW };
}

const KinshipCladogram = ({ animal, language, isLight }) => {
  const kt = useTranslation().tSection("kinship");
  const s = (key) => kt[key];
  const near = nearRoot(animal);
  const [rootId, setRootId] = useState(near);
  const boxRef = useRef(null);
  const [boxW, setBoxW] = useState(0);
  useEffect(() => {
    const box = boxRef.current;
    const observer = new ResizeObserver(([entry]) => setBoxW(entry.contentRect.width));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  const built = useMemo(() => buildTree(rootId, animal), [rootId, animal]);
  const depth = useMemo(() => layout(built, COL_W).maxDepth, [built]);
  // Las columnas se estrechan para que los nombres quepan en el ancho disponible.
  const colW = Math.max(MIN_COL_W, Math.min(COL_W, (boxW - LEAF_W - 12) / (depth + 1)));
  const tree = useMemo(() => layout(built, colW), [built, colW]);
  const color = animalColor(animal);
  const parentId = getClade(rootId).parent;

  const x = (n) => (n.kind === "clade" ? 12 + n.depth * colW : tree.leafX);
  const y = (n) => 16 + n.row * ROW_H;
  const muted = isLight ? "#78716c" : "#a8a29e";
  const btn = `flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-[10px] uppercase tracking-widest font-bold transition-colors ${isLight ? "border-stone-200 text-stone-500 hover:text-stone-900" : "border-white/10 text-stone-400 hover:text-amber-500"}`;
  const treeLink = `/arbol?foco=${encodeURIComponent(animal.clado)}&ficha=${encodeURIComponent(animal.nombre.toLowerCase())}`;

  return (
    <section aria-label={s("title")} className={`rounded-xl border px-4 py-3 ${isLight ? "bg-white border-stone-100" : "bg-white/[0.04] border-white/[0.06]"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <p className={`text-[12px] font-black uppercase tracking-[0.2em] ${isLight ? "text-stone-400" : "text-stone-600"}`}>{s("title")}</p>
        <div className="flex flex-wrap gap-1.5">
          {rootId !== near && <button onClick={() => setRootId(near)} className={btn}><Crosshair size={12} />{s("near")}</button>}
          {parentId && <button onClick={() => setRootId(parentId)} className={btn}><ZoomOut size={12} />{s("wider")}</button>}
          <Link to={treeLink} className={btn}><GitBranch size={12} />{s("inTree")}</Link>
        </div>
      </div>

      <div ref={boxRef} className="overflow-x-auto">
        <svg width={tree.leafX + LEAF_W} height={tree.rows * ROW_H + 12} className="block">
          {tree.items.filter((n) => n.kind === "clade").flatMap((n) => n.kids.map((k) => (
            <path key={`${n.id}-${k.kind === "animal" ? k.animal.id : k.id}`} fill="none" strokeWidth={2}
              stroke={k.me ? color : GRAY} strokeOpacity={k.me ? 1 : 0.45}
              d={`M${x(n)} ${y(n)}V${y(k)}H${x(k) - (k.kind === "clade" ? 0 : 6)}`} />
          )))}
          {tree.items.map((n) => {
            if (n.kind === "animal") {
              return (
                <Link key={n.animal.id} to={`/animal/${encodeURIComponent(n.animal.nombre.toLowerCase())}`}>
                  {n.me && <rect x={x(n) - 4} y={y(n) - 10} width={150} height={20} rx={4} fill={color} fillOpacity={0.15} stroke={color} />}
                  <text x={x(n) + 2} y={y(n) + 4} fontSize={11} fontWeight={n.me ? 900 : 600}
                    fill={n.me ? color : isLight ? "#44403c" : "#d6d3d1"} className="hover:underline">{n.animal.nombre}</text>
                </Link>
              );
            }
            const key = `c-${n.id}`;
            const label = cladeLabel(n.id, language);
            return (
              <g key={key} className="cursor-pointer" onClick={() => setRootId(n.id)}>
                <circle cx={x(n)} cy={y(n)} r={n.kind === "folded" ? 5 : 3.5}
                  fill={n.me ? color : n.kind === "folded" ? "none" : GRAY} stroke={n.me ? color : GRAY} strokeWidth={1.5} />
                <text x={x(n) + (n.kind === "folded" ? 10 : 5)} y={n.kind === "folded" ? y(n) + 4 : y(n) - 6}
                  fontSize={10.5} fontWeight={n.me ? 800 : 500} fill={n.me ? color : muted} className="hover:underline">
                  {n.kind === "folded" ? `${label} (${n.total})` : label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className={`mt-1 text-[10px] ${isLight ? "text-stone-400" : "text-stone-600"}`}>{s("hint")}</p>
    </section>
  );
};

export default KinshipCladogram;
