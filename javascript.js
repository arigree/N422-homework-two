function calculateValues(num1, num2, callback){
    const addition = num1 + num2;
    const subtraction = num1 - num2;
    const multiplication = num1 * num2;
    const division = num1 / num2;

    return callback([addition, subtraction, multiplication, division]);
}

function findAverage(values){
    let total = 0;
    for (let v of values){
        total += v;
    }
    return total / values.length;
}

const number1 = 12;
const number2 = 4;

const results = calculateValues(number1, number2, (values) => {
    const avg = findAverage(values);
    return {values, avg};
});

const body = document.querySelector("body");

const p1 = document.createElement("p");
p1.textContent = `Numbers Chosen: ${number1} ${number2}`;
body.appendChild(p1);

const total = results.values.reduce((a,b) => a + b, 0);
const p2 = document.createElement("p");
p2.textContent = `Total: ${total}`;
body.appendChild(p2);

const p3 = document.createElement("p");
p3.textContent = `Average: ${results.avg}`;
body.appendChild(p3);
