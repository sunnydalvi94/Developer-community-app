import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDb } from './config/database.js';
import { User } from './models/user.js';

const app = express();
const PORT = process.env.PORT || 3002;

app.set('trust proxy', 1);

app.use(cors({
  origin: ['http://localhost:5173', 'http://13.61.34.216'],
}));
app.use(express.json());

const apiRouter = express.Router();

apiRouter.post('/signup', async (req, res) => {
  try {
    console.log('bodydata', req.body);
    const record = new User(req.body);
    await record.save();
    res.status(201).send('Data saved successfully');
  } catch (err) {
    console.error(err);
    res.status(500).send(`Something went wrong: ${err.message}`);
  }
});

apiRouter.get('/user', async (req, res) => {
  try {
    const docs = await User.find().select('-password');
    res.status(200).send(docs);
  } catch (err) {
    console.error(err);
    res.status(500).send(`Something went wrong: ${err.message}`);
  }
});

app.use('/api', apiRouter);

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


connectDb()
  .then(() => {
    console.log('database connected');
    app.listen(PORT, () => console.log(`server run on ${PORT} port`));
  })
  .catch((err) => {
    console.error('Database connection failed:', err);
    process.exit(1);
  });
