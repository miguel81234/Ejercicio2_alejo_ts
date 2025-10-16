interface Usuario {
  id: number
  nombre: string
  edad: number
}
function promedioEdad(usuarios: Usuario[]) {
  const total = usuarios.reduce((sum, u) => sum + u.edad, 0)
  return total / usuarios.length
}
const usuarios: Usuario[] = [
  { id: 1, nombre: "Ana", edad: 25 },
  { id: 2, nombre: "Luis", edad: 30 },
  { id: 3, nombre: "Carla", edad: 28 }
]
console.log(promedioEdad(usuarios))