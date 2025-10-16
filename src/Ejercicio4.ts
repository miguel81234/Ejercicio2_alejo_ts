type TipoCampo = "texto" | "numero" | "email"
interface CampoFormulario {
  nombre: string
  tipo: TipoCampo
  valor: string | number
}
function validarCampos(campos: CampoFormulario[]) {
  return campos.every(c => {
    if (c.tipo === "texto") return typeof c.valor === "string"
    if (c.tipo === "numero") return typeof c.valor === "number"
    if (c.tipo === "email") return typeof c.valor === "string" && c.valor.includes("@")
    return false
  })
}
const formulario: CampoFormulario[] = [
  { nombre: "nombre", tipo: "texto", valor: "Miguel" },
  { nombre: "edad", tipo: "numero", valor: 25 },
  { nombre: "correo", tipo: "email", valor: "miguel@mail.com" }
]
console.log(validarCampos(formulario))