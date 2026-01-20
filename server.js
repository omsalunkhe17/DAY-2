const express = require('express');

const app = express();  //server instance create krna

app.get('/', (req,res) => {
    res.send('Hello World!')  //response bhejna
})
app.get('/about', function(req,res){
    res.send('this is about page')
})
app.get('/home', (req,res) =>{
    res.send('this is homem page')
})
app.listen(3000)  // server ko start krna 3000 port pr