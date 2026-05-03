
function getCategory(bmi) {
    if (bmi < 18.5) return { text: "Underweight", color: "blue" };
    if (bmi < 24.9) return { text: "Normal", color: "green" };
    if (bmi < 29.9) return { text: "Overweight", color: "orange" };
    return { text: "Obese", color: "red" };
}

function calculateBMI() {
    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);

    if (!height || !weight) {
        alert("Please enter valid height and weight!");
        return;
    }

    let bmi = weight / ((height / 100) ** 2);
    bmi = bmi.toFixed(2);

    let result = getCategory(bmi);

    let bmiValueEl = document.getElementById("bmiValue");
    let bmiCategoryEl = document.getElementById("bmiCategory");

    bmiValueEl.innerText = `BMI: ${bmi}`;
    bmiCategoryEl.innerText = `Category: ${result.text}`;
    bmiCategoryEl.style.color = result.color;
}


