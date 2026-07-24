function calculateBMI() {

    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);
    let result = document.getElementById("result");

    if (height === "" || weight === "" || isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        result.innerHTML = "Please enter valid height and weight.";
        result.style.color = "red";
        return;
    }

    let heightInMeters = height / 100;

    let bmi = weight / (heightInMeters * heightInMeters);

    let status = "";

    if (bmi < 18.5) {
        status = "Underweight";
    }
    else if (bmi < 25) {
        status = "Normal Weight";
    }
    else if (bmi < 30) {
        status = "Overweight";
    }
    else {
        status = "Obese";
    }

    result.style.color = "green";
    result.innerHTML = `
        Your BMI is <strong>${bmi.toFixed(2)}</strong><br>
        Category: <strong>${status}</strong>
    `;
}