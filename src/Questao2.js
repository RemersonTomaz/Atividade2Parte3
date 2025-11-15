const texto = "JavaScript é uma linguagem de programação. JavaScript é versátil e JavaScript é poderoso.";

function analisarTexto(texto) {
  const semPontuacao = texto.replace(/[.,;:!?]/g, " ");
  const partes = semPontuacao.split(/\s+/).filter(p => p.length > 0);

  const totalPalavras = partes.length;
  const contagem = {};
  let somaTamanho = 0;

  for (let i = 0; i < partes.length; i++) {
    const palavra = partes[i];
    somaTamanho += palavra.length;
    if (contagem[palavra]) {
      contagem[palavra] = contagem[palavra] + 1;
    } else {
      contagem[palavra] = 1;
    }
  }

  const frequenciaPalavras = [];
  for (let chave in contagem) {
    frequenciaPalavras.push({
      palavra: chave,
      frequencia: contagem[chave]
    });
  }

  let tamanhoMedioPalavras = 0;
  if (totalPalavras > 0) {
    tamanhoMedioPalavras = somaTamanho / totalPalavras;
  }

  return {
    totalPalavras: totalPalavras,
    frequenciaPalavras: frequenciaPalavras,
    tamanhoMedioPalavras: tamanhoMedioPalavras
  };
}

console.log(analisarTexto(texto));