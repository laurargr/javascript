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

