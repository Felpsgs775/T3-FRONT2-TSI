import Secao from './Secao.jsx'
import { canais } from '../data/canais.js'

export default function ListaCanais() {
  return (
    <Secao id="canais">
      <h3>Alguns canais do YouTube que gosto de assistir</h3>
      <ul>
        {canais.map((canal) => (
          <li key={canal.url}>
            <a href={canal.url} target="_blank" rel="noreferrer">
              {canal.nome}
            </a>
          </li>
        ))}
      </ul>
    </Secao>
  )
}
