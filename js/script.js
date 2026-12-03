
function calculateBMI() {

    let weight = document.getElementById("weight").value;

    let height = document.getElementById("height").value;

    height = height / 100;

    let bmi = weight / (height * height);

    let result = document.getElementById("result");

    if (bmi < 18.5) {
        result.innerText = "BMI: " + bmi.toFixed(2) + " - Underweight";
    }
    else if (bmi < 25) {
        result.innerText = "BMI: " + bmi.toFixed(2) + " - Normal";
    }
    else if (bmi < 30) {
        result.innerText = "BMI: " + bmi.toFixed(2) + " - Overweight";
    }
    else {
        result.innerText = "BMI: " + bmi.toFixed(2) + " - Obese";
    }

}
