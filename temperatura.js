class Temperatura {
    #temperatura = 0;

    get celsius() {
        return this.#temperatura;
    }

    set celsius(novaTemp) {
        if (!isNaN(novaTemp)) {
            this.#temperatura = novaTemp;
        }
    }

    get kelvin() {
        return this.#temperatura + 273.15;
    }

    set kelvin(novaTemp) {
        if (!isNaN(novaTemp)) {
            this.#temperatura = novaTemp - 273.15;
        }
    }

    get fahrenheint() {
        return this.#temperatura * 1.8 + 32;
    }

    set fahrenheint(novaTemp) {
        if (!isNaN(novaTemp)) {
            this.#temperatura = (novaTemp - 32) / 1.8;
        }
    }
}
