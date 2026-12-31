import express from 'express';

const app = express();

app.get('/',(req,res)=>{
    res.send('we are created server...!');
});

app.get('/home',(req,res)=>{
    res.send('we are at home page...!');
});

app.get('/about',(req,res)=>{
    res.send('we are at About page...!');
});
app.listen(3002, ()=>console.log('server run on 3002 port'));