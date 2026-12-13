import { useEffect, useState } from 'react'

const CHAVE = 'tema-felipe'

function temaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE)
    if (salvo === 'claro' || salvo === 'escuro') return salvo
  } catch {
    // localStorage indisponível: segue para a preferência do sistema
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
}

// Guarda o tema, aplica no <html> e persiste no navegador
export default function useTema() {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    try {
      localStorage.setItem(CHAVE, tema)
    } catch {
      // ignora: o tema só não será lembrado na próxima visita
    }
  }, [tema])

  const alternar = () => setTema((t) => (t === 'claro' ? 'escuro' : 'claro'))

  return { tema, alternar }
}
