// src/pages/AdminPage.jsx
import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/useUser";
import axios from "axios";
import {
  BarChart2, Users, Trophy, Lightbulb,
  Search, Trash2, Plus, X, RefreshCw, LogOut,
  ChevronRight, ChevronDown, Award, LibraryBig, ExternalLink, ImageOff,
  ShieldCheck, ShieldAlert, GitPullRequest, Pencil, Smartphone
} from "lucide-react";
import { allAnimals } from "../data/allData";
import { DIET_CONFIG } from "../data/dietConfig";
import { ERAS } from "../data/timelineData";
import { ANIMAL_COORDS, REGIONS } from "../data/paleomapCoords";
import { validateCatalog } from "../data/catalogValidation";
import { animalPath, cladeLabel } from "../data/taxonomy";
import { ADMIN_URL, adminHeaders, adminToken, adminRole, saveAdminSession, clearAdminSession } from "../api/adminApi";
import RecordEditor from "../components/admin/RecordEditor";
import { nextAnimalId } from "../components/admin/editorial";
import RevisionsTab from "../components/admin/RevisionsTab";
import BetaTab from "../components/admin/BetaTab";

const ACHIEVEMENT_IDS = [
  "first_visit","first_fav","first_note","time_traveler","carnivore_fan",
  "herbivore_fan","contributor","beta_tester","explorer_bronze","explorer_silver","explorer_gold",
  "collector_bronze","collector_silver","collector_gold",
  "notes_bronze","notes_silver","notes_gold",
];

const TABS = [
  { id: "stats",        label: "Estadísticas", icon: BarChart2  },
  { id: "users",        label: "Usuarios",     icon: Users      },
  { id: "achievements", label: "Logros",       icon: Trophy     },
  { id: "suggestions",  label: "Sugerencias",  icon: Lightbulb  },
  { id: "animals",      label: "Animales",     icon: LibraryBig },
  { id: "revisions",    label: "Revisiones",   icon: GitPullRequest },
  { id: "beta",         label: "Beta",         icon: Smartphone },
];
// Un editor solo ve el catálogo y las revisiones; el resto de pestañas es de administración.
const EDITOR_TABS = new Set(["animals", "revisions"]);



// ── Stats ──────────────────────────────────────────────────────────────────
function StatsTab({ isLight }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const muted = isLight ? "text-stone-400" : "text-[#9a8a74]";

  useEffect(() => {
    axios.get(`${ADMIN_URL}/stats`, { headers: adminHeaders() })
      .then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className={`font-mono text-[11px] uppercase tracking-widest ${muted}`}>Cargando...</p>;
  if (!data)   return <p className="font-mono text-[11px] text-red-400">Error al cargar</p>;

  const cards = [
    { label: "Usuarios",    value: data.users,       color: "#f59e0b" },
    { label: "Favoritos",   value: data.favorites,   color: "#6abf6a" },
    { label: "Visitas",     value: data.history,     color: "#6aafc5" },
    { label: "Notas",       value: data.notes,       color: "#b87ad8" },
    { label: "Sugerencias", value: data.suggestions, color: "#f97316" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {cards.map(({ label, value, color }) => (
          <div key={label} className={`relative p-5 rounded-2xl border overflow-hidden
            ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
            <div className="absolute inset-x-0 top-0 h-[2px]" style={{ backgroundColor: color }} />
            <p className={`font-mono text-[12px] uppercase tracking-widest mt-1 mb-3 ${muted}`}>{label}</p>
            <p className="font-mono text-4xl font-black" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      {data.topAnimals?.length > 0 && (
        <div className={`rounded-2xl border overflow-hidden ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
          <div className={`px-6 py-4 border-b ${isLight ? "border-stone-100" : "border-[#1a1816]"}`}>
            <p className={`font-mono text-[13px] uppercase tracking-widest font-bold ${muted}`}>Top animales más visitados</p>
          </div>
          {data.topAnimals.map((a, i) => (
            <div key={a._id} className={`flex items-center gap-5 px-6 py-4 ${i < data.topAnimals.length - 1 ? isLight ? "border-b border-stone-100" : "border-b border-[#1a1816]" : ""}`}>
              <span className={`font-mono text-[13px] font-black w-6 text-center ${i === 0 ? "text-amber-500" : muted}`}>{i + 1}</span>
              <span className={`font-mono text-[13px] font-bold flex-1 uppercase ${isLight ? "text-stone-800" : "text-[#f5e6c8]"}`}>{a.nombre}</span>
              <span className={`font-mono text-[12px] px-3 py-1 rounded-lg ${isLight ? "bg-stone-100 text-stone-500" : "bg-white/5 text-[#9a8a74]"}`}>{a.count} visitas</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Users ──────────────────────────────────────────────────────────────────
const fetchUsers = (q) =>
  axios.get(`${ADMIN_URL}/users?q=${encodeURIComponent(q)}&limit=50`, { headers: adminHeaders() })
    .then(r => r.data.users);

function UsersTab({ isLight, onSelectUser }) {
  const [users, setUsers]     = useState([]);
  const [q, setQ]             = useState("");
  const [loading, setLoading] = useState(true);
  const muted = isLight ? "text-stone-400" : "text-[#9a8a74]";

  const search = async () => {
    setLoading(true);
    try {
      setUsers(await fetchUsers(q));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers("").then(setUsers).finally(() => setLoading(false));
  }, []);

  const deleteUser = async (e, id) => {
    e.stopPropagation();
    if (!confirm("¿Borrar este usuario? Esta acción no se puede deshacer.")) return;
    await axios.delete(`${ADMIN_URL}/users/${id}`, { headers: adminHeaders() });
    setUsers(u => u.filter(x => x._id !== id));
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Buscador */}
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
        <Search size={14} className={muted} />
        <input value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && search()}
          placeholder="Buscar por nombre o email..."
          className={`flex-1 bg-transparent font-mono text-[14px] outline-none ${isLight ? "text-stone-800 placeholder:text-stone-300" : "text-[#f5e6c8] placeholder:text-[#8f7f6a]"}`} />
        <button onClick={search} className={`font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg transition-all
          ${isLight ? "bg-stone-100 text-stone-500 hover:bg-stone-200" : "bg-white/5 text-[#9a8a74] hover:bg-white/10"}`}>
          {loading ? <RefreshCw size={12} className="animate-spin" /> : "Buscar"}
        </button>
      </div>

      {/* Tabla */}
      <div className={`rounded-2xl border overflow-hidden ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
        {/* Header tabla */}
        <div className={`grid grid-cols-[2fr_2fr_1fr_1fr_1fr_auto] gap-4 px-6 py-3 border-b text-[12px] font-mono uppercase tracking-widest
          ${isLight ? "border-stone-100 bg-stone-50 text-stone-400" : "border-[#1a1816] bg-[#0c0b0a] text-[#8f7f6a]"}`}>
          <span>Usuario</span>
          <span>ID</span>
          <span>Favs</span>
          <span>Miembro desde</span>
          <span>Logros</span>
          <span></span>
        </div>

        {users.map((u, i) => (
          <div key={u._id}
            onClick={() => onSelectUser(u)}
            className={`grid grid-cols-[2fr_2fr_1fr_1fr_1fr_auto] gap-4 items-center px-6 py-4 cursor-pointer transition-all
              ${i < users.length - 1 ? isLight ? "border-b border-stone-100" : "border-b border-[#1a1816]" : ""}
              ${isLight ? "hover:bg-amber-50" : "hover:bg-amber-600/5"}`}>

            {/* Usuario */}
            <div className="flex items-center gap-3 min-w-0">
              <img src={u.avatar || "https://i.ytimg.com/vi/7j8krOd0-KA/maxresdefault.jpg"} alt=""
                className={`w-8 h-8 rounded-full object-cover border shrink-0 ${isLight ? "border-stone-200" : "border-[#2a2520]"}`} />
              <div className="min-w-0">
                <p className={`font-mono text-[14px] font-black uppercase truncate ${isLight ? "text-stone-800" : "text-[#f5e6c8]"}`}>{u.username}</p>
                <p className={`font-mono text-[12px] truncate ${muted}`}>{u.email}</p>
              </div>
            </div>

            {/* ID */}
            <p className={`font-mono text-[12px] truncate ${muted}`}>{u._id}</p>

            {/* Favs */}
            <p className={`font-mono text-[14px] font-bold text-amber-500`}>{u.favorites?.length || 0}</p>

            {/* Fecha */}
            <p className={`font-mono text-[13px] ${muted}`}>
              {new Date(u.createdAt).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "2-digit" })}
            </p>

            {/* Logros */}
            <div className="flex items-center gap-1">
              <Award size={12} className="text-amber-500 shrink-0" />
              <p className={`font-mono text-[11px] font-bold ${isLight ? "text-stone-600" : "text-[#f5e6c8]"}`}>
                {u.achievements?.length || 0}
              </p>
            </div>

            {/* Acciones */}
            <div className="flex items-center gap-2">
              <button onClick={e => deleteUser(e, u._id)}
                className="p-1.5 rounded-lg text-red-400/40 hover:text-red-400 hover:bg-red-400/10 transition-all">
                <Trash2 size={13} />
              </button>
              <ChevronRight size={13} className={muted} />
            </div>
          </div>
        ))}

        {users.length === 0 && !loading && (
          <p className={`px-6 py-8 font-mono text-[11px] uppercase tracking-widest text-center ${muted}`}>Sin resultados</p>
        )}
      </div>
    </div>
  );
}

// ── User detail drawer ─────────────────────────────────────────────────────
function UserDrawer({ user, isLight, onClose }) {
  const muted  = isLight ? "text-stone-400"   : "text-[#9a8a74]";
  const border = isLight ? "border-stone-200" : "border-[#2a2520]";

  if (!user) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={onClose}>
      <div className={`w-full max-w-md h-full overflow-y-auto border-l shadow-2xl p-6 flex flex-col gap-5
        ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <p className={`font-mono text-[12px] uppercase tracking-widest ${muted}`}>Detalle de usuario</p>
          <button onClick={onClose} className={`p-1.5 rounded-lg transition-all ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}>
            <X size={14} className={muted} />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <img src={user.avatar || "https://i.ytimg.com/vi/7j8krOd0-KA/maxresdefault.jpg"} alt=""
            className={`w-16 h-16 rounded-full object-cover border-2 border-amber-600/30`} />
          <div>
            <p className={`font-mono text-lg font-black uppercase italic ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>{user.username}</p>
            <p className={`font-mono text-[13px] ${muted}`}>{user.email}</p>
          </div>
        </div>

        <div className={`rounded-xl border divide-y ${border} ${isLight ? "divide-stone-100" : "divide-[#1a1816]"}`}>
          {[
            { label: "ID MongoDB",     value: user._id },
            { label: "Favoritos",      value: user.favorites?.length || 0 },
            { label: "Visitadas",      value: user.history?.length || 0 },
            { label: "Notas",          value: user.notes?.length || 0 },
            { label: "Logros",         value: `${user.achievements?.length || 0} / 16` },
            { label: "Sugerencias",    value: user.suggestions || 0 },
            { label: "Miembro desde",  value: new Date(user.createdAt).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }) },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between px-4 py-3 gap-4">
              <span className={`font-mono text-[12px] uppercase tracking-widest ${muted}`}>{label}</span>
              <span className={`font-mono text-[13px] font-bold text-right break-all ${isLight ? "text-stone-700" : "text-[#f5e6c8]"}`}>{value}</span>
            </div>
          ))}
        </div>

        {user.bio && (
          <div className={`rounded-xl border p-4 ${border}`}>
            <p className={`font-mono text-[10px] uppercase tracking-widest mb-2 ${muted}`}>Biografía</p>
            <p className={`font-mono text-[12px] leading-relaxed ${isLight ? "text-stone-600" : "text-[#a89880]"}`}>{user.bio}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Achievements ───────────────────────────────────────────────────────────
function AchievementsTab({ isLight }) {
  const [userId, setUserId]     = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading]   = useState(false);
  const [msg, setMsg]           = useState("");
  const muted  = isLight ? "text-stone-400"   : "text-[#9a8a74]";

  const load = async () => {
    if (!userId.trim()) return;
    setLoading(true); setMsg("");
    try {
      const r = await axios.get(`${ADMIN_URL}/users/${userId}/achievements`, { headers: adminHeaders() });
      setUserData(r.data);
    } catch { setMsg("Usuario no encontrado"); }
    setLoading(false);
  };

  const add = async (id) => {
    try {
      const r = await axios.post(`${ADMIN_URL}/users/${userId}/achievements`, { achievementId: id }, { headers: adminHeaders() });
      setUserData(d => ({ ...d, achievements: r.data }));
    } catch (err) { setMsg(err.response?.data?.msg || "Error"); }
  };

  const remove = async (id) => {
    try {
      const r = await axios.delete(`${ADMIN_URL}/users/${userId}/achievements/${id}`, { headers: adminHeaders() });
      setUserData(d => ({ ...d, achievements: r.data }));
    } catch { setMsg("Error al quitar logro"); }
  };

  const unlockedIds = new Set((userData?.achievements || []).map(a => a.id));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3">
        <input value={userId} onChange={e => setUserId(e.target.value)} onKeyDown={e => e.key === "Enter" && load()}
          placeholder="ID de MongoDB del usuario..."
          className={`flex-1 px-4 py-3 rounded-xl border font-mono text-[14px] outline-none transition-all
            ${isLight ? "bg-white border-stone-200 text-stone-800 placeholder:text-stone-300" : "bg-[#0f0e0c] border-[#2a2520] text-[#f5e6c8] placeholder:text-[#8f7f6a]"}`} />
        <button onClick={load}
          className="px-5 py-3 rounded-xl bg-red-500 text-white font-mono text-[11px] uppercase tracking-widest hover:bg-red-400 transition-all">
          {loading ? <RefreshCw size={13} className="animate-spin" /> : "Buscar"}
        </button>
      </div>

      {msg && <p className="font-mono text-[11px] text-red-400">{msg}</p>}

      {userData && (
        <div className={`rounded-2xl border overflow-hidden ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
          <div className={`px-6 py-4 border-b flex items-center justify-between ${isLight ? "border-stone-100 bg-stone-50" : "border-[#1a1816] bg-[#0c0b0a]"}`}>
            <p className="font-mono text-[12px] font-black uppercase text-amber-500">{userData.username}</p>
            <p className={`font-mono text-[10px] ${muted}`}>{unlockedIds.size} / {ACHIEVEMENT_IDS.length} logros</p>
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-2">
            {ACHIEVEMENT_IDS.map(id => {
              const has = unlockedIds.has(id);
              return (
                <div key={id} className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all
                  ${has
                    ? isLight ? "border-amber-200 bg-amber-50" : "border-amber-600/30 bg-amber-600/10"
                    : isLight ? "border-stone-100 opacity-60" : "border-[#2a2520] opacity-50"}`}>
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img src={`/achievements/${id}.webp`} alt="" className="w-8 h-8 object-contain shrink-0"
                      onError={e => e.currentTarget.style.display = "none"} />
                    <span className={`font-mono text-[13px] uppercase tracking-wide truncate font-bold
                      ${has ? "text-amber-500" : muted}`}>{id}</span>
                  </div>
                  <button onClick={() => has ? remove(id) : add(id)}
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all
                      ${has
                        ? "bg-red-500/20 text-red-400 hover:bg-red-500/40"
                        : "bg-amber-600/20 text-amber-500 hover:bg-amber-600/40"}`}>
                    {has ? <X size={12} /> : <Plus size={12} />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Suggestions ────────────────────────────────────────────────────────────

// ── Dropdown de estado ─────────────────────────────────────────────────────
function EstadoDropdown({ estado, estados, onSelect, onDelete }) {
  const [open, setOpen] = useState(false);
  const est = estados.find(e => e.id === estado) || estados[0];

  const SOLID_BG = {
    abierto:     "#16a34a",
    en_progreso: "#d97706",
    descartado:  "#57534e",
    cerrado:     "#dc2626",
  };

  return (
    <div className="flex items-center gap-2 shrink-0">
      {estado === "cerrado" && (
        <button onClick={e => { e.stopPropagation(); onDelete(); }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] uppercase tracking-widest font-black
            bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all">
          <Trash2 size={11} /> Borrar
        </button>
      )}
      <div className="relative" onClick={e => e.stopPropagation()}>
        <button
          onClick={() => setOpen(o => !o)}
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg font-mono text-[11px] uppercase tracking-widest font-black text-white transition-all"
          style={{ backgroundColor: SOLID_BG[estado] || SOLID_BG.abierto }}>
          {est.label} <ChevronDown size={11} />
        </button>
        {open && (
          <div className="absolute right-0 top-full mt-1 z-50 rounded-xl overflow-hidden shadow-2xl border border-[#2a2520] min-w-[130px]"
            style={{ backgroundColor: "#0f0e0c" }}>
            {estados.map(e => (
              <button key={e.id}
                onClick={() => { onSelect(e.id); setOpen(false); }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest font-black text-left transition-all hover:bg-white/5">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: SOLID_BG[e.id] }} />
                <span className={e.color}>{e.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SuggestionsTab({ isLight }) {
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [selected, setSelected] = useState(null);
  const muted  = isLight ? "text-stone-400"   : "text-[#9a8a74]";

  const ESTADOS = [
    { id: "abierto",      label: "Abierto",      color: "text-green-400",  bg: "bg-green-400/10",  border: "border-green-400/30"  },
    { id: "en_progreso",  label: "En progreso",  color: "text-amber-400",  bg: "bg-amber-400/10",  border: "border-amber-400/30"  },
    { id: "descartado",   label: "Descartado",   color: "text-stone-400",  bg: "bg-stone-400/10",  border: "border-stone-400/30"  },
    { id: "cerrado",      label: "Cerrado",      color: "text-red-400",    bg: "bg-red-400/10",    border: "border-red-400/30"    },
  ];


  useEffect(() => {
    axios.get(`${ADMIN_URL}/suggestions`, { headers: adminHeaders() })
      .then(r => setUsers(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const updateEstado = async (userId, suggId, estado) => {
    const r = await axios.put(`${ADMIN_URL}/users/${userId}/suggestions/${suggId}`, { estado }, { headers: adminHeaders() });
    setUsers(us => us.map(u => u._id === userId ? { ...u, suggestions: r.data } : u));
    setSelected(s => s?._id === userId ? { ...s, suggestions: r.data } : s);
  };

  const deleteSugg = async (userId, suggId) => {
    const r = await axios.delete(`${ADMIN_URL}/users/${userId}/suggestions/${suggId}`, { headers: adminHeaders() });
    setUsers(us => us.map(u => u._id === userId ? { ...u, suggestions: r.data } : u));
    setSelected(s => s?._id === userId ? { ...s, suggestions: r.data } : s);
  };

  if (loading) return <p className={`font-mono text-[13px] uppercase ${muted}`}>Cargando...</p>;

  return (
    <div className="flex flex-col gap-4">
      <div className={`rounded-2xl border overflow-hidden ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
        <div className={`grid grid-cols-[2fr_1fr_1fr_auto] gap-4 px-6 py-3 border-b text-[12px] font-mono uppercase tracking-widest
          ${isLight ? "border-stone-100 bg-stone-50 text-stone-400" : "border-[#1a1816] bg-[#0c0b0a] text-[#8f7f6a]"}`}>
          <span>Usuario</span>
          <span>Sugerencias</span>
          <span>Miembro desde</span>
          <span></span>
        </div>
        {users.length === 0 ? (
          <p className={`px-6 py-8 font-mono text-[13px] uppercase tracking-widest text-center ${muted}`}>Sin sugerencias aún</p>
        ) : users.map((u, i) => (
          <div key={u._id}
            onClick={() => setSelected(selected?._id === u._id ? null : u)}
            className={`grid grid-cols-[2fr_1fr_1fr_auto] gap-4 items-center px-6 py-4 cursor-pointer transition-all
              ${i < users.length - 1 ? isLight ? "border-b border-stone-100" : "border-b border-[#1a1816]" : ""}
              ${selected?._id === u._id ? isLight ? "bg-amber-50" : "bg-amber-600/5" : isLight ? "hover:bg-stone-50" : "hover:bg-white/[0.02]"}`}>
            <div>
              <p className={`font-mono text-[14px] font-black uppercase ${isLight ? "text-stone-800" : "text-[#f5e6c8]"}`}>{u.username}</p>
              <p className={`font-mono text-[12px] ${muted}`}>{u.email}</p>
            </div>
            <span className="font-mono text-[14px] font-black text-amber-500">{u.suggestions?.length || u._suggestionsLegacy || 0}</span>
            <span className={`font-mono text-[13px] ${muted}`}>{new Date(u.createdAt).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "2-digit" })}</span>
            <ChevronRight size={14} className={`transition-transform duration-200 ${selected?._id === u._id ? "rotate-90" : ""} ${muted}`} />
          </div>
        ))}
      </div>

      {selected && (
        <div className={`rounded-2xl border ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
          <div className={`px-6 py-4 border-b flex items-center justify-between rounded-t-2xl ${isLight ? "border-stone-100 bg-stone-50" : "border-[#1a1816] bg-[#0c0b0a]"}`}>
            <div>
              <p className={`font-mono text-[15px] font-black uppercase italic ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>{selected.username}</p>
              <p className={`font-mono text-[12px] ${muted}`}>{selected.email} · {selected._id}</p>
            </div>
            <button onClick={() => setSelected(null)} className={`p-2 rounded-lg ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}>
              <X size={14} className={muted} />
            </button>
          </div>

          {selected._suggestionsLegacy > 0 && (!selected.suggestions || selected.suggestions.length === 0) ? (
            <p className={`px-6 py-6 font-mono text-[13px] ${muted}`}>
              Este usuario tiene <span className="text-amber-500 font-bold">{selected._suggestionsLegacy}</span> sugerencia(s) del sistema anterior — contenido no disponible.
            </p>
          ) : !selected.suggestions || selected.suggestions.length === 0 ? (
            <p className={`px-6 py-6 font-mono text-[13px] uppercase ${muted}`}>Sin sugerencias guardadas</p>
          ) : selected.suggestions.map((s, i) => {
            return (
              <div key={s._id || i} className={`px-6 py-5 flex flex-col gap-3 ${i < selected.suggestions.length - 1 ? isLight ? "border-b border-stone-100" : "border-b border-[#1a1816]" : ""}`}>
                {/* Cabecera sugerencia */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                    <p className={`font-mono text-[15px] font-black uppercase ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>{s.nombre}</p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className={`font-mono text-[11px] uppercase tracking-widest px-2 py-0.5 rounded-md font-bold
                        ${isLight ? "bg-amber-100 text-amber-700" : "bg-amber-600/20 text-amber-400"}`}>{s.periodo}</span>
                      {s.fuente && <span className={`font-mono text-[12px] ${muted}`}>{s.fuente}</span>}
                      <span className={`font-mono text-[11px] ${muted}`}>{new Date(s.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })}</span>
                    </div>
                  </div>

                  {/* Controles estado */}
                  <EstadoDropdown
                    estado={s.estado || "abierto"}
                    estados={ESTADOS}
                    onSelect={val => updateEstado(selected._id, s._id, val)}
                    onDelete={() => deleteSugg(selected._id, s._id)}
                  />
                </div>

                {/* Foto */}
                {s.foto && (
                  <img src={s.foto} alt="foto referencia"
                    className="w-full max-w-xs rounded-xl object-cover border mt-1"
                    style={{ borderColor: isLight ? "#e7e5e4" : "#2a2520" }} />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Catálogo de animales ──────────────────────────────────────────────────
// Mismas reglas que `npm run validate:catalog` en CI. El catálogo es estático,
// así que el informe se calcula una sola vez al cargar el módulo.
const CATALOG_REPORT = validateCatalog({
  animals: allAnimals,
  dietConfig: DIET_CONFIG,
  eras: ERAS,
  coords: ANIMAL_COORDS,
  regions: REGIONS,
});
const ISSUES_BY_ID = CATALOG_REPORT.errors.reduce((map, { animalId, message }) => {
  if (animalId !== null) map.set(animalId, [...(map.get(animalId) || []), message]);
  return map;
}, new Map());
const GENERAL_ISSUES = [
  ...CATALOG_REPORT.errors.filter(e => e.animalId === null).map(e => ({ ...e, level: "error" })),
  ...CATALOG_REPORT.warnings.map(w => ({ ...w, level: "warning" })),
];

function ValidatorPanel({ isLight, panel, muted }) {
  const errorCount = CATALOG_REPORT.errors.length;
  const ok = errorCount === 0;
  const StatusIcon = ok ? ShieldCheck : ShieldAlert;
  return (
    <div className={`rounded-2xl border p-5 md:p-6 ${panel}`}>
      <div className="flex items-start gap-3">
        <StatusIcon size={20} className={ok ? "text-emerald-500 shrink-0" : "text-red-500 shrink-0"} />
        <div className="min-w-0">
          <p className={`font-mono text-[13px] font-black uppercase tracking-widest ${ok ? "text-emerald-500" : "text-red-500"}`}>
            {ok ? "Validación editorial correcta" : `${errorCount} error(es) de validación`}
          </p>
          <p className={`font-mono text-[11px] leading-relaxed mt-1 ${muted}`}>
            Mismas reglas que el CI: IDs únicos, campos esenciales, dieta, período, estado, conservación, URL de imagen, coordenadas y región.
            {" "}{CATALOG_REPORT.mappedCount} fichas con punto en el mapa · {CATALOG_REPORT.warnings.length} advertencia(s).
          </p>
        </div>
      </div>
      {GENERAL_ISSUES.length > 0 && (
        <ul className="mt-4 flex flex-col gap-1.5">
          {GENERAL_ISSUES.map((item, i) => (
            <li key={i} className={`font-mono text-[11px] ${item.level === "error" ? "text-red-400" : isLight ? "text-amber-700" : "text-amber-400"}`}>
              {item.level === "error" ? "✕" : "!"} {item.nombre ? `${item.nombre}: ` : ""}{item.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function AnimalsTab({ isLight, onEdit }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [era, setEra] = useState("");
  const [onlyIssues, setOnlyIssues] = useState(false);
  const muted = isLight ? "text-stone-400" : "text-[#9a8a74]";
  const panel = isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]";

  const catalog = useMemo(
    () => [...allAnimals].sort((a, b) => (a.nombre || "").localeCompare(b.nombre || "", "es")),
    []
  );

  const eras = useMemo(
    () => [...new Set(catalog.map(animal => animal.era).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, "es")),
    [catalog]
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("es");
    return catalog.filter(animal => {
      const searchable = [animal.nombre, animal.subName, ...animalPath(animal).map(id => cladeLabel(id, "es")), animal.dieta, animal.era]
        .filter(Boolean).join(" ").toLocaleLowerCase("es");
      return (!term || searchable.includes(term)) &&
        (!era || animal.era === era) &&
        (!onlyIssues || ISSUES_BY_ID.has(animal.id));
    });
  }, [catalog, era, onlyIssues, query]);

  const metricCards = [
    { label: "Fichas", value: catalog.length, color: "text-amber-500" },
    { label: "Períodos", value: eras.length, color: "text-sky-500" },
    { label: "Con imagen", value: catalog.length - catalog.filter(a => !a.imagen).length, color: "text-emerald-500" },
    { label: "Por revisar", value: ISSUES_BY_ID.size, color: ISSUES_BY_ID.size ? "text-red-500" : "text-emerald-500" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className={`rounded-2xl border p-5 md:p-6 ${panel}`}>
        <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2 text-amber-500">
              <LibraryBig size={16} />
              <span className="font-mono text-[11px] uppercase tracking-widest font-black">Control editorial</span>
            </div>
            <h2 className={`font-mono text-2xl font-black uppercase italic ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>Catálogo de animales</h2>
            <p className={`font-mono text-[12px] leading-relaxed max-w-2xl mt-2 ${muted}`}>
              Revisa la cobertura del archivo y localiza fichas. Con el lápiz editas una ficha: el cambio se guarda como revisión y la web no cambia hasta que se publica.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={async () => onEdit(await nextAnimalId())}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-amber-500/60 text-amber-500 hover:bg-amber-500/10 font-mono text-[11px] uppercase tracking-widest font-black transition-colors">
              <Plus size={13} /> Nueva ficha
            </button>
            <button onClick={() => navigate("/archivo")}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-mono text-[11px] uppercase tracking-widest font-black transition-colors">
              Ver archivo público <ExternalLink size={13} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {metricCards.map(card => (
            <div key={card.label} className={`rounded-xl border p-4 ${isLight ? "border-stone-100 bg-stone-50" : "border-[#1a1816] bg-[#0c0b0a]"}`}>
              <p className={`font-mono text-[10px] uppercase tracking-widest ${muted}`}>{card.label}</p>
              <p className={`font-mono text-2xl font-black mt-1 ${card.color}`}>{card.value}</p>
            </div>
          ))}
        </div>
      </div>

      <ValidatorPanel isLight={isLight} panel={panel} muted={muted} />

      <div className={`rounded-2xl border overflow-hidden ${panel}`}>
        <div className={`p-4 md:p-5 border-b flex flex-col gap-3 ${isLight ? "border-stone-100" : "border-[#1a1816]"}`}>
          <div className="flex flex-col md:flex-row gap-3">
            <label className={`flex items-center gap-2 flex-1 rounded-xl border px-3 py-2.5 ${isLight ? "border-stone-200 bg-stone-50" : "border-[#2a2520] bg-[#0c0b0a]"}`}>
              <Search size={15} className={muted} />
              <input value={query} onChange={event => setQuery(event.target.value)}
                placeholder="Buscar por nombre, dieta, grupo o período"
                className={`w-full bg-transparent outline-none font-mono text-[12px] ${isLight ? "text-stone-900 placeholder:text-stone-400" : "text-[#f5e6c8] placeholder:text-[#9a8a74]"}`} />
            </label>
            <select value={era} onChange={event => setEra(event.target.value)}
              aria-label="Filtrar por período"
              className={`rounded-xl border px-3 py-2.5 font-mono text-[12px] outline-none ${isLight ? "border-stone-200 bg-stone-50 text-stone-700" : "border-[#2a2520] bg-[#0c0b0a] text-[#f5e6c8]"}`}>
              <option value="">Todos los períodos</option>
              {eras.map(period => <option key={period} value={period}>{period}</option>)}
            </select>
          </div>
          <label className={`flex items-center gap-2 w-fit cursor-pointer font-mono text-[11px] uppercase tracking-widest ${muted}`}>
            <input type="checkbox" checked={onlyIssues} onChange={event => setOnlyIssues(event.target.checked)} className="accent-red-500" />
            Mostrar solo fichas por revisar
          </label>
        </div>

        <div className={`flex items-center justify-between px-5 py-3 border-b ${isLight ? "border-stone-100 bg-stone-50" : "border-[#1a1816] bg-[#0c0b0a]"}`}>
          <p className={`font-mono text-[11px] uppercase tracking-widest ${muted}`}>{filtered.length} de {catalog.length} fichas</p>
          <p className={`hidden sm:block font-mono text-[10px] uppercase tracking-widest ${muted}`}>ID · nombre · período · estado</p>
        </div>

        {filtered.length === 0 ? (
          <p className={`px-6 py-12 text-center font-mono text-[12px] uppercase tracking-widest ${muted}`}>No hay fichas que coincidan con los filtros</p>
        ) : (
          <div className={isLight ? "divide-y divide-stone-100" : "divide-y divide-[#1a1816]"}>
            {filtered.map(animal => {
              const animalIssues = ISSUES_BY_ID.get(animal.id) || [];
              return (
                <div key={`${animal.id}:${animal.nombre}`} className={`flex items-center gap-3 px-4 md:px-5 py-3 transition-colors ${isLight ? "hover:bg-stone-50" : "hover:bg-white/[0.02]"}`}>
                  <div className={`w-10 h-10 shrink-0 rounded-lg overflow-hidden flex items-center justify-center ${isLight ? "bg-stone-100" : "bg-white/5"}`}>
                    {animal.imagen
                      ? <img src={animal.imagen} alt="" className="w-full h-full object-cover" loading="lazy" />
                      : <ImageOff size={15} className={muted} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`font-mono text-[10px] shrink-0 ${muted}`}>#{animal.id}</span>
                      <p className={`font-mono text-[13px] font-black uppercase truncate ${isLight ? "text-stone-800" : "text-[#f5e6c8]"}`}>{animal.nombre}</p>
                    </div>
                    <p className={`font-mono text-[10px] truncate mt-0.5 ${muted}`}>{animal.era || "Sin período"} · {animal.dieta || "Sin dieta"}{animal.clado ? ` · ${cladeLabel(animal.clado, "es")}` : ""}</p>
                    {animalIssues.map(message => (
                      <p key={message} className="font-mono text-[10px] text-red-400 mt-0.5">✕ {message}</p>
                    ))}
                  </div>
                  {animalIssues.length > 0 && <span className="hidden sm:inline-flex rounded-md bg-red-500/10 px-2 py-1 font-mono text-[9px] uppercase tracking-widest font-black text-red-400">Revisar</span>}
                  <button onClick={() => onEdit(animal.id)}
                    aria-label={`Editar la ficha de ${animal.nombre}`}
                    className={`p-2 rounded-lg transition-colors ${isLight ? "text-stone-400 hover:bg-amber-100 hover:text-amber-700" : "text-[#9a8a74] hover:bg-amber-500/10 hover:text-amber-400"}`}>
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => navigate(`/animal/${encodeURIComponent(animal.nombre)}`)}
                    aria-label={`Abrir ficha de ${animal.nombre}`}
                    className={`p-2 rounded-lg transition-colors ${isLight ? "text-stone-400 hover:bg-amber-100 hover:text-amber-700" : "text-[#9a8a74] hover:bg-amber-500/10 hover:text-amber-400"}`}>
                    <ExternalLink size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}




// ── Página principal ───────────────────────────────────────────────────────
export default function AdminPage() {
  const navigate = useNavigate();
  const { theme } = useUser();
  const isLight = theme === "light";

  // Icono y título propios en la pestaña del navegador, para distinguir el panel de la web; al salir se restauran.
  useEffect(() => {
    const links = [...document.querySelectorAll("link[rel~='icon']")];
    const saved = links.map((l) => [l.getAttribute("href"), l.getAttribute("type"), l.getAttribute("sizes")]);
    const title = document.title;
    links.forEach((l) => { l.setAttribute("href", "/favicon-admin.svg"); l.setAttribute("type", "image/svg+xml"); l.removeAttribute("sizes"); });
    document.title = "Admin · PaleoArchivo";
    return () => {
      links.forEach((l, i) => {
        const [href, type, sizes] = saved[i];
        l.setAttribute("href", href);
        if (type) l.setAttribute("type", type); else l.removeAttribute("type");
        if (sizes) l.setAttribute("sizes", sizes);
      });
      document.title = title;
    };
  }, []);

  const [tab, setTab]           = useState(() => (adminRole() === "admin" ? "stats" : "animals"));
  const [editing, setEditing]   = useState(null);   // { animalId, revisionId } en el editor de fichas
  const [role, setRole]         = useState(adminRole);
  const [selectedUser, setSelectedUser] = useState(null);
  const [checking, setChecking] = useState(() => Boolean(adminToken()));
  const [allowed, setAllowed]   = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass,  setLoginPass]  = useState("");
  const [loginError, setLoginError] = useState("");

  const bg     = isLight ? "bg-[#f5f2ed]" : "bg-[#0a0908]";
  const bgCard = isLight ? "bg-white"      : "bg-[#0f0e0c]";
  const border = isLight ? "border-stone-200" : "border-[#2a2520]";
  const muted  = isLight ? "text-stone-400"   : "text-[#9a8a74]";

  useEffect(() => {
    if (!adminToken()) return;
    // /catalog/status admite editores y admins: sirve para comprobar que la sesión sigue valiendo.
    axios.get(`${ADMIN_URL}/catalog/status`, { headers: adminHeaders() })
      .then(() => setAllowed(true))
      .catch(() => { clearAdminSession(); setAllowed(false); })
      .finally(() => setChecking(false));
  }, []);

  const handleAdminLogin = async () => {
    setLoginError("");
    try {
      const res = await axios.post(`${ADMIN_URL}/login`, { email: loginEmail, password: loginPass });
      saveAdminSession(res.data);
      setRole(res.data.rol || "admin");
      setTab(res.data.rol === "editor" ? "animals" : "stats");
      setAllowed(true);
    } catch (err) {
      setLoginError(err.response?.status === 403 ? "Tu cuenta no tiene acceso al panel"
        : err.response?.status === 429 ? "Demasiados intentos. Espera unos minutos y vuelve a probar."
        : "Credenciales incorrectas");
    }
  };

  const logout = () => { clearAdminSession(); setAllowed(false); setEditing(null); };
  const tabs = role === "admin" ? TABS : TABS.filter(({ id }) => EDITOR_TABS.has(id));
  const openEditor = (animalId, revisionId = null) => { setEditing({ animalId, revisionId }); window.scrollTo(0, 0); };

  if (checking) return (
    <div className={`min-h-screen flex items-center justify-center ${bg}`}>
      <RefreshCw size={20} className="text-red-500 animate-spin" />
    </div>
  );

  // ── Login ──
  if (!allowed) return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${bg}`}>
      <div className={`w-full max-w-sm rounded-2xl border p-8 flex flex-col gap-6 ${bgCard} ${border}`}>
        <div>
          <div className="w-8 h-[3px] bg-red-500 mb-4" />
          <h1 className={`font-mono text-2xl font-black uppercase italic tracking-tight ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>
            Panel <span className="text-red-500">Admin</span>
          </h1>
          <p className={`font-mono text-[10px] uppercase tracking-widest mt-1 ${muted}`}>Acceso restringido</p>
          <p className={`text-[13px] mt-3 ${muted}`}>Entra con tu cuenta de PaleoArchivo. Hace falta el rol de editor o de administrador.</p>
        </div>
        <div className="flex flex-col gap-3">
          <input value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
            placeholder="Email" type="email" autoComplete="email"
            className={`w-full px-4 py-3 rounded-xl border font-mono text-[13px] outline-none transition-all
              focus:border-red-500/50 ${isLight ? "bg-stone-50 border-stone-200 text-stone-900" : "bg-[#0c0b0a] border-[#2a2520] text-[#f5e6c8]"}`} />
          <input value={loginPass} onChange={e => setLoginPass(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleAdminLogin()}
            placeholder="Contraseña" type="password" autoComplete="current-password"
            className={`w-full px-4 py-3 rounded-xl border font-mono text-[13px] outline-none transition-all
              focus:border-red-500/50 ${isLight ? "bg-stone-50 border-stone-200 text-stone-900" : "bg-[#0c0b0a] border-[#2a2520] text-[#f5e6c8]"}`} />
          {loginError && <p className="font-mono text-[11px] text-red-400">{loginError}</p>}
          <button onClick={handleAdminLogin}
            className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-400 text-white font-mono text-[11px] uppercase tracking-widest font-black transition-all">
            Entrar
          </button>
        </div>
        <button onClick={() => navigate("/")} className={`font-mono text-[10px] uppercase tracking-widest text-center transition-colors hover:text-amber-500 ${muted}`}>
          ← Volver al inicio
        </button>
      </div>
    </div>
  );

  // ── Panel ──
  return (
    <div className={`min-h-screen flex ${bg}`}>

      {/* Sidebar */}
      <aside className={`hidden md:flex w-56 shrink-0 flex-col border-r ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
        <div className="p-6">
          <div className="w-6 h-[3px] bg-red-500 mb-4" />
          <p className={`font-mono text-[10px] uppercase tracking-widest ${muted}`}>PaleoArchivo</p>
          <p className={`font-mono text-lg font-black uppercase italic mt-0.5 ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>
            Panel <span className="text-red-500">Admin</span>
          </p>
        </div>

        <nav className="flex-1 px-3 flex flex-col gap-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => { setTab(id); setSelectedUser(null); setEditing(null); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-mono text-[13px] uppercase tracking-widest transition-all text-left
                ${tab === id
                  ? "bg-red-500 text-white"
                  : isLight ? "text-stone-500 hover:bg-stone-100 hover:text-stone-700" : "text-[#9a8a74] hover:bg-white/5 hover:text-[#f5e6c8]"}`}>
              <Icon size={14} /> {label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t" style={{ borderColor: isLight ? "#e7e5e4" : "#2a2520" }}>
          <button onClick={logout}
            className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl font-mono text-[13px] uppercase tracking-widest transition-all
              text-red-400 hover:bg-red-500/10`}>
            <LogOut size={13} /> Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Contenido */}
      <main className="flex-1 overflow-y-auto">
        {/* Header móvil */}
        <div className={`md:hidden flex items-center justify-between px-4 py-3 border-b ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
          <p className={`font-mono text-[12px] font-black uppercase italic ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>
            Panel <span className="text-red-500">Admin</span>
          </p>
          <button onClick={logout} className="text-red-400"><LogOut size={15} /></button>
        </div>

        {/* Tabs móvil */}
        <div className={`md:hidden flex gap-1 p-2 border-b overflow-x-auto ${isLight ? "border-stone-200" : "border-[#2a2520]"}`}>
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => { setTab(id); setSelectedUser(null); setEditing(null); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono text-[10px] uppercase tracking-widest whitespace-nowrap transition-all
                ${tab === id ? "bg-red-500 text-white" : isLight ? "text-stone-500" : "text-[#9a8a74]"}`}>
              <Icon size={12} /> {label}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-8">
          {editing ? (
            <RecordEditor key={`${editing.animalId}:${editing.revisionId}`} animalId={editing.animalId} revisionId={editing.revisionId}
              isLight={isLight} onClose={() => setEditing(null)} />
          ) : (
          <>
          {tab === "stats"        && <StatsTab isLight={isLight} />}
          {tab === "users"        && <UsersTab isLight={isLight} onSelectUser={setSelectedUser} />}
          {tab === "achievements" && <AchievementsTab isLight={isLight} />}
          {tab === "suggestions"  && <SuggestionsTab isLight={isLight} />}
          {tab === "animals"      && <AnimalsTab isLight={isLight} onEdit={openEditor} />}
          {tab === "revisions"    && <RevisionsTab isLight={isLight} onOpen={openEditor} />}
          {tab === "beta"         && <BetaTab isLight={isLight} />}
          </>
          )}
        </div>
      </main>

      {/* Drawer usuario */}
      {selectedUser && tab === "users" && (
        <UserDrawer user={selectedUser} isLight={isLight} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}
