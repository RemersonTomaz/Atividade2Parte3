const queryString = "categoria=eletronicos&preco=500&marca=samsung&avaliacao=4.5";

function parseQueryString(query) {
  const partes = query.split("&");
  const obj = {};

  for (let i = 0; i < partes.length; i++) {
    const pedaco = partes[i];
    const posIgual = pedaco.indexOf("=");
    if (posIgual === -1) continue;

    const chave = pedaco.substring(0, posIgual);
    const valorTexto = pedaco.substring(posIgual + 1);

    const numero = parseFloat(valorTexto);
    if (!isNaN(numero) && valorTexto.trim() !== "") {
      obj[chave] = numero;
    } else {
      obj[chave] = valorTexto;
    }
  }

  return obj;
}

console.log(parseQueryString(queryString));
