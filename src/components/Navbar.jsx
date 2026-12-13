import { useEffect, useState } from 'react'
import ToggleTema from './ToggleTema.jsx'

const links = [
  { id: 'apresentacao', rotulo: 'Início' },
  { id: 'versiculo', rotulo: 'Versículo' },
  { id: 'sobre', rotulo: 'Sobre mim' },
  { id: 'canais', rotulo: 'Canais' },
  { id: 'tecnologias', rotulo: 'Tecnologias' },
  { id: 'codigo', rotulo: 'Código' },
]

export default function Navbar({ tema, onAlternarTema }) {
  const [aberto, setAberto] = useState(false)

  // Fecha o menu com a tecla Esc
  useEffect(() => {
    const aoApertar = (e) => e.key === 'Escape' && setAberto(false)
    document.addEventListener('keydown', aoApertar)
    return () => document.removeEventListener('keydown', aoApertar)
  }, [])

  return (
    <header className={`navbar ${aberto ? 'aberto' : ''}`}>
      <button
        type="button"
        className="hamburguer"
        onClick={() => setAberto((a) => !a)}
        aria-expanded={aberto}
        aria-controls="menu-principal"
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
      >
        {aberto ? '✕' : '☰'}
      </button>

      <nav id="menu-principal" aria-label="Navegação principal">
        <ul>
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={() => setAberto(false)}>
                {l.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ToggleTema tema={tema} onAlternar={onAlternarTema} />
    </header>
  )
}
