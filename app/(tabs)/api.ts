const API_URL = "http://localhost:4000";

export const getProductos = async () => {
  const res = await fetch(`${API_URL}/productos`);
  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
};

export const loginUsuario = async ({ email, password }: { email: string, password: string }) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error("Usuario o contraseña incorrectos");
  return res.json();
};

export const crearPedido = async (pedido: any) => {
  const res = await fetch(`${API_URL}/pedidos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pedido)
  });
  if (!res.ok) throw new Error("Error al crear pedido");
  return res.json();
};