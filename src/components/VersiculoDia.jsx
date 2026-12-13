import { useState } from 'react'
import Secao from './Secao.jsx'
import { versiculos, traducao } from '../data/versiculos.js'

// Número do dia no ano (1 a 366): muda a cada dia, então o versículo também muda
function diaDoAno() {
  const hoje = new Date()
  const inicio = new Date(hoje.getFullYear(), 0, 0)
  return Math.floor((hoje - inicio) / 86400000)
}

export default function VersiculoDia() {
  // deslocamento: 0 = versículo do dia; cada clique avança para o próximo da lista
  const [deslocamento, setDeslocamento] = useState(0)
  const indice = (diaDoAno() + deslocamento) % versiculos.length
  const { texto, referencia } = versiculos[indice]

  return (
    <Secao id="versiculo">
      <h3>Versículo do dia</h3>
      <blockquote className="versiculo" aria-live="polite">
        <p>“{texto}”</p>
        <footer>
          {referencia} ({traducao})
        </footer>
      </blockquote>
      <button
        type="button"
        className="botao"
        onClick={() => setDeslocamento((d) => d + 1)}
      >
        Ver outro versículo
      </button>
    </Secao>
  )
}
