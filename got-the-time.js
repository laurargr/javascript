function printPrettyDate (dateParam) {
    if (dateParam === undefined) {
        return null;
    }

    const toDate = new Date(dateParam);

    const dayNumber = toDate.getDay()
    const weekday = {
        "1": "Monday",
        "2": "Tuesday",
        "3": "Wednesday",
        "4": "Thursday",
        "5": "Friday",
        "6": "Saturday",
        "7": "Sunday"
    };

    const monthNumber = toDate.getMonth();
    const month = {
        "0": "January",
        "1": "February",
        "2": "March",
        "3": "April",
        "4": "May",
        "5": "June",
        "6": "July",
        "7": "August",
        "8": "September",
        "9": "October",
        "10": "November",
        "11": "December"
    };

    const day = toDate.getDate();
    const year = toDate.getFullYear();



    console.log("Today is " + weekday[dayNumber] + ", " + month[monthNumber] + " " + day + ", " + year + ", and the time is " + toDate.toLocaleTimeString([], {"hour": "2-digit", "minute": "2-digit", "second": "2-digit"}) + ".");
}

printPrettyDate(new Date())
