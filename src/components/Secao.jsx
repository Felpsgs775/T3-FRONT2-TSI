// Casca reutilizável: o "card" branco com sombra que se repetia no HTML original
export default function Secao({ id, children }) {
  return (
    <section id={id} className="card">
      {children}
    </section>
  )
}
