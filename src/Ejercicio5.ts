interface Producto {
  id: number
  nombre: string
  precio: number
  stock: number
}
function filtrarDisponibles(productos: Producto[]) {
  return productos.filter(p => p.stock > 0)
}
const listaProductos: Producto[] = [
  { id: 1, nombre: "Camisa", precio: 50000, stock: 10 },
  { id: 2, nombre: "Pantalón", precio: 80000, stock: 0 },
  { id: 3, nombre: "Zapatos", precio: 120000, stock: 5 }
]
console.log(filtrarDisponibles(listaProductos))