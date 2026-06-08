let num1 = 100;
let num2 = 43;

if (num1 % 2 === 0 && num2 % 2 === 1) {
    console.log(num1 + " is an even number and " + num2 + " is an odd number");
} else if (num1 % 2 !== 0 && num2 % 2 !== 1) {
    console.log(num1 + " is an odd number and " + num2 + " is an even number");
} else if (num1 % 2 === 0 && num2 % 2 === 0) {
    console.log(`both ${num1} and ${num2} are even numbers`);
} else if (num1 % 2 !== 0 && num2 % 2 !== 0) {
    console.log(`both ${num1} and ${num2} are odd numbers`);
} else {
    console.log("I don't know");
}
