
// Chapter 29 - Converting Numbers to Strings

var number = 100;

var text = number.toString();

console.log(text);

console.log(typeof text);


// Chapter 30 - Controlling the Length of Decimals

var price = 12.56789;

var newPrice = price.toFixed(2);

console.log(newPrice);


// Chapter 31 - Getting the Current Date and Time

var rightNow = new Date();

console.log(rightNow);


// Chapter 32 - Extracting Parts of the Date and Time

var today = new Date();

console.log(today.getFullYear());

console.log(today.getMonth() + 1);

console.log(today.getDate());

console.log(today.getDay());


// Chapter 33 - Specifying a Date and Time

var birthday = new Date("2008-05-15");

console.log(birthday);


// Chapter 34 - Changing Elements of a Date and Time

var today = new Date();

today.setFullYear(2027);

today.setMonth(0);

today.setDate(1);

console.log(today);


// Chapter 35 - Functions

function greet() {

    console.log("Assalam-o-Alaikum");

}

greet();


// Chapter 36 - Functions: Passing Them Data

function greet(userName) {

    console.log("Hello " + userName);

}

greet("Ali");

greet("Ahmed");


// Chapter 37 - Functions: Passing Data Back from Them

function addNumbers(num1, num2) {

    var total = num1 + num2;

    return total;

}

var answer = addNumbers(10, 5);

console.log(answer);


// Chapter 38 - Functions: Local vs Global Variables

var schoolName = "ABC School";

function showStudent() {

    var studentName = "Ali";

    console.log(studentName);

    console.log(schoolName);

}

showStudent();


// Chapter 39 - switch Statements

var day = 2;

switch (day) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    default:
        console.log("Another day");

}


// Chapter 40 - while Loops

var i = 1;

while (i <= 5) {

    console.log(i);

    i++;

}


// Chapter 41 - do...while Loops

var i = 1;

do {

    console.log(i);

    i++;

} while (i <= 5);
