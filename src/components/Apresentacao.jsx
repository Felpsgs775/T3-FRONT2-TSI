import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'
import Secao from './Secao.jsx'
import { redes } from '../data/redes.js'

const icones = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
}

const fotoPerfil = `${import.meta.env.BASE_URL}imagens/perfil.jpg`

export default function Apresentacao() {
  return (
    <Secao id="apresentacao">
      <img src={fotoPerfil} alt="Foto de perfil do Felipe" className="perfil" />
      <h1>Olá, me chamo Felipe</h1>
      <h2>
        Estudante de <abbr title="Tecnologia em Sistemas Para Internet">TSI</abbr> na{' '}
        <abbr title="Universidade Tecnológica Federal do Paraná">UTFPR</abbr>
      </h2>

      <ul className="redes" aria-label="Minhas redes">
        {redes.map((rede) => {
          const Icone = icones[rede.icone]
          return (
            <li key={rede.nome}>
              <a href={rede.url} target="_blank" rel="noreferrer">
                <Icone aria-hidden="true" />
                <span>{rede.nome}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </Secao>
  )
}
