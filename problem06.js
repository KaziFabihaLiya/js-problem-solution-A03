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

