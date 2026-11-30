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