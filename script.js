

// assignments for items and their prices

// let itemNames = ["Shoes", "T-shirts", "Pants", "Jackets", "Sneakers"];

// let itemPrices = [1000, 1200, 1300, 1500, 2000];

// for (let i = 0; i < itemNames.length; i++) {
//     console.log("Item: " + itemNames[i] + ", Price: " + itemPrices[i]);
// }

// function calculateTotal(){
//     let total = 0;
//     for (let i = 0; i < itemPrices.length; i++) {
//         total += itemPrices[i];
//     }
//     return total;
// }

// let totalPrice = calculateTotal();

// let tax = totalPrice * 0.05; 

// let finalPrice = totalPrice + tax;

// if(finalPrice > 5000){
//     console.log("You are eligible for free shipping!");
// }
// else{
//     console.log("You need to spend " + (5000 - finalPrice) + " more to get free shipping.");
// }

// console.log("Total Price: " + totalPrice);
// console.log("Tax: " + tax);
// console.log("Final Price: " + finalPrice);


// assignment for student mark system

// let studentNames = ["Alice", "Bob", "Charlie", "David", "Eve"];

// let studentMarks = [85, 92, 78, 90, 88];

// for (let i = 0; i < studentNames.length; i++) {
//     console.log("Student: " + studentNames[i] + ", Marks: " + studentMarks[i]);
// }

// function gradeCalculator(studentMarks) {
//     if (studentMarks >= 85) {
//         return "A"; 
//     } else if (studentMarks >= 70) {
//         return "B";
//     } else if (studentMarks >= 50) {
//         return "C";
//     } else {
//         return "Fail";
//     }
// }

// if(studentMarks>= 85){
//     console.log("Eligible for Scholarship!");
// }else{
//     console.log("Not eligible for Scholarship.");
// }

// console.log("Student Grades:");
// for (let i = 0; i < studentNames.length; i++) {
//     let grade = gradeCalculator(studentMarks[i]);
//     console.log("Student: " + studentNames[i] + ", Grade: " + grade + ", Scholarship: " + (grade === "A" ? "Yes" : "No"));
// }

// assignment for contact system 

// let contactNames = ["Alice", "Bob", "Charlie", "David", "Eve"];

// let contactNumbers = ["123-456-7890", "234-567-8901", "345-678-9012", "456-789-0123", "567-890-1234"];

// let userInput = prompt("Enter a contact name to search:");

// let found = false;

// for (let i = 0; i < contactNames.length; i++) {
//     if (contactNames[i].toLowerCase() === userInput.toLowerCase()) {
//         console.log("Contact found: " + contactNames[i] + ", Number: " + contactNumbers[i]);
//         found = true;
//         break;
//     }
// }

// if (!found) {
//     console.log("Contact not found.");
// }


//assignment quiz application 

// let questions = [
//     {
//         question: "What is the capital of France?",
//         options: ["London", "Berlin", "Paris", "Madrid"],
//     },
//     {
//         question: "What is 2 + 2?",
//         options: ["3", "4", "5", "6"],
//     }
// ];

// let answers = ["Paris", "4"];

// let userAnswers = [];

// for (let i = 0; i < questions.length; i++) {
//     let userAnswer = prompt(questions[i].question + "\n" + questions[i].options.join("\n"));
//     userAnswers.push(userAnswer);
// }

// let score = 0;
// for (let i = 0; i < userAnswers.length; i++) {
//     if (userAnswers[i].toLowerCase() === answers[i].toLowerCase()) {
//         score++;
//     }   
// }

// if(score === questions.length){
//     console.log("Excellent");
// }else if(score >= questions.length / 2){
//     console.log("Good");
// }else{
//     console.log("Needs Improvement");
// }

// console.log("Your Score: " + score + "/" + questions.length);
// console.log("performance rating: " + (score === questions.length ? "Excellent" : score >= questions.length / 2 ? "Good" : "Needs Improvement"));

// assignment for number guessing game

// let randomNumber = Math.floor(Math.random() * 100) + 1;

// let attempts = 0;

// let guessedCorrectly = false;

// while (!guessedCorrectly) {

//     let userGuess = parseInt(prompt("Guess a number between 1 and 100:"));
//     attempts++; 

//     if (userGuess === randomNumber) {
//         guessedCorrectly = true;
//         alert("Congratulations! You guessed the number in " + attempts + " attempts.");
//     } else if (userGuess < randomNumber) {
//         alert("Too low! Try again.");
//     } else {
//         alert("Too high! Try again.");
//     }   

// }
