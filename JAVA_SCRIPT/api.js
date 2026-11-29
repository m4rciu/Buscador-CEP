
export async function buscarCEP(cep) {

    if (!/^[0-9]{8}$/.test(cep)) {
        throw new Error("Formato de CEP incorreto!");
    }

    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
        throw new Error("Falha na requisição!");
    }

    const dados = await resposta.json();

    if (dados.erro) {
        throw new Error("CEP não encontrado!");
    }

    return dados;
}
