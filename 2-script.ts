//Tuple: A tuple is nothing but a named array

console.log("*******Employee Details*********");
var empDetails1 : [string, boolean, string, any] = ["Madhu", true, "Software Engineer", 50000];
console.log("Emp Name: "+empDetails1[0]);//Madhu
console.log("hasexperienced: "+empDetails1[1]);//true
console.log("Role: "+empDetails1[2]);//Software Engineer
console.log("Salary: "+empDetails1[3]);//50000


//Destructuring: Extract the values from array or object to the variable(s) 

//Array Distructing
var [Name, hasexperienced, Role, Salary] = ["Madhu", true, "Software Engineer", 50000];
console.log("Emp Name: "+Name);//Madhu
console.log("hasexperienced: "+hasexperienced);//true
console.log("Role: "+Role);//Software Engineer
console.log("Salary: "+Salary);//50000


// console.log("*******College Details********");
// var [collegeName, NAACgrade, isAutonomous, NoOfBranches] = ["KSRMCE", 'A', true, 6];
// console.log("College Name: "+collegeName);//KSRMCE
// console.log(" NAAC Grade: "+NAACgrade); //A
// console.log("IsAutonomous: "+isAutonomous);//true
// console.log("Number Of Branches: "+NoOfBranches);//5


//Object Distructing
//Example-1
console.log("*******Student Details********");
var stuDetails = {Name: "Swapna", Course: "BTech", phNo: 9010244141};
console.log("Name: "+stuDetails.Name);//Swapna
console.log("Course: "+stuDetails.Course);//BTech
console.log("PhNo: "+stuDetails.phNo);//9010244141


var {Name, Course, phNo} = stuDetails;
console.log("Name: "+Name);//Swapna
console.log("Course: "+Course);//BTech
console.log("PhNo: "+phNo);//9010244141

//Example-2
console.log("*******College Details********");
var CollegeDetails = {Name: "KSRMCE", NAACgrade: 'A+', Loc: "KADAPA", isAutonomous: true};
var{Name, NAACgrade, Loc, isAutonomous} = CollegeDetails;
console.log("College Name: "+Name);//KSRMCE
console.log(" NAAC Grade: "+NAACgrade); //A
console.log("Location: "+Loc);//KADAPA
console.log("IsAutonomous: "+isAutonomous);//true


//object
console.log("*********Hospital1 Details**********");
var HospitalDetails1 : {Name:string, Location:string, NoOfDoctors: number} =
{
    "Name"        : "Colors",
    "Location"    : "Kadapa",
    "NoOfDoctors" : 50
}
console.log("hospital Name: "+HospitalDetails1.Name);//Colors
console.log("Location: "+HospitalDetails1.Location);//Kadapa
console.log("NoOfDoctors: "+HospitalDetails1.NoOfDoctors);//50


//optional properties (?)
console.log("*********Hospital2 Details**********");
var HospitalDetails2 : {Name:string, Location:string, NoOfDoctors?: number} =
{
    "Name"        : "Colors",
    "Location"    : "Kadapa",
}
console.log("hospital Name: "+HospitalDetails2.Name);//Colors
console.log("Location: "+HospitalDetails2.Location);//Kadapa
console.log("NoOfDoctors: "+HospitalDetails2.NoOfDoctors);//50





