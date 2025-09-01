const conteudo_visor_da_calculadora = document.querySelector("#conteudo_visor_da_calculadora");
const numeros_disponiveis = [...document.querySelectorAll(".numero_disponivel")];
const operacoes_disponiveis = [...document.querySelectorAll(".operacao_disponivel")];

numeros_disponiveis.map((numero_disponivel) => {
    numero_disponivel.addEventListener("click", () => {
        conteudo_visor_da_calculadora.textContent += numero_disponivel.textContent;
    })
})