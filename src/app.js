import express from 'express';

const app = express();


app.get('/user/:userid',(req,res)=>{

  console.log(req.params);
    //  console.log(req.query)
    res.send({firstname:"sunny",email:'sunny@gmail.com'});
});

// app.get('/user',(req,res)=>{
//     res.send({firstname:"sunny",email:'sunny@gmail.com'});
// });

app.post('/user',(req,res)=>{
    //data added in db
    res.send("save data successfully.");
});






// app.get('/home',(req,res)=>{
//     res.send('we are at home page...!');
// });

// app.get('/about',(req,res)=>{
//     res.send('we are at About page...!');
// });
app.listen(3002, ()=>console.log('server run on 3002 port'));