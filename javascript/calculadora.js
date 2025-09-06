const conteudo_visor_da_calculadora = document.querySelector("#conteudo_visor_da_calculadora");

const numeros_disponiveis = [...document.querySelectorAll(".numero_disponivel")];

const operacoes_disponiveis = [...document.querySelectorAll(".operacao_disponivel")];

const botoes_complementares = [...document.querySelectorAll(".botao_complementar")];

let primeiro_numero, segundo_numero, operacao_escolhida;

numeros_disponiveis.map((numero_disponivel) => {
    numero_disponivel.addEventListener("click", () => {
        conteudo_visor_da_calculadora.textContent += numero_disponivel.textContent;
    })
})

operacoes_disponiveis.map((operacao_disponivel) => {
    operacao_disponivel.textContent = operacao_disponivel.textContent.trim();

    if(operacao_disponivel.textContent != "=") {
        operacao_disponivel.addEventListener("click", () => {
            primeiro_numero = parseFloat(conteudo_visor_da_calculadora.textContent.replaceAll(' ', ''));
            
            operacao_escolhida = operacao_disponivel.textContent;

            conteudo_visor_da_calculadora.textContent = "";
        })
    } else {
        operacao_disponivel.addEventListener("click", () => {
            segundo_numero = parseFloat(conteudo_visor_da_calculadora.textContent.replaceAll(' ', ''));

            if(primeiro_numero) {
                switch(operacao_escolhida) {
                    case "+":
                        conteudo_visor_da_calculadora.textContent = primeiro_numero + segundo_numero;
                    break

                    case "-":
                        conteudo_visor_da_calculadora.textContent = primeiro_numero - segundo_numero;
                    break

                    case "x":
                        conteudo_visor_da_calculadora.textContent = primeiro_numero * segundo_numero;
                    break

                    default:
                        conteudo_visor_da_calculadora.textContent = primeiro_numero / segundo_numero;
                    break
                }
            }
        })
    }
})

botoes_complementares.map((botao_complementar) => {
    botao_complementar.textContent = botao_complementar.textContent.trim();

    switch(botao_complementar.textContent) {
        case "C":
            botao_complementar.addEventListener("click", () => {
                conteudo_visor_da_calculadora.textContent = "";
            })
        break

        default:
            botao_complementar.addEventListener("click", () => {
                if(!conteudo_visor_da_calculadora.textContent.includes(".")) {
                    conteudo_visor_da_calculadora.textContent += ".";
                }
            })
        break
    }
})