function startInteraction() {
    alert("Welcome to JavaScript Lab");
    
    var studentName = prompt("Enter your name:");
    var branch = prompt("Enter your course/branch:");
    
    var keepGoing = confirm("Do you want to continue?");
    
    if (keepGoing == true) {
        alert("Hello " + studentName + ", welcome to " + branch + ". You are ready for the lab.");
    } else {
        alert("Goodbye " + studentName + ".");
    }
}

function studentCheck() {
    var marks = prompt("Enter your marks out of 100:");
    
    if (marks >= 90) {
        alert("Excellent");
    } else if (marks >= 75) {
        alert("Very Good");
    } else if (marks >= 50) {
        alert("Pass");
    } else {
        alert("Need Improvement");
    }
}

function repeatMessage() {
    var times = prompt("How many times do you want the welcome message to appear?");
    
    for (var i = 0; i < times; i++) {
        alert("Welcome!");
    }
}

function checkOddEven() {
    var number = prompt("Enter a number:");
    
    if (number % 2 == 0) {
        alert("The number is even");
    } else {
        alert("The number is odd");
    }
}