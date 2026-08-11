const produtos = [{ id: 1, nome: 'Caneta', preco: 2.5 }, { id: 2, nome: 'Caderno', preco: 25 }, { id: 3, nome: 'Lápis', preco: 1.2 }]

function buscarProduto(id){
   return new Promise ((resolve) => {
    setTimeout (() =>{
        const produtos = [{ id: 1, nome: 'Caneta', preco: 2.5 }, { id: 2, nome: 'Caderno', preco: 25 }, { id: 3, nome: 'Lápis', preco: 1.2 }]
        resolve(produtos.find(p => p.id === id))
    }, 300)
   })
}

async function mostrarProduto(){
  const correspondente = await buscarProduto(2)
  console.log(correspondente)
}

mostrarProduto()