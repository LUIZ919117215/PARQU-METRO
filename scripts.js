class Pagamento {
    #valor
    #listaDeTempos
    #listaDePagamentos

    constructor(valor) {
        this.#valor = valor
        this.#listaDePagamentos = [1.00, 1.75, 3.00]
        this.#listaDeTempos = [30, 60, 120]
    }

    get verValor(){
        return this.#valor
    }

    set mudarValor(novoValor){
        return this.#valor = novoValor
    }

    gerarPagamento (){
        let numArrValor = this.#escolherPagamento(this.#valor)

        let OPagamento = {
            pago:this.#valor,
            tempo:this.#definirDuracao(numArrValor),
            troco:this.#criarTroco(this.#valor, this.#listaDePagamentos[numArrValor])
        }

        return OPagamento
    }

    #escolherPagamento(valor){
        let pagDoUsuario
        for ( let i = this.#listaDePagamentos.length; i >= 0; i-- ) {
            if (valor >= this.#listaDePagamentos[i]) {
                return pagDoUsuario = i
            }
        }
    }

    #definirDuracao(nuPagamento){
        let duração
        return duração = nuPagamento!==undefined ? this.#listaDeTempos[nuPagamento] : false
    }
    
    #criarTroco(valor, preço){
        return valor -= preço
    }

}

class Tela {
    #Entrada
    #Saida
    #objPagamento
    constructor(idEntrada, idSaida) {

        this.novoPagamento = new Pagamento(1.21)
        this.#objPagamento = this.novoPagamento.gerarPagamento()
        this.#Entrada = idEntrada 
        this.#Saida = idSaida
    }

    exibirResultado(){
        const objPagamento = new Pagamento(this.#coletarValor(this.#Entrada))
        this.#atualizarValor(this.#Entrada)
        this.#colocarValorNoParagrafo(objPagamento.gerarPagamento())
    }

    #coletarValor(idValor){
        return idValor = Number.parseFloat(document.getElementById(idValor).value)
    }
    
    #colocarValorNoParagrafo(oValor){
        let p = document.getElementById(this.#Saida)
        if(oValor.pago<1) return p.innerText = "Valor insuficiênte, aceitamos apenas valores acima de 1 real."
        if (oValor.tempo===false) return p.innerText = "Você precisa colocar alguma valor para alugar uma vaga."
        if (oValor.troco===0) return p.innerText =`Você pagou ${oValor.pago.toFixed(2).replace('.', ',')} reais, você terá ${oValor.tempo} min disponivel no estacionamento.`
        if (oValor.troco!==0) return  p.innerText =`Você pagou ${oValor.pago.toFixed(2).replace('.', ',')} reais, você terá ${oValor.tempo} min disponivel no estacionamento, e seu troco é ${oValor.troco.toFixed(2).replace('.', ',')}.`
    }

    #atualizarValor(input){
        return input = document.getElementById(input).value = ""
    }
}

const interfaceDoUsuario = new Tela("valorDoUsuario", "mensagemParaUsuario")
interfaceDoUsuario.exibirResultado()