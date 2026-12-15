const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { json } = require('express');

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

exports.register = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !EMAIL_RE.test(email))
    return res.status(400).json ({ error: { code: 'INVALID_EMAIL' } });
  if(!password || password.length < 8)
return res.status(400).json ({ error: { code: 'WEAK_PASSWORD' } });

try{
   const hash = await bcrypt.hash(password, 10);
   const [r] = await pool.query(
     'INSERT INTO users (email, password_hash) VALUES (?, ?)',
      [email, hash]
   );
   res.status (201).json({ id: r.insertId, email });
 } catch (e) {
    if (e. code === 'ER_DUP_ENTRY')
      return res.status (409). json({ error: {code: 'EMAIL_TAKEN'} });
    res.status(500).json({ error: { code: 'DB_ERROR'} });
 }
};

exports.login = async (req, res) => {
  const {email, password} = req. body;
  const [rows] = await pool. query(
    'SELECT id, email, password hash FROM users WHERE email = ?', [email]
  );  
  const user = rows[0] ;
  const ok = user && await bcrypt.compare(password, user.password_hash) ;
  if (!ok) return res.status(401).json({ error: { code: 'INVALID_CREDENTIALS'} }) ;

  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES }
   );
   res.json({ token, user: { id: user.id, email: user.email} });
};   