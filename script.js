let a = 10;
let b = 5;
let c = 2;

// (a + c) - b
console.log("(a + c) - b =", (a + c) - b);

// (a * b) / c
console.log("(a * b) / c =", (a * b) / c);

console.log("Остаток a % b =", a % b);



let x = 7;

console.log("x++ + ++x =", x++ + ++x);
console.log("x-- - --x =", x-- - --x);


let result = 4 + 5;

console.log("The result is: " + result);


// a больше b и оба больше 0
console.log("a > b and both > 0:", a > b && a > 0 && b > 0);

// c меньше 10 или равно 2
console.log("c < 10 or c === 2:", c < 10 || c === 2);

// результат деления a на c не равен 5
console.log("a / c != 5:", a / c !== 5);


console.log(10 == "10"); // true

console.log(10 === "10"); // false



let x = 12;

let condition1 = (x % 2 === 0 || x % 3 === 0) && x % 6 !== 0;
console.log("Условие для x:", condition1);


// y возвращает false если больше 10 или меньше 5
let y = 8;

let condition2 = !(y > 10 || y < 5);
console.log("Условие для y:", condition2);