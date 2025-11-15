const usuariosJSON = `[
 {"nome": " carlos silva ", "email": "CARLOS@EMAIL.COM", "idade": "25"},
 {"nome": "MARIA", "email": "maria@email.com", "idade": "30"},
 {"nome": "João Santos", "email": "joao@email.com", "idade": "17"}
]`;

function normalizarUsuarios(json) {
  const lista = JSON.parse(json);
  const saida = [];

  function arrumarNome(nome) {
    const limpo = nome.trim().toLowerCase();
    const partes = limpo.split(" ").filter(p => p.length > 0);
    const partesArrumadas = [];

    for (let i = 0; i < partes.length; i++) {
      const pedaco = partes[i];
      const novo = pedaco.charAt(0).toUpperCase() + pedaco.slice(1);
      partesArrumadas.push(novo);
    }

    return partesArrumadas.join(" ");
  }

  function emailValido(email) {
    const regra = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regra.test(email);
  }

  for (let i = 0; i < lista.length; i++) {
    const u = lista[i];

    const nomeNovo = arrumarNome(u.nome);
    const emailNovo = u.email.toLowerCase();
    const idadeNumero = Number(u.idade);
    const maiorDeIdade = idadeNumero >= 18;
    const valido = emailValido(emailNovo);

    saida.push({
      nome: nomeNovo,
      email: emailNovo,
      idade: idadeNumero,
      maiorDeIdade: maiorDeIdade,
      emailValido: valido
    });
  }

  return saida;
}

console.log(normalizarUsuarios(usuariosJSON));
