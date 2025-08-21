const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Crear tablas si no existen
async function crearTablas() {
  if (!(await db.schema.hasTable("usuarios"))) {
    await db.schema.createTable("usuarios", table => {
      table.increments("id").primary();
      table.string("nombre").notNullable();
      table.string("email").notNullable().unique();
      table.string("password").notNullable();
    });
    console.log("Tabla 'usuarios' creada ✅");
  }

  if (!(await db.schema.hasTable("productos"))) {
    await db.schema.createTable("productos", table => {
      table.increments("id").primary();
      table.string("nombre").notNullable();
      table.text("descripcion");
      table.float("precio").notNullable();
      table.integer("stock").notNullable();
    });
    console.log("Tabla 'productos' creada ✅");
  }

  if (!(await db.schema.hasTable("pedidos"))) {
    await db.schema.createTable("pedidos", table => {
      table.increments("id").primary();
      table.integer("usuario_id").references("id").inTable("usuarios");
      table.string("estado");
      table.text("fecha");
    });
    console.log("Tabla 'pedidos' creada ✅");
  }

  if (!(await db.schema.hasTable("pedido_detalle"))) {
    await db.schema.createTable("pedido_detalle", table => {
      table.increments("id").primary();
      table.integer("pedido_id").references("id").inTable("pedidos");
      table.integer("producto_id").references("id").inTable("productos");
      table.integer("cantidad");
    });
    console.log("Tabla 'pedido_detalle' creada ✅");
  }
}

crearTablas();

// Rutas
app.get("/", (req, res) => res.send("Backend funcionando 🚀"));

app.get("/productos", async (req, res) => {
  try {
    const productos = await db("productos").select("*");
    res.json(productos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const usuario = await db("usuarios").where({ email, password }).first();
    if (!usuario) return res.status(401).json({ error: "Usuario o contraseña incorrectos" });
    res.json({ id: usuario.id, nombre: usuario.nombre, email: usuario.email });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/pedidos", async (req, res) => {
  const { usuario_id, estado, fecha, productos } = req.body;
  try {
    const [pedidoId] = await db("pedidos").insert({ usuario_id, estado, fecha });
    for (const p of productos) {
      await db("pedido_detalle").insert({
        pedido_id: pedidoId,
        producto_id: p.producto_id,
        cantidad: p.cantidad
      });
    }
    res.json({ success: true, pedidoId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));