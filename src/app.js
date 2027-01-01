import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDb } from './config/database.js';
import { User } from './models/user.js';

const app = express();
const allowedOrigins = (process.env.FRONTEND_ORIGINS ?? 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());



app.post("/signup",async (req,res)=>{
  try {
    console.log("bodydata", req.body);
    const record = new User(req.body);
    await record.save();
    res.status(201).send("Data saved successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send(`Something went wrong: ${err.message}`);
  }
})

app.get("/user",async (req,res)=>{
  try {
    const docs = await User.find().select('-password');
    res.status(200).send(docs);
  } catch (err) {
    console.error(err);
    res.status(500).send(`Something went wrong: ${err.message}`);
  }
})

// app.post("/signup",async (req,res)=>{
//         const record = new User({
//           firstName:'Kishor ',
//           lastName:'Gaikwad',
//           email:'Kishor@gmail.com',
//           password:'kishor123'
//         });

//        await record.save();
//        res.send("Data save successfuly");
// })


const startServer = async () => {
  const port = Number(process.env.PORT ?? 3002);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }

  await connectDb();
  console.log('database connected');

  app.listen(port, () => console.log(`server run on ${port} port`));
};

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exitCode = 1;
});
