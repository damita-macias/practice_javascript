const prompt = require("prompt-sync")();

let vehicle = "car";
 switch (vehicle) {
    case "bike":
    console.log("Bikes are two-wheelers");
    break;
    case "car":
    console.log("Some cars are 4x4")
    case "truck":
        console.log("Trucks can carry heavy loads")
        break;
        default:
            console.log("unknown vehicle.")

 }

 let x = 5;
 if (x > 1 && x < 10){
    console.log("x is between 1 and 10");
 } else {
    console.log("x is not between 1 and 10")
 }