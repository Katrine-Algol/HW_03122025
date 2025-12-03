class LightBulb {
    constructor(brand, power) {
        this.brand = brand;
        this.power = power;
        this.on = false;
    }

    turnOn() {
        this.on = true;
        console.log(`Лампочка ${this.brand} включена`);
    }

    turnOff() {
        this.on = false;
        console.log(`Лампочка ${this.brand} выключена`);
    }

    getInfo() {
        return `Лампочка ${this.brand}, ${this.power}Вт`;
    }
}

class E27LightBulb extends LightBulb {
    constructor(brand, power) {
        super(brand, power);

        this.base = 'E27';
    }

    getInfo() {
        return `Лампочка ${this.brand}, ${this.power}Вт, цоколь: ${this.base}`;
    }
}

let bulb = new E27LightBulb('Osram', 10),
    bulb2 = new E27LightBulb('Xiaomi', 7);
console.log(bulb);
console.log(bulb2);