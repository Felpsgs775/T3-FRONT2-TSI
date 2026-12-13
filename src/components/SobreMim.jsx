import Secao from './Secao.jsx'

const logo = `${import.meta.env.BASE_URL}imagens/inside_sistemas_logo.jpeg`

export default function SobreMim() {
  return (
    <Secao id="sobre">
      <h2>Sobre minha vida</h2>

      <h3>Onde trabalho?</h3>
      <figure>
        <img src={logo} alt="Logo da Inside Sistemas" />
        <figcaption>Trabalho na Inside Sistemas como Trainee Help Desk</figcaption>
      </figure>

      <p>
        Meu sonho é ter uma carreira sólida e um dia ser desenvolvedor de uma grande empresa de
        tecnologia. Além do sonho profissional, desejo construir uma boa família com valores e
        princípios cristãos.
      </p>

      <h3>O que eu faço no meu tempo livre?</h3>
      <p>
        Até mesmo no meu tempo livre me dedico a obter conhecimento: estudo minha fé (catolicismo)
        e leio livros que me ajudam a ser uma pessoa melhor (desenvolvimento pessoal). Além disso,
        gosto de sair com meus pais e meu irmão aos finais de semana, ou com meus amigos, para me
        divertir.
      </p>
    </Secao>
  )
}
