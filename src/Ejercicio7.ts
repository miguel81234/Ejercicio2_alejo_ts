interface Estudiante {
  nombre: string
  nota: number
}
function estudiantesAprobados(estudiantes: Estudiante[]) {
  return estudiantes.filter(e => e.nota >= 3)
}
const grupo: Estudiante[] = [
  { nombre: "Pedro", nota: 4 },
  { nombre: "Marta", nota: 2.5 },
  { nombre: "Juan", nota: 3.2 }
]
console.log(estudiantesAprobados(grupo))