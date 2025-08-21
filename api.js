import axios from "axios";

// api.js
const API_URL = "http://localhost:4000"; // tu backend corre en puerto 4000

// Obtener productos
export const getProductos = async () => {
  const res = await fetch(`${API_URL}/productos`);
  if (!res.ok) throw new Error("Error al obtener productos");
  const data = await res.json();
  return { data };
};

// Crear pedido
export const crearPedido = async (pedido) => {
  const res = await fetch(`${API_URL}/pedidos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pedido)
  });
  if (!res.ok) throw new Error("Error al crear pedido");
  const data = await res.json();
  return { data };
};

// Obtener historial de pedidos por usuario
export const getPedidos = async (usuario_id) => {
  const res = await fetch(`${API_URL}/pedidos/${usuario_id}`);
  if (!res.ok) throw new Error("Error al obtener pedidos");
  const data = await res.json();
  return { data };
};

// Login de usuario
export const loginUsuario = async ({ email, password }) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error("Usuario o contraseña incorrectos");
  const data = await res.json();
  return { data };
};