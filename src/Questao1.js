const produtosJSON = `{
 "itens": [
  {
   "id": 1,
   "nome": "Notebook Gamer",
   "preco": 2999.99,
   "categoria": "eletronicos",
   "tags": ["tecnologia", "computacao", "gamer"]
  },
  {
   "id": 2, 
   "nome": "Mesa Escritório",
   "preco": 450.50,
   "categoria": "moveis",
   "tags": ["escritorio", "madeira", "profissional"]
  }
 ]
}`;

function formatproduct(jsonTexto) {
  const obj = JSON.parse(jsonTexto);
  const itens = obj.itens;
  const lista = [];

  for (let i = 0; i < itens.length; i++) {
    const prod = itens[i];
    let preco = prod.preco.toFixed(2).replace(".", ",");
    let texto = prod.nome + " - R$ " + preco + " (Categoria: " + prod.categoria + ")";
    lista.push(texto);
  }

  return lista;
}

const res = formatproduct(produtosJSON);
console.log(res);
