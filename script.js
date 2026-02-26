function calculateBMR() {

    let age = document.getElementById("age").value;
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;
    let gender = document.getElementById("gender").value;

    if (age === "" || weight === "" || height === "") {
        document.getElementById("result").innerText =
            "Please fill all fields!";
        return;
    }

    let bmr;

    // Mifflin-St Jeor Formula
    if (gender === "male") {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    document.getElementById("result").innerText =
        "Your BMR is " + Math.round(bmr) + " calories/day";

    }