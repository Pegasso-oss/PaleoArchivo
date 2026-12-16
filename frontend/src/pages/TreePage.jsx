// src/pages/TreePage.jsx
// Árbol completo de la jerarquía: panel de grupos a la izquierda y árbol con zoom y arrastre a la derecha.
// Las fichas de un clado solo aparecen al pulsar ese clado en el árbol; pulsar una ficha abre su página.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, Maximize2, Plus, Minus, ChevronRight, PanelLeftClose, PanelLeftOpen, Bone } from "lucide-react";
import { useUser } from "../context/useUser";
import { allAnimals } from "../data/allData";
import { CLADES, animalPath, cladeLabel, cladePath, getClade, usedClades } from "../data/taxonomy";

const ROW_H = 34;    // alto de una hoja de clado
const CARD_H = 112;  // alto de la tarjeta de una ficha (nombre + foto)
const CARD_W = 150;
const LEVEL_W = 190; // separación horizontal entre niveles
const FALLBACK_COLOR = "#78716c";

const I18N = {
  title:   { es: "Árbol de la vida", en: "Tree of life", fr: "Arbre du vivant", it: "Albero della vita" },
  hint:    { es: "Pulsa un grupo para viajar a él. En el árbol, pulsa un clado para ver sus fichas.", en: "Pick a group to fly to it. In the tree, click a clade to show its records.", fr: "Choisissez un groupe pour y aller. Dans l'arbre, cliquez un clade pour voir ses fiches.", it: "Scegli un gruppo per raggiungerlo. Nell'albero, clicca un clade per vederne le schede." },
  search:  { es: "Buscar grupo", en: "Search group", fr: "Chercher un groupe", it: "Cerca gruppo" },
  hidePanel: { es: "Ocultar panel", en: "Hide panel", fr: "Masquer le panneau", it: "Nascondi pannello" },
  showPanel: { es: "Mostrar panel", en: "Show panel", fr: "Afficher le panneau", it: "Mostra pannello" },
  showRecords: { es: "Ver todas las fichas", en: "Show all records", fr: "Voir toutes les fiches", it: "Vedi tutte le schede" },
  goQuestion: { es: "¿Ir a la ficha?", en: "Open the record?", fr: "Ouvrir la fiche ?", it: "Aprire la scheda?" },
  yes: { es: "Sí", en: "Yes", fr: "Oui", it: "Sì" },
  no: { es: "No", en: "No", fr: "Non", it: "No" },
  hideRecords: { es: "Ocultar fichas", en: "Hide records", fr: "Masquer les fiches", it: "Nascondi schede" },
  fitAll:  { es: "Ver todo", en: "Show all", fr: "Tout voir", it: "Vedi tutto" },
};

// Color del gran grupo más cercano por encima del clado.
function cladeColor(id) {
  const path = cladePath(id);
  for (let i = path.length - 1; i >= 0; i -= 1) {
    const c = getClade(path[i]);
    if (c.group) return c.color;
  }
  return FALLBACK_COLOR;
}

// Coloca los nodos: hojas en columnas consecutivas, cada padre centrado sobre sus hijos.
// Para compactar, un clado con un único subclado y sin fichas propias no se dibuja: su hijo ocupa su sitio
// (`alias` apunta del clado omitido al nodo que lo representa).
function layoutTree(usedIds, openIds) {
  const nodes = [];
  const edges = [];
  const alias = new Map();
  let cursor = 0; // borde superior de la siguiente hoja
  const subcladesOf = (id) => CLADES.filter((c) => c.parent === id && usedIds.has(c.id)).map((c) => c.id);
  const place = (startId, depth) => {
    // Los niveles intermedios con un solo hijo y sin fichas propias se funden en un único nodo.
    const chain = [startId];
    let id = startId;
    while (id !== "Vida" && subcladesOf(id).length === 1 && !allAnimals.some((a) => a.clado === id)) {
      id = subcladesOf(id)[0];
      chain.push(id);
    }
    chain.forEach((c) => alias.set(c, id));
    const subclades = subcladesOf(id);
    const animals = openIds.has(id) ? allAnimals.filter((a) => a.clado === id) : [];
    const node = { kind: "clade", id, chain, depth, x: depth * LEVEL_W, color: cladeColor(id) };
    nodes.push(node);
    const children = [
      ...subclades.map((cid) => place(cid, depth + 1)),
      ...animals.map((a) => {
        const leaf = { kind: "animal", id: `a-${a.id}`, animal: a, depth: depth + 1, x: (depth + 1) * LEVEL_W, y: cursor + CARD_H / 2, color: node.color };
        cursor += CARD_H;
        nodes.push(leaf);
        return leaf;
      }),
    ];
    if (children.length) node.y = (children[0].y + children[children.length - 1].y) / 2;
    else { node.y = cursor + ROW_H / 2; cursor += ROW_H; }
    children.forEach((child) => edges.push({ from: node, to: child }));
    node.children = children;
    return node;
  };
  const root = place("Vida", 0);
  return { nodes, edges, root, alias };
}

function subtreeBox(node) {
  const box = { x0: node.x, x1: node.x, y0: node.y, y1: node.y };
  const walk = (n) => {
    box.x0 = Math.min(box.x0, n.x); box.x1 = Math.max(box.x1, n.x);
    box.y0 = Math.min(box.y0, n.y); box.y1 = Math.max(box.y1, n.y);
    (n.children || []).forEach(walk);
  };
  walk(node);
  return { x0: box.x0 - 30, x1: box.x1 + LEVEL_W, y0: box.y0 - ROW_H, y1: box.y1 + ROW_H };
}

const TreePage = () => {
  const navigate = useNavigate();
  const { theme, language } = useUser();
  const isLight = theme === "light";
  const s = (key) => I18N[key][language] ?? I18N[key].es;

  const svgRef = useRef(null);
  const animRef = useRef(0);
  const [headerHeight] = useState(() => document.querySelector("header").offsetHeight);
  const [view, setView] = useState({ s: 1, tx: 0, ty: 0 });
  // Desde una ficha se llega con ?foco=<clado>&ficha=<nombre>: el árbol abre ese clado y resalta la ficha.
  const [params] = useSearchParams();
  const focusParam = params.get("foco");
  const fichaParam = params.get("ficha");
  const [openIds, setOpenIds] = useState(() => new Set(focusParam ? [focusParam] : []));
  const [selected, setSelected] = useState(focusParam);
  const [focusId, setFocusId] = useState(focusParam);
  const [highlight] = useState(() => allAnimals.find((a) => a.nombre.toLowerCase() === fichaParam) || null);
  const [query, setQuery] = useState("");
  const [panelOpen, setPanelOpen] = useState(true);
  const [pendingAnimal, setPendingAnimal] = useState(null); // ficha pulsada, a la espera de confirmación
  const [listOpen, setListOpen] = useState(() => new Set(["Vida", "Animalia", ...(focusParam ? cladePath(focusParam) : [])]));
  const dragRef = useRef(null);
  const viewRef = useRef(view);
  useEffect(() => { viewRef.current = view; }, [view]);

  const groups = useMemo(() => usedClades(allAnimals), []);
  const usedIds = useMemo(() => new Set(groups.map((c) => c.id)), [groups]);
  const counts = useMemo(() => {
    const map = new Map();
    allAnimals.forEach((a) => animalPath(a).forEach((id) => map.set(id, (map.get(id) || 0) + 1)));
    return map;
  }, []);
  const tree = useMemo(() => layoutTree(usedIds, openIds), [usedIds, openIds]);

  // Encuadra el clado enfocado cada vez que cambia el foco o el árbol (al abrir un clado).
  useEffect(() => {
    const rect = svgRef.current.getBoundingClientRect();
    let goal;
    if (focusId === null) {
      // Al entrar: zoom de lectura sobre el inicio del árbol (Vida a la izquierda, centrada en vertical).
      goal = { s: 1, tx: 60 - tree.root.x, ty: rect.height / 2 - tree.root.y };
    } else {
      const shownId = tree.alias.get(focusId) ?? focusId;
      const node = tree.nodes.find((n) => n.id === shownId);
      const box = subtreeBox(node);
      const ns = Math.min(1.6, rect.width / (box.x1 - box.x0), rect.height / (box.y1 - box.y0));
      goal = { s: ns, tx: rect.width / 2 - ns * (box.x0 + box.x1) / 2, ty: rect.height / 2 - ns * (box.y0 + box.y1) / 2 };
    }
    const from = viewRef.current;
    const t0 = performance.now();
    cancelAnimationFrame(animRef.current);
    const step = (t) => {
      const k0 = Math.min(1, (t - t0) / 650);
      const k = k0 < 0.5 ? 2 * k0 * k0 : 1 - (-2 * k0 + 2) ** 2 / 2;
      setView({ s: from.s + (goal.s - from.s) * k, tx: from.tx + (goal.tx - from.tx) * k, ty: from.ty + (goal.ty - from.ty) * k });
      if (k0 < 1) animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
  }, [focusId, tree]);

  // Zoom con la rueda, centrado en el puntero.
  useEffect(() => {
    const svg = svgRef.current;
    const onWheel = (e) => {
      e.preventDefault();
      cancelAnimationFrame(animRef.current);
      const rect = svg.getBoundingClientRect();
      const cx = e.clientX - rect.left; const cy = e.clientY - rect.top;
      const f = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      setView((v) => {
        const ns = Math.max(0.05, Math.min(4, v.s * f));
        return { s: ns, tx: cx - (cx - v.tx) * ns / v.s, ty: cy - (cy - v.ty) * ns / v.s };
      });
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, []);

  const zoomBy = (f) => {
    cancelAnimationFrame(animRef.current);
    const rect = svgRef.current.getBoundingClientRect();
    const cx = rect.width / 2; const cy = rect.height / 2;
    setView((v) => {
      const ns = Math.max(0.05, Math.min(4, v.s * f));
      return { s: ns, tx: cx - (cx - v.tx) * ns / v.s, ty: cy - (cy - v.ty) * ns / v.s };
    });
  };

  const onPointerDown = (e) => {
    if (e.target.closest("[data-node]")) return;
    cancelAnimationFrame(animRef.current);
    dragRef.current = { x: e.clientX - view.tx, y: e.clientY - view.ty };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    const { x, y } = dragRef.current;
    setView((v) => ({ ...v, tx: e.clientX - x, ty: e.clientY - y }));
  };
  const onPointerUp = () => { dragRef.current = null; };

  const goTo = (id) => { setSelected(id); setFocusId(id); };
  const toggleClade = (id) => {
    setListOpen((prev) => new Set([...prev, ...cladePath(id)]));
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
    goTo(id);
  };
  // Desde la lista: muestra la ficha en el árbol y pregunta allí, debajo de su tarjeta.
  const askFromList = (animal) => {
    setOpenIds((prev) => new Set([...prev, animal.clado]));
    setSelected(animal.clado);
    setFocusId(`a-${animal.id}`);
    setPendingAnimal(animal);
  };
  const toggleList = (id) => setListOpen((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const showAll = () => { setSelected(null); setFocusId("Vida"); };
  // Abre (o cierra) todos los clados con fichas propias, para ver todos los animales a la vez.
  const allOpen = openIds.size > 0;
  const toggleAllRecords = () => {
    setOpenIds(allOpen ? new Set() : new Set(allAnimals.map((a) => a.clado)));
    showAll();
  };

  const q = query.trim().toLowerCase();
  const visibleGroups = q
    ? groups.filter((c) => cladeLabel(c.id, language).toLowerCase().includes(q))
    : groups.filter((c) => cladePath(c.id).slice(0, -1).every((id) => listOpen.has(id)));
  const directAnimals = (id) => allAnimals.filter((a) => a.clado === id);
  const hasChildren = (id) => groups.some((c) => c.parent === id) || directAnimals(id).length > 0;

  const textColor = isLight ? "#44403c" : "#e7dcc8";
  const mutedColor = isLight ? "#a8a29e" : "#6b5d4b";

  return (
    <div className={"flex overflow-hidden " + (isLight ? "bg-[#f0ebe3]" : "bg-[#0f0e0c]")}
      style={{ height: `calc(100vh - ${headerHeight}px)` }}>

      {/* Panel de grupos */}
      {panelOpen && (
      <aside className={"w-[300px] shrink-0 flex flex-col border-r " + (isLight ? "border-stone-200" : "border-[#2a2520]")}>
        <div className="px-6 pt-7 pb-4">
          <div className="flex items-start justify-between">
            <div className="w-9 h-[3px] bg-amber-600 mb-4" />
            <button onClick={() => setPanelOpen(false)} aria-label={s("hidePanel")} title={s("hidePanel")}
              className={"-mt-2 -mr-2 p-1.5 rounded-md " + (isLight ? "text-stone-400 hover:bg-stone-200/60" : "text-[#6b5d4b] hover:bg-white/5 hover:text-amber-500")}>
              <PanelLeftClose size={18} />
            </button>
          </div>
          <h1 className={"text-xl font-black uppercase italic tracking-tight " + (isLight ? "text-stone-900" : "text-[#fef3c7]")}>{s("title")}</h1>
          <p className={"text-[11px] leading-relaxed mt-1 " + (isLight ? "text-stone-500" : "text-[#6b5d4b]")}>{s("hint")}</p>
          <div className={"mt-4 flex items-center gap-2 rounded-lg border px-3 py-2 " + (isLight ? "border-stone-200 bg-white/60" : "border-[#2a2520] bg-[#0c0b0a]")}>
            <Search size={14} className="text-amber-600 shrink-0" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={s("search")}
              className={"w-full bg-transparent outline-none text-xs " + (isLight ? "text-stone-700" : "text-[#e7dcc8]")} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto hide-scrollbar px-3 pb-6">
          {visibleGroups.map((c) => {
            const indent = q ? 4 : 4 + c.depth * 10;
            const expanded = !q && listOpen.has(c.id);
            return (
              <React.Fragment key={c.id}>
                <div style={{ paddingLeft: indent }}
                  className={"flex items-center rounded-md text-xs transition-colors "
                    + (selected === c.id ? "bg-amber-600/15 text-amber-500" : isLight ? "text-stone-600 hover:bg-stone-200/60" : "text-[#c8b89a] hover:bg-white/5")}>
                  {!q && hasChildren(c.id) ? (
                    <button onClick={() => toggleList(c.id)} className="p-1 shrink-0 text-amber-600">
                      <ChevronRight size={12} className={"transition-transform " + (expanded ? "rotate-90" : "")} />
                    </button>
                  ) : <span className="w-5 shrink-0" />}
                  <button onClick={() => goTo(c.id)} className="flex-1 min-w-0 flex items-center gap-2 pr-3 py-1.5 text-left">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: cladeColor(c.id) }} />
                    <span className={"truncate " + (c.group ? "font-black uppercase tracking-wide text-[11px]" : "")}>{cladeLabel(c.id, language)}</span>
                    <span className={"ml-auto text-[10px] " + (isLight ? "text-stone-400" : "text-[#4a3f32]")}>{counts.get(c.id)}</span>
                  </button>
                </div>
                {expanded && directAnimals(c.id).map((a) => (
                  <button key={a.id} onClick={() => askFromList(a)}
                    style={{ paddingLeft: indent + 30 }}
                    className={"block w-full text-left pr-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide truncate "
                      + (isLight ? "text-stone-500 hover:bg-stone-200/60" : "text-[#8a7a62] hover:bg-white/5 hover:text-amber-500")}>
                    {a.nombre}
                  </button>
                ))}
              </React.Fragment>
            );
          })}
        </div>
      </aside>
      )}

      {/* Árbol */}
      <div className="relative flex-1">
        <svg ref={svgRef} className="w-full h-full touch-none cursor-grab active:cursor-grabbing select-none"
          onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerLeave={onPointerUp}>
          <g transform={`translate(${view.tx},${view.ty}) scale(${view.s})`}>
            {tree.edges.map(({ from, to }) => (
              <path key={to.id} fill="none" stroke={to.color} strokeOpacity={0.55} strokeWidth={2}
                d={`M${from.x + 10} ${from.y}H${from.x + LEVEL_W / 2}V${to.y}H${to.x - 10}`} />
            ))}
            {tree.nodes.map((n) => n.kind === "clade" ? (
              <g key={n.id} data-node className="cursor-pointer" onClick={() => toggleClade(n.id)}>
                <circle cx={n.x} cy={n.y} r={openIds.has(n.id) ? 9 : 7} fill={n.color}
                  stroke={(tree.alias.get(selected) ?? selected) === n.id ? "#f59e0b" : "none"} strokeWidth={3} />
                <text x={n.x + 14} y={n.y - 4} fontSize={13} fontWeight={getClade(n.id).group ? 800 : 500} fill={textColor}>
                  {cladeLabel(n.id, language)}
                </text>
                <text x={n.x + 14} y={n.y + 11} fontSize={10} fill={mutedColor}>{counts.get(n.id)}</text>
              </g>
            ) : (
              <g key={n.id} data-node className="cursor-pointer" onClick={() => setPendingAnimal(n.animal)}>
<rect x={n.x - 8} y={n.y - CARD_H / 2 + 4} width={CARD_W} height={CARD_H - 8} rx={8} fill={isLight ? "#ffffff" : "#1a1614"} stroke={n.color} strokeOpacity={highlight?.id === n.animal.id ? 1 : 0.7} strokeWidth={highlight?.id === n.animal.id ? 4 : 1} />
                <text x={n.x - 8 + CARD_W / 2} y={n.y - CARD_H / 2 + 20} textAnchor="middle" fontSize={11} fontWeight={700} fill={n.color}>{n.animal.nombre}</text>
                <svg x={n.x - 2} y={n.y - CARD_H / 2 + 27} width={CARD_W - 12} height={CARD_H - 37}>
                  <rect width="100%" height="100%" rx={5} fill={n.animal.imagenFuente ? "#f3efe8" : isLight ? "#e7e5e4" : "#0c0b0a"} />
                  <image href={n.animal.imagen} width="100%" height="100%"
                    preserveAspectRatio={n.animal.imagenFuente ? "xMidYMid meet" : "xMidYMid slice"} />
                </svg>
              </g>
            ))}
            {pendingAnimal && (() => {
              const leaf = tree.nodes.find((n) => n.id === `a-${pendingAnimal.id}`);
              if (!leaf) return null;
              return (
                <foreignObject data-node x={leaf.x - 8} y={leaf.y + CARD_H / 2 - 2} width={CARD_W} height={44}>
                  <div style={{ borderColor: leaf.color }} className={"h-full rounded-lg border-2 flex items-center justify-between gap-1 px-2 " + (isLight ? "bg-white" : "bg-[#1a1614]")}>
                    <span className={"text-[10px] font-bold " + (isLight ? "text-stone-700" : "text-[#e7dcc8]")}>{s("goQuestion")}</span>
                    <span className="flex gap-1">
                      <button onClick={() => navigate(`/animal/${encodeURIComponent(pendingAnimal.nombre.toLowerCase())}`)}
                        style={{ background: leaf.color }} className="px-2 py-1 rounded text-[#1a1614] text-[10px] font-bold">{s("yes")}</button>
                      <button onClick={() => setPendingAnimal(null)}
                        style={{ borderColor: leaf.color, color: leaf.color }} className="px-2 py-1 rounded border text-[10px] font-bold">{s("no")}</button>
                    </span>
                  </div>
                </foreignObject>
              );
            })()}
          </g>
        </svg>

        {!panelOpen && (
          <button onClick={() => setPanelOpen(true)} aria-label={s("showPanel")} title={s("showPanel")}
            className={"absolute left-4 top-4 w-10 h-10 flex items-center justify-center rounded-lg border-2 " + (isLight ? "bg-white border-stone-200 text-stone-600" : "bg-black/60 border-white/10 text-amber-500")}>
            <PanelLeftOpen size={16} />
          </button>
        )}
        <div className="absolute right-4 bottom-4 flex gap-2">
          <button onClick={() => zoomBy(1.25)} className={"w-10 h-10 flex items-center justify-center rounded-lg border-2 " + (isLight ? "bg-white border-stone-200 text-stone-600" : "bg-black/60 border-white/10 text-amber-500")}><Plus size={16} /></button>
          <button onClick={() => zoomBy(0.8)} className={"w-10 h-10 flex items-center justify-center rounded-lg border-2 " + (isLight ? "bg-white border-stone-200 text-stone-600" : "bg-black/60 border-white/10 text-amber-500")}><Minus size={16} /></button>
          <button onClick={showAll}
            className={"h-10 px-4 flex items-center gap-2 rounded-lg border-2 font-mono text-[10px] uppercase tracking-widest font-bold " + (isLight ? "bg-white border-stone-200 text-stone-600" : "bg-black/60 border-white/10 text-amber-500")}>
            <Maximize2 size={14} />{s("fitAll")}
          </button>
          <button onClick={toggleAllRecords}
            className={"h-10 px-4 flex items-center gap-2 rounded-lg border-2 font-mono text-[10px] uppercase tracking-widest font-bold " + (allOpen ? "bg-amber-600 border-amber-600 text-white" : isLight ? "bg-white border-stone-200 text-stone-600" : "bg-black/60 border-white/10 text-amber-500")}>
            <Bone size={14} />{s(allOpen ? "hideRecords" : "showRecords")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TreePage;
