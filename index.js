// const http= require('http')
import http from 'http';
const hello = http.createServer((
    req,res
)=>{
    res.sendDate
    res.end("hi boy");
})

hello.listen(3000 , '127.0.0.1',()=>console.log("server runnning http://127.0.0.1:3000")

);