import { useState } from 'react'
import Secao from './Secao.jsx'
import { tecnologias } from '../data/tecnologias.js'

export default function TabelaTecnologias() {
  const [busca, setBusca] = useState('')

  // Filtra pelo nome da tecnologia ou pela descrição de uso, ignorando maiúsculas
  const termo = busca.trim().toLowerCase()
  const filtradas = tecnologias.filter(
    (t) => t.nome.toLowerCase().includes(termo) || t.uso.toLowerCase().includes(termo)
  )

  return (
    <Secao id="tecnologias">
      <h3>Algumas tecnologias que eu conheço</h3>

      <label className="busca">
        <span className="visualmente-oculto">Buscar tecnologia</span>
        <input
          type="search"
          placeholder="Buscar tecnologia ou uso..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </label>

      <div className="tabela-wrapper">
        <table>
          <thead>
            <tr>
              <th>Tecnologia</th>
              <th>Uso</th>
            </tr>
          </thead>
          <tbody>
            {filtradas.map((t) => (
              <tr key={t.nome}>
                <td>{t.nome}</td>
                <td>{t.uso}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtradas.length === 0 && (
        <p className="vazio">Nenhuma tecnologia encontrada para "{busca}". Tente outro termo.</p>
      )}
    </Secao>
  )
}
