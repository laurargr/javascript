function calculateFines(data) {
    // Parse the stringified JSON
    const cars = JSON.parse(data);

    let totalFines = 0;

    const finedCars = cars
        .map(car => {
            const reg = car[2];
            const year = car[3];
            const fuel = car[4];

            let fine = 0;

            // Rule 1: registered before 2000 → €20
            if (year < 2000) {
                fine = 20;
            }

            // Rule 2: diesel before 2015 → €10
            if (fuel === "diesel" && year < 2015) {
                fine = Math.max(fine, 10);
            }

            // Only return cars that receive a fine
            if (fine > 0) {
                totalFines += fine;
                return { reg, year, fuel, fine };
            }

            return null;
        })
        .filter(Boolean); // remove nulls

    // Return stringified JSON
    return JSON.stringify({
        totalFines,
        cars: finedCars
    });
}

const carData = '[["Toyota", "Camry", "ABC123", 2014, "diesel"], ["Ford", "Focus", "XYZ456", 1999, "petrol"]]'

console.log(calculateFines(carData))