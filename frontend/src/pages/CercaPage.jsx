// src/pages/CercaPage.jsx
// Fósiles cerca de ti (/cerca): se escribe un pueblo o una ciudad, se elige entre los resultados y un mapa con
// arrastre y zoom libres muestra los yacimientos de las fichas del archivo, con los más cercanos en una lista.
// Un botón añade los hallazgos fósiles de la Paleobiology Database a menos de RADIUS_KM, y al pulsar uno se ven
// los fósiles que se encontraron allí. No se pide la ubicación del navegador: el lugar lo escribe la persona.
// Servicios externos: Nominatim (OpenStreetMap) busca el lugar al pulsar «Buscar», nunca mientras se escribe,
// como pide su política de uso; la Paleobiology Database recibe solo el recuadro alrededor del lugar elegido.
import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ExternalLink, Loader, MapPin, Search } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { getAnimalCoords } from "../data/paleomapCoords";
import { distanceKm } from "../data/relatedAnimals";
import { ERAS } from "../data/timelineData";
import { sizedImage } from "../data/imageFit";
import LeafletMap from "../components/LeafletMap";

const SHOWN_SITES = 8;
const RADIUS_KM = 50;
const ERA_COLORS = { Precámbrico: "#9b7bd6", Paleozoico: "#6aafc5", Mesozoico: "#6abf6a", Cenozoico: "#cf9a5a" };
const ERA_OF = Object.fromEntries(ERAS.flatMap((e) => e.periodos.map((p) => [p.nombre, e.nombre])));
const PBDB_COLOR = "#2dd4bf";
// Género de cada ficha (primera palabra de su nombre), para enlazar los fósiles de la Paleobiology Database.
const RECORD_BY_GENUS = new Map(allAnimals.map((a) => [a.nombre.split(" ")[0].toLowerCase(), a]));

// Yacimientos de las fichas (mismas coordenadas, juntos), con su color de era.
const ARCHIVE_SITES = (() => {
  const sites = new Map();
  allAnimals.forEach((animal) => {
    const c = getAnimalCoords(animal);
    if (!c) return;
    const key = `a:${c.lon},${c.lat}`;
    if (!sites.has(key)) sites.set(key, { key, site: c.site, lat: c.lat, lon: c.lon, animals: [] });
    sites.get(key).animals.push(animal);
  });
  return [...sites.values()].map((s) => ({ ...s, color: ERA_COLORS[ERA_OF[s.animals[0].era]] ?? "#cf9a5a" }));
})();

async function geocode(query, language) {
  const url = `https://nominatim.openstreetmap.org/search?${new URLSearchParams({ q: query, format: "jsonv2", limit: "6", "accept-language": language, featureType: "settlement" })}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.status);
  return (await res.json()).map((r) => ({ lat: Number(r.lat), lon: Number(r.lon), label: r.display_name }));
}

// Colecciones fósiles de la Paleobiology Database en un recuadro de RADIUS_KM alrededor del lugar.
async function fossilSites(place) {
  const dLat = RADIUS_KM / 111;
  const dLon = RADIUS_KM / (111 * Math.max(Math.cos((place.lat * Math.PI) / 180), 0.1));
  const params = new URLSearchParams({
    latmin: (place.lat - dLat).toFixed(3), latmax: (place.lat + dLat).toFixed(3),
    lngmin: (place.lon - dLon).toFixed(3), lngmax: (place.lon + dLon).toFixed(3),
    show: "loc,time", limit: "500",
  });
  const res = await fetch(`https://paleobiodb.org/data1.2/colls/list.json?${params}`);
  if (!res.ok) throw new Error(res.status);
  const { records = [] } = await res.json();
  return records
    .map((r) => ({ key: `p:${r.oid}`, id: r.oid.replace("col:", ""), name: r.nam, lat: Number(r.lat), lon: Number(r.lng), count: r.noc, interval: r.oei, from: r.eag, to: r.lag, km: distanceKm(place, { lat: Number(r.lat), lon: Number(r.lng) }) }))
    .filter((r) => r.km <= RADIUS_KM)
    .sort((a, b) => a.km - b.km);
}

async function fossilsIn(collectionId) {
  const res = await fetch(`https://paleobiodb.org/data1.2/occs/list.json?${new URLSearchParams({ coll_id: collectionId, show: "class", limit: "200" })}`);
  if (!res.ok) throw new Error(res.status);
  const { records = [] } = await res.json();
  return records.map((r) => ({ name: r.idn ?? r.tna, group: r.cll ?? r.phl }));
}

export default function CercaPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const nt = tSection("nearby");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const [params, setParams] = useSearchParams();
  const initial = params.get("lat") && params.get("lon")
    ? { lat: Number(params.get("lat")), lon: Number(params.get("lon")), label: params.get("lugar") || "" } : null;

  const [query, setQuery] = useState(initial?.label?.split(",")[0] ?? "");
  const [results, setResults] = useState({ status: "idle", list: [] });
  const [place, setPlace] = useState(initial);
  const [fossils, setFossils] = useState({ status: "idle", list: [] });
  const [selected, setSelected] = useState(null);
  const [taxa, setTaxa] = useState({ status: "idle", list: [] });

  const choose = (p) => {
    setPlace(p);
    setResults({ status: "idle", list: [] });
    setFossils({ status: "idle", list: [] });
    setSelected(null);
    setParams({ lugar: p.label, lat: p.lat.toFixed(4), lon: p.lon.toFixed(4) }, { replace: true });
  };

  const search = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setResults({ status: "loading", list: [] });
    try {
      const list = await geocode(query.trim(), language);
      if (list.length === 1) choose(list[0]);
      else setResults({ status: list.length ? "choose" : "none", list });
    } catch {
      setResults({ status: "error", list: [] });
    }
  };

  const loadFossils = async () => {
    setFossils({ status: "loading", list: [] });
    try {
      const list = await fossilSites(place);
      setFossils({ status: list.length ? "done" : "none", list });
    } catch {
      setFossils({ status: "error", list: [] });
    }
  };

  const selectedFossil = fossils.list.find((f) => f.key === selected);
  // Al pulsar un hallazgo de la Paleobiology Database se piden los fósiles de esa colección.
  const select = (key) => {
    setSelected(key);
    const fossil = fossils.list.find((f) => f.key === key);
    if (!fossil) return;
    setTaxa({ status: "loading", list: [], key });
    fossilsIn(fossil.id)
      .then((list) => setTaxa((prev) => (prev.key === key ? { status: "done", list, key } : prev)))
      .catch(() => setTaxa((prev) => (prev.key === key ? { status: "error", list: [], key } : prev)));
  };

  const nearest = useMemo(() => (place
    ? ARCHIVE_SITES.map((s) => ({ ...s, km: distanceKm(place, s) })).sort((a, b) => a.km - b.km).slice(0, SHOWN_SITES)
    : []), [place]);
  const markers = useMemo(() => [
    ...ARCHIVE_SITES.map((s) => ({ id: s.key, lat: s.lat, lon: s.lon, color: s.color, radius: 7, label: s.site })),
    ...fossils.list.map((f) => ({ id: f.key, lat: f.lat, lon: f.lon, color: PBDB_COLOR, radius: 4, label: f.name })),
  ], [fossils.list]);
  const view = useMemo(() => (place ? { lat: place.lat, lon: place.lon, zoom: 8 } : null), [place]);
  const selectedSite = ARCHIVE_SITES.find((s) => s.key === selected);

  const km = (value) => new Intl.NumberFormat(language, { maximumFractionDigits: 0 }).format(value < 10 ? value : Math.round(value / 10) * 10);
  const dist = (value) => (value < 1 ? nt.near : nt.distance.replace("{km}", km(value)));
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const card = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";
  const field = isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]";
  const recordChip = (a) => (
    <Link key={a.id} to={`/animal/${encodeURIComponent(a.nombre.toLowerCase())}`}
      className={`flex items-center gap-2 pr-3 rounded-lg border overflow-hidden text-[12px] uppercase hover:opacity-80 ${isLight ? "border-stone-200" : "border-white/10"}`}>
      <img src={sizedImage(a.imagen, "thumb")} alt="" loading="lazy" decoding="async" className="w-9 h-9 object-cover" />
      {a.nombre}<span className={`normal-case ${muted}`}>· {periodNames[a.era]}</span>
    </Link>
  );

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-5">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><MapPin size={13} /> {nt.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{nt.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{nt.intro}</p>
        </header>

        {/* Buscar el lugar */}
        <form onSubmit={search} className="flex flex-col gap-2">
          <div className="flex gap-2">
            <label className={`flex-1 flex items-center gap-2 rounded-xl border px-3 py-2.5 ${field}`}>
              <MapPin size={16} className="text-amber-600 shrink-0" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={nt.placeholder} aria-label={nt.placeLabel}
                className="w-full bg-transparent outline-none text-sm" />
            </label>
            <button type="submit" disabled={results.status === "loading"}
              className="flex items-center gap-2 px-4 rounded-xl border border-amber-500 text-amber-500 text-[12px] uppercase tracking-widest hover:bg-amber-500/10 disabled:opacity-60">
              {results.status === "loading" ? <Loader size={15} className="animate-spin" /> : <Search size={15} />}
              <span className="hidden sm:inline">{nt.search}</span>
            </button>
          </div>
          <p className={`text-[11px] ${muted}`}>{nt.privacy}</p>
        </form>

        <div aria-live="polite">
          {results.status === "none" && <p className="text-sm text-red-400">{nt.noResults}</p>}
          {results.status === "error" && <p className="text-sm text-red-400">{nt.geocodeError}</p>}
          {results.status === "choose" && (
            <div className={`rounded-xl border p-2 ${card}`}>
              <p className={`px-2 py-1 text-[11px] uppercase tracking-widest ${muted}`}>{nt.choose}</p>
              <ul>
                {results.list.map((r) => (
                  <li key={`${r.lat},${r.lon}`}>
                    <button type="button" onClick={() => choose(r)}
                      className={`w-full text-left px-2 py-2 rounded-lg text-[13px] ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}>{r.label}</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Mapa */}
        <LeafletMap markers={markers} selectedId={selected} onSelect={select} view={view} place={place} radiusKm={place ? RADIUS_KM : null}
          isLight={isLight} className="h-[380px] sm:h-[460px]" label={nt.mapLabel} />

        {/* Detalle de un punto pulsado */}
        {selectedSite && (
          <section className={`rounded-2xl border p-4 ${card}`}>
            <p className="text-sm font-bold uppercase tracking-wide mb-3">{selectedSite.site}
              {place && <span className="ml-2 text-amber-500">{dist(distanceKm(place, selectedSite))}</span>}</p>
            <div className="flex flex-wrap gap-2">{selectedSite.animals.map(recordChip)}</div>
          </section>
        )}
        {selectedFossil && (
          <section className={`rounded-2xl border p-4 ${card}`}>
            <p className="text-sm font-bold">{selectedFossil.name}</p>
            <p className={`text-[12px] mt-1 ${muted}`}>
              {selectedFossil.interval} · {nt.age.replace("{from}", selectedFossil.from).replace("{to}", selectedFossil.to)} · {dist(selectedFossil.km)}
            </p>
            {taxa.status === "loading" && <p className={`text-[12px] mt-2 ${muted}`}><Loader size={12} className="inline animate-spin" /> {nt.fossilsLoading}</p>}
            {taxa.status === "error" && <p className="text-[12px] mt-2 text-red-400">{nt.fossilsError}</p>}
            {taxa.status === "done" && (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {taxa.list.map((tx, i) => {
                  // Si el género tiene ficha en el archivo, el fósil enlaza a ella.
                  const record = RECORD_BY_GENUS.get(tx.name?.split(" ")[0].toLowerCase());
                  const inner = <><i>{tx.name}</i>{tx.group && <span className={muted}> · {tx.group}</span>}</>;
                  return (
                    <li key={`${tx.name}-${i}`} className={`px-2 py-0.5 rounded-md border text-[11px] ${record ? "border-amber-500/60" : isLight ? "border-stone-200" : "border-white/10"}`}>
                      {record ? <Link to={`/animal/${encodeURIComponent(record.nombre.toLowerCase())}`} className="hover:underline">{inner} <span className="text-amber-500">→</span></Link> : inner}
                    </li>
                  );
                })}
              </ul>
            )}
            <a href={`https://paleobiodb.org/classic/displayCollResults?collection_no=${selectedFossil.id}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-3 text-[12px] text-amber-500 hover:underline">{nt.fossilsMore} <ExternalLink size={12} /></a>
          </section>
        )}

        {place && (
          <>
            {/* Fichas del archivo más cercanas */}
            <section className="flex flex-col gap-3">
              <h2 className="text-[12px] uppercase tracking-widest text-amber-500">{nt.nearestTitle.replace("{place}", place.label.split(",")[0])}</h2>
              <ol className="flex flex-col gap-3">
                {nearest.map((site, i) => (
                  <li key={site.key} className={`rounded-2xl border p-4 ${card}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <button type="button" onClick={() => select(site.key)} className="text-sm font-bold uppercase tracking-wide text-left hover:underline">
                        <span className={`mr-2 ${muted}`}>{i + 1}</span>{site.site}
                      </button>
                      <span className="text-amber-500 text-sm font-bold">{dist(site.km)}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">{site.animals.map(recordChip)}</div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Hallazgos de la Paleobiology Database */}
            <section className="flex flex-col gap-3">
              {fossils.status === "idle" && (
                <button type="button" onClick={loadFossils}
                  className="self-start flex items-center gap-2 px-4 py-2.5 rounded-xl border text-[12px] uppercase tracking-widest hover:opacity-80"
                  style={{ borderColor: PBDB_COLOR, color: PBDB_COLOR }}>
                  <Search size={15} /> {nt.fossilsButton.replace("{km}", RADIUS_KM)}
                </button>
              )}
              {fossils.status === "loading" && <p className={`text-sm ${muted}`}><Loader size={14} className="inline animate-spin" /> {nt.fossilsLoading}</p>}
              {fossils.status === "error" && <p className="text-sm text-red-400">{nt.fossilsError}</p>}
              {fossils.status === "none" && <p className={`text-sm ${muted}`}>{nt.fossilsNone.replace("{km}", RADIUS_KM)}</p>}
              {fossils.status === "done" && (
                <>
                  <h2 className="text-[12px] uppercase tracking-widest" style={{ color: PBDB_COLOR }}>
                    {nt.fossilsTitle.replace("{n}", fossils.list.length).replace("{km}", RADIUS_KM)}
                  </h2>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {fossils.list.slice(0, 40).map((f) => (
                      <li key={f.key}>
                        <button type="button" onClick={() => select(f.key)}
                          className={`w-full text-left rounded-xl border px-3 py-2 ${card} ${selected === f.key ? "ring-1 ring-teal-400" : ""}`}>
                          <span className="block text-[13px] font-bold truncate">{f.name}</span>
                          <span className={`block text-[11px] ${muted}`}>{f.interval} · {nt.fossilsCount.replace("{n}", f.count)} · {dist(f.km)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  {fossils.list.length > 40 && <p className={`text-[11px] ${muted}`}>{nt.fossilsMoreOnMap.replace("{n}", fossils.list.length - 40)}</p>}
                  <p className={`text-[11px] ${muted}`}>{nt.pbdbCredit}</p>
                </>
              )}
            </section>
          </>
        )}

        <p className={`text-[11px] leading-relaxed ${muted}`}>{nt.note}</p>
      </div>
    </div>
  );
}
