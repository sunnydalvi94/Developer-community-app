import express from 'express';

const app = express();



app.get('/admin/getData', (req, res) => {

   throw new Error('problem with db')
    res.send('all data sent.....')
});

app.post('/admin/addData', (req, res) => {
  //data added in db
 
  res.send("save data successfully.");
});



app.use((err, req, res, next) => {

  if (err) {
 res.status(500).send('something went wrong');
  }
  else{
    next();
  }

 
});

app.listen(3002, () => console.log('server run on 3002 port'));