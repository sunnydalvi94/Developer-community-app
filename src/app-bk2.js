import express from 'express';
import { adminAuth } from './middleware/adminAuth.js';

const app = express();

// this is middle ware

app.use('/admin', adminAuth);



app.get('/admin/getData', (req, res) => {
    res.send('all data sent')
});

app.post('/admin/addData', (req, res) => {
  //data added in db

  const token = 'xyz';
  const isAuth = token === 'xywz';

  if (isAuth) {
  res.send("save data successfully.");
  }
  else {
    res.status(401).send('Unathorised person')
  }

});

app.listen(3002, () => console.log('server run on 3002 port'));