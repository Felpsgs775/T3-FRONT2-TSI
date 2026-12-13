# Meu site pessoal

Site pessoal de **Felipe**, estudante de Tecnologia em Sistemas para Internet (TSI) na UTFPR. Foi desenvolvido para a disciplina de **Desenvolvimento Web Front-end 2**, a partir do site estático criado em Front-end 1 (HTML e CSS puros), migrado para **React com JavaScript**.

## Sumário

- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Funcionalidades](#funcionalidades)
- [Como foi implementado](#como-foi-implementado)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Como rodar o projeto](#como-rodar-o-projeto)
- [Como personalizar](#como-personalizar)
- [Conceitos de React aplicados](#conceitos-de-react-aplicados)
- [Evolução em relação ao Front-end 1](#evolução-em-relação-ao-front-end-1)

## Tecnologias utilizadas

| Tecnologia | Para que serve no projeto |
|---|---|
| [React 18](https://react.dev/) | Biblioteca para construir a interface com componentes |
| JavaScript (ES6+) | Linguagem de toda a lógica (sem TypeScript) |
| [Vite](https://vitejs.dev/) | Servidor de desenvolvimento e build de produção |
| [react-icons](https://react-icons.github.io/react-icons/) | Ícones do GitHub, LinkedIn e Instagram |
| CSS3 | Estilos, variáveis para temas, flexbox e media queries |
| Web Storage (`localStorage`) | Lembrar o tema escolhido pela pessoa |

## Funcionalidades

- **Apresentação** com foto, nome, curso e links para GitHub, LinkedIn e Instagram.
- **Tema claro e escuro**, com botão no menu. A escolha é salva e, na primeira visita, segue a preferência do sistema operacional.
- **Menu fixo de navegação** com rolagem suave até cada seção.
- **Versículo do dia**, que muda automaticamente a cada dia, com botão para ver outro.
- **Seção "Sobre minha vida"** com local de trabalho, sonhos e atividades no tempo livre.
- **Lista de canais do YouTube** favoritos.
- **Tabela de tecnologias com busca**, filtrando em tempo real por tecnologia ou por uso.
- **Bloco de código** com o "olá mundo" em C.
- **Layout responsivo**, com menu hambúrguer em telas pequenas.

## Como foi implementado

### 1. Componentização

A página inteira foi dividida em componentes pequenos, cada um com uma responsabilidade. O `App.jsx` apenas os organiza:

```jsx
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
```

O componente `Secao` encapsula o "card" branco com sombra que se repetia no HTML original. Os demais componentes o usam como casca e recebem o conteúdo por `children`.

### 2. Dados separados da interface

Listas que antes eram escritas à mão no HTML agora são arrays em `src/data/`:

- `canais.js`: nome e URL dos canais do YouTube
- `tecnologias.js`: tecnologia e seu uso
- `redes.js`: redes sociais exibidas na apresentação
- `versiculos.js`: versículos usados na seção do dia

Os componentes percorrem esses arrays com `.map()` e usam a propriedade `key` para identificar cada item:

```jsx
{canais.map((canal) => (
  <li key={canal.url}>
    <a href={canal.url} target="_blank" rel="noreferrer">{canal.nome}</a>
  </li>
))}
```

Para adicionar um canal ou uma tecnologia, basta incluir uma linha no array, sem mexer nos componentes.

### 3. Tema claro e escuro

Implementado em três partes:

**a) Variáveis CSS.** Todas as cores estão em variáveis no `:root`. Um segundo bloco redefine as mesmas variáveis quando o elemento `<html>` tem o atributo `data-tema="escuro"`:

```css
:root { --fundo: #f5f7fb; --card: #ffffff; /* ... */ }
:root[data-tema='escuro'] { --fundo: #11151c; --card: #1a2029; /* ... */ }
```

**b) Hook customizado `useTema`.** Guarda o tema em um estado (`useState`), aplica o atributo no `<html>` e salva a escolha no `localStorage` dentro de um `useEffect`. Na primeira visita, o valor inicial vem de `prefers-color-scheme`.

**c) Botão `ToggleTema`.** Chama a função `alternar` do hook. O restante do site muda de cor apenas porque as variáveis mudam.

### 4. Filtro da tabela

O componente `TabelaTecnologias` mantém o texto da busca em um estado e filtra o array a cada renderização:

```jsx
const [busca, setBusca] = useState('')
const termo = busca.trim().toLowerCase()
const filtradas = tecnologias.filter(
  (t) => t.nome.toLowerCase().includes(termo) || t.uso.toLowerCase().includes(termo)
)
```

O campo de busca é um **componente controlado** (`value` + `onChange`). Quando nada corresponde ao termo, aparece uma mensagem orientando a tentar outra busca.

### 5. Versículo do dia

O número do dia no ano (1 a 366) é calculado com `Date` e usado como índice no array, com o operador de resto (`%`) para nunca passar do tamanho da lista:

```jsx
const indice = (diaDoAno() + deslocamento) % versiculos.length
```

Por depender da data, o versículo muda sozinho a cada dia, sem API e sem servidor. O estado `deslocamento` começa em 0 e aumenta a cada clique em "Ver outro versículo". A tradução usada aparece ao lado da referência, e é definida na constante `traducao`.

### 6. Menu de navegação e rolagem suave

Os links do menu são âncoras (`<a href="#sobre">`) que apontam para o `id` de cada seção. A rolagem suave vem do CSS:

```css
html { scroll-behavior: smooth; scroll-padding-top: 70px; }
```

O `scroll-padding-top` impede que o menu fixo cubra o título da seção de destino. A animação é desativada para quem prefere movimento reduzido (`prefers-reduced-motion`).

### 7. Responsividade

- Os cards usam `width` em porcentagem com `max-width`, adaptando-se a qualquer tela.
- Em telas de até **700px**, uma media query esconde a lista de links e mostra o botão hambúrguer.
- O componente `Navbar` controla o menu com o estado `aberto`, que adiciona a classe `aberto` ao cabeçalho. O menu fecha ao clicar em um link ou ao apertar `Esc` (um `useEffect` registra e remove o evento de teclado).
- O botão tem `aria-expanded` e `aria-controls` para leitores de tela.
- A tabela fica dentro de um contêiner com `overflow-x: auto`, rolando na horizontal se não couber.

### 8. Acessibilidade

- HTML semântico: `header`, `nav`, `main`, `section`, `figure`, `figcaption`, `blockquote`.
- Indicador visível de foco no teclado (`:focus-visible`).
- Rótulo oculto visualmente no campo de busca (`visualmente-oculto`).
- Ícones decorativos com `aria-hidden` e texto ao lado.
- Atributos `alt` em todas as imagens e `title` nas abreviações (`<abbr>`).

### 9. Imagens e caminhos

As imagens ficam em `public/imagens/` e são referenciadas com `import.meta.env.BASE_URL`, o que as mantém funcionando mesmo se o site for publicado em uma subpasta (como no GitHub Pages). O `vite.config.js` define `base: './'` pelo mesmo motivo.

## Estrutura de pastas

```
meu-site/
├── public/
│   └── imagens/               # perfil.jpg, inside_sistemas_logo.jpeg, ...
├── src/
│   ├── components/
│   │   ├── Apresentacao.jsx   # foto, nome, curso e redes sociais
│   │   ├── BlocoCodigo.jsx    # exemplo "olá mundo" em C
│   │   ├── ListaCanais.jsx    # canais do YouTube
│   │   ├── Navbar.jsx         # menu fixo e menu hambúrguer
│   │   ├── Secao.jsx          # card reutilizável
│   │   ├── SobreMim.jsx       # trabalho, sonhos e tempo livre
│   │   ├── TabelaTecnologias.jsx  # tabela com busca
│   │   ├── ToggleTema.jsx     # botão de tema claro/escuro
│   │   └── VersiculoDia.jsx   # versículo que muda por dia
│   ├── data/
│   │   ├── canais.js
│   │   ├── redes.js
│   │   ├── tecnologias.js
│   │   └── versiculos.js
│   ├── hooks/
│   │   └── useTema.js         # hook customizado do tema
│   ├── App.jsx
│   ├── main.jsx               # ponto de entrada
│   └── style.css              # estilos e variáveis de tema
├── index.html
├── package.json
└── vite.config.js
```

## Como rodar o projeto

Pré-requisito: [Node.js](https://nodejs.org/) instalado (versão 18 ou superior).

```bash
# 1. clonar o repositório
git clone https://github.com/Felpsgs775/NOME-DO-REPOSITORIO.git
cd NOME-DO-REPOSITORIO

# 2. instalar as dependências
npm install

# 3. rodar em modo de desenvolvimento
npm run dev
```

Depois, abra `http://localhost:5173` no navegador.

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática |
| `npm run build` | Gera a versão otimizada para publicação na pasta `dist/` |
| `npm run preview` | Serve a pasta `dist/` localmente para testar o build |

## Como personalizar

| Quero... | Edite |
|---|---|
| Adicionar ou remover canais do YouTube | `src/data/canais.js` |
| Incluir tecnologias na tabela | `src/data/tecnologias.js` |
| Trocar links de redes sociais | `src/data/redes.js` |
| Trocar ou incluir versículos | `src/data/versiculos.js` (e a constante `traducao`) |
| Mudar cores dos temas | variáveis no início de `src/style.css` |
| Alterar textos de apresentação | `src/components/Apresentacao.jsx` e `SobreMim.jsx` |

## Conceitos de React aplicados

- Componentes funcionais e composição (`children`)
- Props
- Renderização de listas com `.map()` e `key`
- Renderização condicional (mensagem de busca vazia, menu aberto/fechado)
- Estado com `useState` (busca, tema, menu, deslocamento do versículo)
- Efeitos colaterais com `useEffect` (aplicar tema, `localStorage`, evento de teclado)
- Hook customizado (`useTema`)
- Componentes controlados (campo de busca)
- Eventos (`onClick`, `onChange`)

## Evolução em relação ao Front-end 1

| Antes (HTML + CSS) | Agora (React) |
|---|---|
| Uma página estática, tudo escrito à mão | Componentes reutilizáveis |
| Listas repetidas manualmente | Dados em arrays renderizados com `.map()` |
| Sem interatividade | Tema, busca, menu, versículo do dia |
| Seletor `div` global no CSS | Classes específicas e variáveis de tema |
| Sem adaptação a celulares | Layout responsivo com menu hambúrguer |
| Abrir o arquivo `.html` direto | Projeto com build e fácil de publicar |

## Autor

**Felipe**
Estudante de TSI na UTFPR

- [GitHub](https://github.com/Felpsgs775)
- [LinkedIn](https://www.linkedin.com/in/felpsgs/)
- [Instagram](https://www.instagram.com/felps_gs_)
