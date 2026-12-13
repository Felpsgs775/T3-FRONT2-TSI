import ToggleTema from './ToggleTema.jsx'

const links = [
  { id: 'apresentacao', rotulo: 'Início' },
  { id: 'sobre', rotulo: 'Sobre mim' },
  { id: 'canais', rotulo: 'Canais' },
  { id: 'tecnologias', rotulo: 'Tecnologias' },
  { id: 'codigo', rotulo: 'Código' },
]

export default function Navbar({ tema, onAlternarTema }) {
  return (
    <header className="navbar">
      <nav aria-label="Navegação principal">
        <ul>
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>{l.rotulo}</a>
            </li>
          ))}
        </ul>
      </nav>
      <ToggleTema tema={tema} onAlternar={onAlternarTema} />
    </header>
  )
}
