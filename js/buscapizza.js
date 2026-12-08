var nome
alert("Bem vindo/a a melhor pizzaria da região! Antes de iniciar seu pedido gostariamos de saber seu nome.")
nome=prompt ("Qual seu nome?")

var tamanho
var valorTamanho
alert("Aqui estão os valores respectivos de cada tamanho de nossas pizzas:")
tamanho=parseInt(prompt("Digite o número que corresponte o tamanho de pizza que deseja. Sendo 1 para Pequena-R$ 30,00; 2 pra Média-R$ 45,00; 3 para Grande-R$ 60,00; 4 para Família-R$ 80,00 "))
switch(tamanho)
{
    case 1:
        {
            valorTamanho = 30
            alert("Você escolheu a pizza Pequena-R$ 30,00 ")
            break
        }
    case 2:
        {
            valorTamanho = 45
            alert("Você escolheu a pizza Média-R$ 45,00")
            break
        }
    case 3:
        {
             valorTamanho = 60
            alert("Você escolheu a pizza Grande-R$ 60,00 ")
            break
        }
    case 4:
        {
            valorTamanho = 80
            alert("Você escolheu a pizza Família-R$ 80,00 ")
            break
        }
    default:
        {
            alert("Opção inválida")
            break
        }    

}

var sabor 
var acrescimoSabor
alert("Aqui estão os valores respectivos de cada sabor disponível de nossas pizzas:")
sabor=parseInt(prompt("Digite o número que corresponte o sabor que deseja. Sendo 1 para Mussarela-R$ 0,00; 2 pra Calabresa-R$ 0,00; 3 para Frango com catupiry-R$ 5,00; 4 para Portuguesa-R$ 8,00 "))
switch(sabor)
{
    case 1:
        {
            acrescimoSabor = 0
            alert("Você escolheu Mussarela-R$ 0,00 ")
            break
        }
    case 2:
        {
            acrescimoSabor = 0
            alert("Você escolheu Calabresa-R$ 0,00")
            break
        }
    case 3:
        {
           acrescimoSabor = 5
            alert("Você escolheu Frango com catupiry-R$ 5,00 ")
            break
        }
    case 4:
        {
            acrescimoSabor = 8
            alert("Você escolheu Portuguesa-R$ 8,00")
            break
        }
    default:
        {
            alert("Opção inválida")
            break
        }  
}

var total = valorTamanho + acrescimoSabor
alert("O valor  da pizza é R$" +total.toFixed(2))
        
var borda = confirm("Deseja borda recheada por R$ 10,00?")

if (borda == true) {
    total += 10;
} else {
    alert("Sem borda recheada.")
}

var refrigerante = confirm("Deseja refrigerante por R$ 8,00?")

if (refrigerante == true) {
    total += 8;
} else {
    alert("Sem refrigerante.")
}

var entrega
entrega = parseInt(prompt("Escolha a forma de recebimento: 1 - Entrega; 2 - Retirada na loja"))

var endereco = "Retirada na loja"

if (entrega == 1)
{
    total = total + 7
    alert("Você escolheu a entrega. Taxa de R$ 7,00.")
    endereco = prompt("Digite seu endereço completo:")
}
else if (entrega == 2)
{
    alert("Você escolheu retirar sua pizza na loja. Sem taxas.")
}
var subtotal = total
var pagamento

pagamento = parseInt(prompt("Escolha a forma de pagamento: 1 - PIX: 10% de desconto.; 2 - Dinheiro: 5% de desconto.; 3 - Cartão de débito: sem alteração.; 4 - Cartão de crédito: 3% de acréscimo."))

switch(pagamento)
{
    case 1:
    {
        total = subtotal - (subtotal * 10 / 100)
        alert("Pagamento por PIX")
        break
    }

    case 2:
    {
        total = subtotal - (subtotal * 5 / 100)
        alert("Pagamento em dinheiro")
        break
    }

    case 3:
    {
        total = subtotal
        alert("Pagamento com cartão de débito")
        break
    }

    case 4:
    {
        total = subtotal + (subtotal * 3 / 100)
        alert("Pagamento com cartão de crédito")
        break
    }
}

alert("RESUMO DO PEDIDO" +
"\nCliente: " + nome +
"\nTamanho da pizza: " + tamanho +
"\nSabor: " + sabor +
"\nBorda recheada: " + borda +
"\nRefrigerante: " + refrigerante +
"\nForma de recebimento: " + entrega +
"\nEndereço: " + endereco +
"\nForma de pagamento: " + pagamento +
"\nSubtotal: R$ " + subtotal.toFixed(2) +
"\nTotal a pagar: R$ " + total.toFixed(2))

var confirmar = confirm("Deseja confirmar seu pedido?")

if (confirmar == true)
{
    alert("Pedido realizado com sucesso! Obrigado pela preferência, " + nome)
}
else
{
    alert("Pedido cancelado.")
}