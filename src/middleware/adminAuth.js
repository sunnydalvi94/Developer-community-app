export const adminAuth= (req, res,next) => {

  const token = 'xyz';
  const isAuth = token === 'xyz';

  if (!isAuth) {
    res.status(401).send('Unathorised person, check it');
  }
  else{
    console.log('check that auth');
    next();
  }
};