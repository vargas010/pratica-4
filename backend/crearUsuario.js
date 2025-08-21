// backend/crearUsuario.js
const db = require("./db");

async function crearUsuario() {
  try {
    const [id] = await db("usuarios").insert({
      nombre: "Admin",
      email: "admin@correo.com",
      password: "1234"
    });
    console.log("Usuario creado ✅", { id, email: "admin@correo.com" });
  } catch (err) {
    console.error(err);
  }
}

crearUsuario();
