function checkDaysOfWeek(dayNumber){
    let day;

    switch (dayNumber) {
            case 0:
            day = "Sunday";
            break;
            case 1:
            day = "Monday";
            break;
            case 2:
            day = "Tuesday";
            break;
            case 3:
            day = "Wednesday";
            break;
            case 4:
            day = "Thursday";
            break;
            case 5:
            day = "Friday";
            break;
            case 6:
            day = "Saturday";
            break;
    
        default:
            console.log("Invalid day");
            break;
    }
    return day;
}

console.log(checkDaysOfWeek(0));
console.log(checkDaysOfWeek(6));
console.log(checkDaysOfWeek(10));

let browser = "chrome";
switch (browser) {
    case "chrome":
        console.log("launch chrome");
        // break;
    case "firefox":
        console.log("launch firefox");
        // break;
    case "edge":
        console.log("launch edge");
        // break;

    default:
        console.log("pls write the right browser",  browser);
        // break;
}

//Multiple Fall-Throughs Example
//In this example, multiple cases fall through until a break; is encountered.
//Grouping Cases with Same Output:
//If multiple cases should execute the same code, intentional fall-through avoids code duplication.

let statusCode = 404;

switch (statusCode) {
    case 200:
    case 201:
        console.log("Success!");
        break;
    case 400:
    case 401:
    case 403:
        console.log("Client error!");
        break;
    case 404:
        console.log("Not Found!");
        break;
    case 500:
    case 502:
    case 503:
        console.log("Server error!");
        break;
    default:
        console.log("Unknown status");
}

//Groups similar status codes (e.g., all 4xx errors as "Client error").
//Avoids repeating logic for each case.