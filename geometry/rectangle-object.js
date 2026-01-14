export const rectObj = {
    width: 50,
    height: 30,
    area : function (width, heigth) {
        return (this.width * this.height);
    },
    parameters : function (width, heigth) {
      return  2 * (this.width + this.height)
    }

}

console.log(rectObj.area())
console.log(rectObj.parameters())

rectObj.width = 10;
rectObj.height = 10;
console.log(rectObj.area())
console.log(rectObj.parameters())