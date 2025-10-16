interface Libro {
  titulo: string
  autor: string
  paginas: number
}
function totalPaginas(libros: Libro[]) {
  return libros.reduce((suma, l) => suma + l.paginas, 0)
}
const biblioteca: Libro[] = [
  { titulo: "Libro A", autor: "Autor 1", paginas: 120 },
  { titulo: "Libro B", autor: "Autor 2", paginas: 200 },
  { titulo: "Libro C", autor: "Autor 3", paginas: 150 }
]
console.log(totalPaginas(biblioteca))