import express from 'express';
import { connectDb } from './config/database.js';
import { User } from './models/user.js';

const app = express();


app.post("/signup",async (req,res)=>{
        const record = new User({
          firstName:'Kishor ',
          lastName:'Gaikwad',
          email:'Kishor@gmail.com',
          age:32,
          gender:'male'
        });

       await record.save();
       res.send("Data save successfuly");
})


app.listen(3002, () => console.log('server run on 3002 port'));

