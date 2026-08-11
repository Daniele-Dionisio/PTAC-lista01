
import { useState } from 'react'

function App() {
  const [produtos] = useState(
    [{ id: 1, nome: 'Caneta', preco: 2.5 },
     { id: 2, nome: 'Caderno', preco: 25 },
     { id: 3, nome: 'Lápis', preco: 1.2 },
     { id: 4, nome: 'Tesoura', preco: 5.5 }]
    )

  // Revisão de map + filter em listas React
  return (
    <main>
      <h1>Produtos de preço menor que R$10,00</h1>
      <ul>
        {produtos
           .filter (p => p.preco < 10)
           .map(p => <li key={p.id}>{p.nome} - R$ {p.preco.toLocaleString('pt-BR', {
           minimumFractionDigits: 2
           })})
          </li>)
          }
      </ul>
    </main>
  )
}

export default App