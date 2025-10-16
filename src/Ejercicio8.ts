interface Pedido {
  id: number
  cliente: string
  total: number
  entregado: boolean
}
function pedidosPendientes(pedidos: Pedido[]) {
  return pedidos.filter(p => !p.entregado)
}
const pedidos: Pedido[] = [
  { id: 1, cliente: "Laura", total: 50000, entregado: true },
  { id: 2, cliente: "Carlos", total: 70000, entregado: false },
  { id: 3, cliente: "Sofia", total: 90000, entregado: false }
]
console.log(pedidosPendientes(pedidos))