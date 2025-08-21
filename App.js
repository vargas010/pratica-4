// App.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button } from "react-native";
import { getProductos, crearPedido } from "./api";

export default function App() {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    getProductos()
      .then(res => setProductos(res.data))
      .catch(err => console.log(err));
  }, []);

  const agregarAlCarrito = (producto) => {
    const existe = carrito.find(p => p.producto_id === producto.id);
    if (existe) {
      setCarrito(carrito.map(p => p.producto_id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p));
    } else {
      setCarrito([...carrito, { producto_id: producto.id, cantidad: 1 }]);
    }
  };

  const realizarPedido = () => {
    const pedido = {
      usuario_id: 1,
      estado: "pendiente",
      fecha: new Date().toISOString(),
      productos: carrito
    };
    crearPedido(pedido)
      .then(res => {
        alert("Pedido realizado!");
        setCarrito([]);
      })
      .catch(err => console.log(err));
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Lista de Productos:</Text>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 10 }}>
            <Text>{item.nombre} - ${item.precio} - Stock: {item.stock}</Text>
            <Button title="Agregar al carrito" onPress={() => agregarAlCarrito(item)} />
          </View>
        )}
      />

      <View style={{ marginTop: 20, padding: 10, borderWidth: 1, borderColor: "#333" }}>
        <Text style={{ fontWeight: "bold" }}>Carrito:</Text>
        {carrito.map(p => (
          <Text key={p.producto_id}>
            Producto ID {p.producto_id} - Cantidad: {p.cantidad}
          </Text>
        ))}
        {carrito.length > 0 && (
          <Button title="Realizar Pedido" onPress={realizarPedido} />
        )}
      </View>
    </View>
  );
}