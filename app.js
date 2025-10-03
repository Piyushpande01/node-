const fs = require('fs');

fs.writeFile("piyush.txt",'kya hua be  ', (err,data)=>{
    if(err){
        console.log(err);
        return;
        
    }
    console.log(data);
    
})
fs.readFile("piyush.txt", 'utf8', (err , data)=>{
    if(err){
        console.log("error hai ");
        return;
    }
    console.log(data);
    
})