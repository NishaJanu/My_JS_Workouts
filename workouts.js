function intersetCalc( loanType="home-loan",principalAmount, interestRate=8 ){
 
  let accurateInterestAmount = principalAmount * interestRate / 100;
  let emiAmount = principalAmount + accurateInterestAmount
  return emiAmount
}

let result = intersetCalc(null,100000,10);
console.log(result);