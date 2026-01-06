function printPrettyDate (dateParam) {
    if (dateParam === undefined) {
        return null;
    }

    const toDate = new Date(dateParam);

    const date = toDate.toDateString();
    const time = toDate.toTimeString();

    console.log("Today is " + date + ", and the time is " + time);
}