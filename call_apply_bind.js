const employee = {
    name:"Nisha",
    age:30
}

function details(location){
    console.log ("Name==>",this.name,"Age==>",this.age,"location==>",location)

}
details.call(employee,"KK")
