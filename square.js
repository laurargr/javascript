import {Rectangle} from './rectangle.js'

class Square extends Rectangle {
    constructor(side) {
        super(side, side);
    }
}
const s = new Square(4)

const rec1= new Rectangle(5, 3);

console.log(rec1.area())
console.log(rec1.perimeter())
console.log(s.area())