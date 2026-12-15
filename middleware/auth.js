const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = function auth(req, res, next) {
    const h = req.headers.authorization ||'';

    const token = h.startsWith('Bearer ') ? h.slice(7) : null;
    if (!token) return res.status(401).json({ error:{ code: 'NO_TOKEN' }});
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET); 
        next(); 
    } catch  {
        res.status(401).json({ error:{code:' INVALID_TOKEN'} });
    }
};