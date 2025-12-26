function convertTemp() {
    let temp = document.getElementById("tempInput").value;
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("result");

    if (temp === "") {
        result.innerHTML = "Please enter a temperature value";
        return;
    }

    let converted;

    if (unit === "c") {
        converted = (temp * 9/5) + 32;
        result.innerHTML = converted.toFixed(2) + " °F";
    } else {
        converted = (temp - 32) * 5/9;
        result.innerHTML = converted.toFixed(2) + " °C";
    }
}

