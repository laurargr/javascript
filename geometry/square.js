import {Rectangle} from './rectangle.js'

class Square extends Rectangle {
    constructor(side) {
        super(side, side);
    }
}
const square = new Square(4)

