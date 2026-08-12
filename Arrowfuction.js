const emi =(principalAmount)=>principalAmount + (principalAmount*10/100);

let result = emi(1000)
console.log(result)


const promocodeVadidation =(price,promocode)=>{

    if(promocode="Nisha"){
        return price-(price*10/100)

    }
    else{
        return price
    }
    

}

let returnAmount = promocodeVadidation(1000,"Nisha");
console.log (returnAmount);
