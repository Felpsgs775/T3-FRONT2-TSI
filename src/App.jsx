import Navbar from './components/Navbar.jsx'
import Apresentacao from './components/Apresentacao.jsx'
import VersiculoDia from './components/VersiculoDia.jsx'
import SobreMim from './components/SobreMim.jsx'
import ListaCanais from './components/ListaCanais.jsx'
import TabelaTecnologias from './components/TabelaTecnologias.jsx'
import BlocoCodigo from './components/BlocoCodigo.jsx'
import useTema from './hooks/useTema.js'

export default function App() {
  const { tema, alternar } = useTema()

  return (
    <>
      <Navbar tema={tema} onAlternarTema={alternar} />
      <main>
        <Apresentacao />
        <VersiculoDia />
        <SobreMim />
        <ListaCanais />
        <TabelaTecnologias />
        <BlocoCodigo />
      </main>
    </>
  )
}
