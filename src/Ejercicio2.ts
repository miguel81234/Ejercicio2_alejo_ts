type Tipo = "ingreso" | "egreso"
interface Transaccion {
  monto: number
  tipo: Tipo
  categoria: string
}
function agruparPorTipo(transacciones: Transaccion[]) {
  return transacciones.reduce(
    (total, t) => {
      total[t.tipo] += t.monto
      return total
    },
    { ingreso: 0, egreso: 0 }
  )
}
const movimientos: Transaccion[] = [
  { monto: 200000, tipo: "ingreso", categoria: "ventas" },
  { monto: 150000, tipo: "ingreso", categoria: "servicios" },
  { monto: 180000, tipo: "egreso", categoria: "compras" }
]
console.log(agruparPorTipo(movimientos))