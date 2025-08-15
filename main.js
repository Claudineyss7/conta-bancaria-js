class car {
    marca;
    cor;
    ano;

    constructor(marca, cor, ano) {
        this.marca = marca;
        this.cor = cor;
        this.ano = ano;
    }

    descrever() {
        console.log(`seu carro é ${this.marca} de cor ${this.cor} de ano ${this.ano}`)
    }
}

const uno = new car('fiat', 'preto', 1998)
uno.ano = 2025;
uno.cor = 'vermelho'
uno.descrever();