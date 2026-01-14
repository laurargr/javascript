export class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.heigth = height;
    }
    area() {
        return this.width * this.heigth;
    }
    perimeter (){
        return 2 * (this.heigth + this.width)
    }
}

export const rectangle= new Rectangle(5, 3);

console.log(rectangle.area())
console.log(rectangle.perimeter())
