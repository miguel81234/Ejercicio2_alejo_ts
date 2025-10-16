interface Empleado {
  nombre: string
  salario: number
  activo: boolean
}
function empleadosActivos(empleados: Empleado[]) {
  return empleados.filter(e => e.activo)
}
const listaEmpleados: Empleado[] = [
  { nombre: "Andrés", salario: 2500000, activo: true },
  { nombre: "Beatriz", salario: 2000000, activo: false },
  { nombre: "Camilo", salario: 3000000, activo: true }
]
console.log(empleadosActivos(listaEmpleados))