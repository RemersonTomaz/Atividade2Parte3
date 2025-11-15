const dadosSensiveis = {
  usuarios: [
    {
      cpf: "123.456.789-00",
      cartaoCredito: "5555-6666-7777-8888",
      telefone: "(11) 99999-9999",
      nome: "Fulano de Tal"
    }
  ],
  metadata: {
    ip: "192.168.1.100",
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
  }
};

function sanitizarDados(dados) {
  for (let i = 0; i < dados.usuarios.length; i++) {
    const u = dados.usuarios[i];

    const ultimosCpf = u.cpf.slice(-2);
    u.cpf = "***.***.***-" + ultimosCpf;

    const soNumerosCartao = u.cartaoCredito.replace(/\D/g, "");
    const ultimosCartao = soNumerosCartao.slice(-4);
    u.cartaoCredito = "****-****-****-" + ultimosCartao;

    const tel = u.telefone;
    const partesTel = tel.split(" ");
    const ddd = partesTel[0];
    const finalTel = partesTel[1].split("-")[1];
    u.telefone = ddd + " *****-" + finalTel;
  }

  const tokenOriginal = dados.metadata.token;
  let novoToken = tokenOriginal;
  if (tokenOriginal.length > 10) {
    novoToken = tokenOriginal.substring(0, 10) + "...";
  }
  dados.metadata.token = novoToken;

  return dados;
}

console.log(sanitizarDados(dadosSensiveis));
