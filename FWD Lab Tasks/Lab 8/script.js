demoHoisting();

function demoHoisting() {
    console.log("Hoisting works: Function declaration called before definition.");
}

var expressionTest = function() {
    console.log("This is a function expression.");
};

function welcomeBtn() {
    alert("Welcome to my interactive portfolio!");
}

document.getElementById("quizBtn").onclick = function() {
    var m1 = parseInt(prompt("Enter marks for Subject 1:"));
    var m2 = parseInt(prompt("Enter marks for Subject 2:"));
    var m3 = parseInt(prompt("Enter marks for Subject 3:"));
    
    var total = m1 + m2 + m3;
    var average = total / 3;
    
    alert("Total Marks: " + total + "\nAverage: " + average);
};

function getSkills() {
    var count = prompt("How many skills do you want to enter?");
    var skillsArray = [];
    
    for (var i = 0; i < count; i++) {
        var skill = prompt("Enter skill name:");
        skillsArray.push(skill);
    }
    
    alert("Your skills are: " + skillsArray);
}

function checkGrade() {
    var score = prompt("Enter your score:");
    
    if (score >= 90) {
        alert("Excellent");
    } else if (score >= 75) {
        alert("Good");
    } else if (score >= 50) {
        alert("Average");
    } else {
        alert("Poor");
    }
}