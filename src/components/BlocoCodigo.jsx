import Secao from './Secao.jsx'

const codigo = `#include <stdio.h>

int main()
{
    printf("olá mundo");
    return 0;
}`

export default function BlocoCodigo() {
  return (
    <Secao id="codigo">
      <h3>E é assim que se escreve "olá mundo" em linguagem C</h3>
      <pre>
        <code>{codigo}</code>
      </pre>
    </Secao>
  )
}
