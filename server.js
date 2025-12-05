require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');


const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine','ejs');
app.use(express.static('public'));


// Routes
const userRoutes = require('./routes/userRoutes');
const reservationRoutes = require('./routes/reservationRoutes');

app.use('/users', userRoutes);
app.use('/reservations', reservationRoutes);

app.get('/', (req, res) => res.redirect('/reservations'));

const PORT = process.env.PORT || 3000;
const MONGOURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/reservaspro';

mongoose.connect(MONGOURI)
  .then(()=> {
    console.log('Mongo conectado');
    app.listen(PORT, ()=> console.log(`Server en http://localhost:${PORT}`));
  })
  .catch(err => console.error(err));
