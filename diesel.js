function disel(str) {
    const resultJ = {
        totalFine : 0,
        cars : []
    }
    const parsed = JSON.parse(str);

    parsed.forEach(arr => {
        const car = {
            reg : arr[2],
            year : arr[3],
            fuel : arr[4],
            fine : 0
        }
        if (car.fuel === "diesel" && car.year < 2000) {
            car.fine = 20;
        } else if (car.year < 2000) {
            car.fine = 20;
        } else if (car.fuel === "diesel" && car.year < 2015) {
            car.fine = 10;
        }
        resultJ.totalFine += car.fine
        resultJ.cars.push(car)
    })
    return JSON.stringify(resultJ);
}
const carData = '[["Toyota", "Camry", "ABC123", 2014, "diesel"], ["Ford", "Focus", "XYZ456", 1999, "petrol"]]'

console.log(disel(carData))