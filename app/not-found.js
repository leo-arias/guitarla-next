import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className="contenedor">
      <h2 className="error">Página No Encontrada</h2>
      <Link href="/" className="error-enlace">Volver al Inicio</Link>
    </div>
  )
}