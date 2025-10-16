type Estado = "pendiente" | "en_progreso" | "finalizada"
interface Tarea {
  id: number
  descripcion: string
  completada: boolean
  estado: Estado
}
function tareasPendientes(tareas: Tarea[]): Tarea[] {
  return tareas.filter(t => t.estado !== "finalizada")
}
const lista: Tarea[] = [
  { id: 1, descripcion: "Comprar leche", completada: false, estado: "pendiente" },
  { id: 2, descripcion: "Pagar facturas", completada: true, estado: "finalizada" },
  { id: 3, descripcion: "Hacer ejercicio", completada: false, estado: "en_progreso" }
]
console.log(tareasPendientes(lista))