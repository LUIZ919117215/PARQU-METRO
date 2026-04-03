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
        this.#valor = novoValor
    }

    #criarTroco(valor, preço){
        return valor += preço
    }

    #escolherPagamento(valor){
        let pagDoUsuario
        for ( let i = this.#listaDePagamentos.length; i >= 0; i-- ) {
            if (valor >= this.#listaDePagamentos[i]) {
                return pagDoUsuario = i
            }
        }
    }
}