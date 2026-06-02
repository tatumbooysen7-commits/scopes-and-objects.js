// TODO: Create a global variable called globalCount 
// TODO: Create a function that demonstrates local scope 
// TODO: Create a function that tries to modify both variables 
// TODO: Create a Student constructor function 
// TODO: Create several student instances 
// TODO: Create an object literal with nested properties 

// 1. 
let globalCount = 0;

//2.
function demonstratesLocalScope(){
    let localCount =10;
    console.log("Inside local scope:", localCount);
}

//3
function modifyVariables(){
    GlobalCount += 1; // tThis modifies the global variable

    // Modifies the localCount outside of its scope will throw a ReferenceError
  // localCount += 1; 
}

//4.
function student(name, age, grade){
    this.name = name;
    this.age = age;
    this.grade = grade;
}

//5.
const student1 = new student("Sam", 25, "A");
const student2 = new student("Dean", 27, "B+");
const student3 = new student("Clark", 12, "C");

//6.
const academyData = {
    academyName: "Life Choices",
    location: {
        city:"Cape Town",
        country: "South Africa"
    },
    departments:["Computer Science", "Solar Engineering", "Sales"]
};

//modify and testing the log
modifyVariables();
consolelog("Global count after modification:", globalCount);