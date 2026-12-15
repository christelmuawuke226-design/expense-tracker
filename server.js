const pool = require('./config/db');
pool.query ('SELECT 1'). then( () => console.log ('DB connecte' ));

require('dotenv').config();
const express = require('express');
const app = express();
app.use(express. json()) ;
app.use('/auth', require('./routes/auth'));
app.listen(process.env.PORT|| 3000, () =>
  console.log('Server on', process.env.PORT || 3000)
);    