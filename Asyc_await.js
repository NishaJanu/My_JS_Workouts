function fetchdata(){
    return new Promise ((resolve)=>{
            setTimeout(()=>{
                resolve("data received")},2000);

             });
}

async function getdata () {

    const data = await fetchdata();
    
    
}