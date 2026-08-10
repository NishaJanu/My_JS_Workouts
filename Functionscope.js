// var name="Nisha Janu J";
// var nisAge="30";
// var name="Vinothkumar";
// var vinoAge="34";
// var totalAgeDiff=nisAge+vinoAge;
// console.log("Total Age is = ",totalAgeDiff);

// a=100;
// b=70;
// name = "Nisha";
// console.log("a====>",a,"b====>",b,"c====>",name)

function intersectcalc(loanType="HomeLoan",principalAmout,intrestRate=8){

let accurateItrestAmount = principalAmout*intrestRate/100;
let emiAmout = accurateItrestAmount + principalAmout
return emiAmout

}

let result = intersectcalc(null,500000);
console.log(result);
