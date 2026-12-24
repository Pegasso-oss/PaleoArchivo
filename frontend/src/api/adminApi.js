// src/api/adminApi.js
// Cliente del panel de administración (/api/admin). El token del panel se guarda aparte del de la web
// (`adminToken`) y va en la cabecera `x-auth-token`. El rol de la cuenta (editor o admin) se guarda al
// entrar para decidir qué pestañas se muestran; el servidor lo vuelve a comprobar en cada petición.
import axios from "axios";

export const ADMIN_URL = import.meta.env.DEV ? "http://localhost:5000/api/admin" : "https://paleoarchivo.onrender.com/api/admin";

const TOKEN_KEY = "adminToken";
const ROLE_KEY = "adminRol";

export const adminHeaders = () => ({ "x-auth-token": localStorage.getItem(TOKEN_KEY) });
export const adminToken = () => localStorage.getItem(TOKEN_KEY);
export const adminRole = () => localStorage.getItem(ROLE_KEY) || "admin";

export function saveAdminSession({ token, rol }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ROLE_KEY, rol || "admin");
}

export function clearAdminSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ROLE_KEY);
}

// Llamadas al catálogo editorial (/api/admin/catalog).
const CATALOG = `${ADMIN_URL}/catalog`;
const get = (path) => axios.get(`${CATALOG}${path}`, { headers: adminHeaders() }).then((r) => r.data);
const send = (method, path, body) => axios({ method, url: `${CATALOG}${path}`, data: body, headers: adminHeaders() }).then((r) => r.data);

export const catalogApi = {
  status: () => get("/status"),
  animal: (id) => get(`/animals/${id}`),
  revisions: (params = {}) => get(`/revisions?${new URLSearchParams(params)}`),
  revision: (id) => get(`/revisions/${id}`),
  create: (body) => send("post", "/revisions", body),
  update: (id, body) => send("put", `/revisions/${id}`, body),
  remove: (id) => send("delete", `/revisions/${id}`),
  validate: (id) => send("post", `/revisions/${id}/validar`),
  submit: (id) => send("post", `/revisions/${id}/enviar`),
  approve: (id) => send("post", `/revisions/${id}/aprobar`),
  reject: (id, motivo) => send("post", `/revisions/${id}/rechazar`, { motivo }),
};

// Mensaje legible de un error de la API.
export const apiMessage = (err) =>
  err?.response?.data?.msg || (err?.response ? `Error ${err.response.status}` : "No se puede conectar con el servidor (puede estar despertando: prueba en un minuto)");
