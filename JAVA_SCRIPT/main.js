
import { buscarCEP } from "./api.js";

const campoCep = document.querySelector("#cep");
const resultado = document.querySelector("#resultado");
const formulario = document.querySelector("#formulario");
const botao = document.querySelector("#formulario button");

formulario.addEventListener("submit", async (evento) => {
 
    evento.preventDefault();

    const cep = campoCep.value.trim();

    if(cep === ""){
        resultado.textContent = "Digite um CEP!";
        return;
    }

    botao.disabled = true;

    resultado.textContent = "Consultando CEP...";

    try{

        await new Promise(resolve => setTimeout(resolve, 1000));

        const endereco = await buscarCEP(cep);

        resultado.replaceChildren();

        const titulo1 = document.createElement("h3");
        titulo1.textContent = "Endereço encontrado!";
        resultado.appendChild(titulo1);
            
        const informacoes = [
            `CEP: ${endereco.cep}`,
            `Logradouro: ${endereco.logradouro}`,
            `Bairro: ${endereco.bairro}`,
            `Cidade: ${endereco.localidade}`,
            `Estado: ${endereco.estado}`
        ];

        for (const informacao of informacoes) {

            const paragrafo = document.createElement("p");

            paragrafo.textContent = informacao;
 
           resultado.appendChild(paragrafo);
        }

       
    }catch (erro){

        if (erro.message === "Failed to fetch") {
        resultado.textContent = "Não foi possível conectar. Verifique sua internet!";
        } else {
        resultado.textContent = erro.message;
        }

    }finally{
        botao.disabled = false;
    }

});


