/** Problem -01 ( Divide the Asset ) */
var area = 15;
//write your code here
console.log(area/2)

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money >= 25000) {
    console.log("Laptop");
}
else if(money >= 10000){
    console.log('Cycle');
}
else{
    console.log('Chocolate');
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for ( var i = 1; i <= lastDay; i++){
    if (i%3===0){
        console.log(i, "- medicine");
    }
    else{
        console.log(i, "- rest");
    }
}


/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if(fileName[0]==='#'){
    console.log('Store');
}
else if(fileName.slice(-4)==='.pdf'||fileName.slice(-5)==='.docx'){
    console.log('Store')
}
else{
    console.log('Delete')
}


/** Problem 05 - ( PH Email Generator )  */
var student= { 
    name: "meow" , 
    roll: 96 ,
    department: "cse" };
//write your code here
console.log(student.name+student.roll+'.'+student.department+'@ph.ac.bd')



/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;

//write your code here
for (var i=1, currentSalary = 0; i<=experience; i++){

    if(i===1){
        var currentSalary = (startingSalary*0.05) + startingSalary;
    }
    else{
        var currentSalary = (currentSalary*0.05) + currentSalary;
    }
}
console.log(currentSalary.toFixed(2))

