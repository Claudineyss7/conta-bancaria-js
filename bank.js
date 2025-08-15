/*conta bancaria*/

class ContaBancaria {
    constructor(agencia, numero, tipo) {
        this.agencia = agencia;
        this.numero = numero;
        this.tipo = tipo;
        this.saldo = 0;
    }

    get saldo() {
        return this._saldo;
    }

    set saldo(valor) {
        this._saldo = valor;
    }

    sacar(valor) {
        if (valor > this._saldo) {
            return 'operaÇão invalida';
        }

        this._saldo = this._saldo - valor;
        return this._saldo
    }

    depositar(valor) {
        this._saldo = this._saldo + valor;
        return this._saldo;
    }
}

class ContaCorrente  extends ContaBancaria {
    constructor(agencia, numero, cartaodCredito) {
        super(agencia, numero)
        this.tipo = 'corrente';
        this._cartaodCredito = cartaodCredito;
    }

    get cartaodCredito() {
        return this._cartaodCredito;
    }

    set cartaodCredito(valor) {
        this._cartaodCredito = valor;
    }
}

class ContaPoupanca extends ContaBancaria  {
    constructor(agencia, numero) {
        super(agencia, numero)
        this.tipo = 'poupança';

    }
}

class ContaUniversitaria extends ContaBancaria  {
    constructor(agencia, numero) {
        super(agencia, numero)
        this.tipo = 'universitaria';

    }

    sacar(valor) {
        if (valor > 500) {
            return 'operação invalida'
        }

        this._saldo = this._saldo - valor
    }
}
