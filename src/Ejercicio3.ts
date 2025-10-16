type Notificacion = Email | SMS | Push
interface Email {
  tipo: "email"
  destinatario: string
  asunto: string
}
interface SMS {
  tipo: "sms"
  numero: string
  mensaje: string
}
interface Push {
  tipo: "push"
  titulo: string
  cuerpo: string
}
function enviarNotificacion(n: Notificacion) {
  if (n.tipo === "email") console.log("Enviando email a", n.destinatario)
  else if (n.tipo === "sms") console.log("Enviando SMS a", n.numero)
  else console.log("Mostrando push:", n.titulo)
}
const noti1: Email = { tipo: "email", destinatario: "juan@mail.com", asunto: "Hola" }
const noti2: SMS = { tipo: "sms", numero: "3015551111", mensaje: "Código 1234" }
const noti3: Push = { tipo: "push", titulo: "Nuevo mensaje", cuerpo: "Tienes una alerta" }
enviarNotificacion(noti1)
enviarNotificacion(noti2)
enviarNotificacion(noti3)
