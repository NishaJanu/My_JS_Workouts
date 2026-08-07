function homeLoanInterestCalc(...arg){
  
  let principalAmount = arg[0];
  let interestRate  =  arg[1]

  return principalAmount + (principalAmount * interestRate / 100)

}

let emiAmount = homeLoanInterestCalc(500000,8,"homeLoan","Indian-bank","chennai")

console.log("emi amount===>", emiAmount)