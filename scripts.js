class Pagamento {
    #valor
    #tempo
    #listaDePagamentos

    constructor(valor) {
        this.#valor = valor
        this.#tempo = [30, 60, 120]
        this.#listaDePagamentos = [1.00, 1.75, 3.00]
    }

    get verValor(){
        return this.#valor
    }

    set mudarValor(novoValor){
        this.#valor = novoValor
    }

    #criarTroco(valor, preço){
        valor += preço
    }
}