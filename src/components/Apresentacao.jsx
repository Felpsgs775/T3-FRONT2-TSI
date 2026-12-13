import Secao from './Secao.jsx'

const img = (nome) => `${import.meta.env.BASE_URL}imagens/${nome}`

export default function Apresentacao() {
  return (
    <Secao id="apresentacao">
      <img src={img('perfil.jpg')} alt="Foto de perfil do Felipe" className="perfil" />
      <h1>Olá, me chamo Felipe</h1>
      <h2>
        Estudante de <abbr title="Tecnologia em Sistemas Para Internet">TSI</abbr> na{' '}
        <abbr title="Universidade Tecnológica Federal do Paraná">UTFPR</abbr>
      </h2>
      <p className="instagram">
        <img src={img('Instagram_icon.png')} alt="Logo do Instagram" />
        <span>
          Clique{' '}
          <a href="https://www.instagram.com/felps_gs_" target="_blank" rel="noreferrer">
            aqui
          </a>{' '}
          para ver meu Instagram
        </span>
      </p>
    </Secao>
  )
}
