//Ts <-------Js + features

var studentName:string = "Swapna"; //string
var studentName = "Swapna Reddy";

const CollegeName:string = "KSRMCE";//string

const studentId:number = 484; //number


//Any and unknown both can hold any value. But they behave very differently in terms of type safety and restrictions.

// `any` — No type safety
let phoneNumber: any = 9010244141;
phoneNumber = "9010244141";         // ✅ No error
console.log(phoneNumber.toUpperCase()); // ✅ No TypeScript error (but may crash at runtime if not a string)


// `unknown` — Safer, must check type first
let percentage: unknown = 91;
percentage = "91%";
// console.log(percentage.toUpperCase()); ❌ Error: Object is of type 'unknown'
//To safely use percentage with string methods, you'd need a type check:
if (typeof percentage === "string") {
    console.log(percentage.toUpperCase()); // ✅ Safe
}



let isTopper:boolean = false;  //boolean
    isTopper = true;

    
console.log("----------------Student Details------------------");
console.log(`Student Details:\n Name: ${studentName}\n College: ${CollegeName}\n Id: ${studentId}\n phNo: ${phoneNumber}\n isTopper: ${isTopper}\n percentage: ${percentage}`);


//Arrays
var studentNames:string[] = ["Swapna", "Mouni", "Madhu"];
studentNames.push("Sindhu"); //Add sindhu
console.log("Before pop: "+studentNames);
studentNames.pop(); //pop() does not take any arguments. It removes the last element from the array, not a specific one.
console.log("Before pop: "+studentNames); //["Swapna", "Mouni", "Madhu"]


let studentIds:number[] = [481, 482, 483];
studentIds.push(484); //Add 484
studentIds.pop(); //Remove last element(484)
console.log("studentIds: "+studentIds); // [481, 482, 483]


//ReadOnly
let collegesList:readonly string[] = ["KSRMCE"];
//collegesList.push("SVCE"); // Error: Property 'push' does not exist on type 'readonly string[]'.
//collegesList.pop();
console.log(collegesList[0]);           // "KSRMCE"
console.log(collegesList.length);      // 1

// Declaring an array as readonly means:
// You cannot change its contents after initialization.
// That includes .push(), .pop(), .splice(), or assigning values by index like collegesList[0] = "SVCE".

//ctrl+f5  build

// debug (watch)  - f5

//shift+!+tab+enter----> get index.html code




//Sir Notes........

// // Ts <---- Js  + features

// var customer_IDone  :number  = 1;
// customer_IDone  = 1234;

// var customer_one    :string  = "1233";
// customer_one = "adfasda";

// var isStatus        :boolean  = true;
// isStatus = false;

// console.log(customer_one);

// //any

// let anyValue : any = "London";
// anyValue = 1234;
// anyValue = true;

// let unknownValue: unknown = "ABCD";
//     unknownValue = 1;
//     unknownValue = true;


// //let checking_one: string = anyValue;
// //let checking_one: string = unknownValue;


// //Arrays


// var customerIDs   : number[] = [1, 2, 3, 4, 5];
// customerIDs.push(100);

// var customerNames : string[] = [ "john" , "Robert"];
// customerNames.push("heel");


// var companyList :readonly string[]  = ["TCS"];
// //companyList.push("Wipro"); // Error: Property 'push' does not exist on type 'readonly string[]'.




// console.log(customerNames);

// console.log("Hey.....!!!");


// //ctrl+f5  build

// // debug (watch)  - f5