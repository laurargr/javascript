export class Triangle {
    constructor(sideA, sideB, sideC) {
        this.sideA = sideA;
        this.sideB = sideB;
        this.sideC = sideC;
    }

    area () {
        const s = (this.sideA + this.sideB + this.sideC) / 2;
        const calc = s * (s - this.sideA) * (s - this.sideB) * (s - this.sideC);
        return Math.sqrt(calc);
    }

    perimeter() {
        return this.sideA + this.sideB + this.sideC;
    }
}

export const triangle = new Triangle(3, 4, 5);
console.log(triangle.area())
console.log(triangle.perimeter())