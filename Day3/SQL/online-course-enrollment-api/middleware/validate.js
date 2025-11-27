module.exports = (fields) => {
 return (req, res, next) => {
 for (let f of fields) {
 if (!req.body[f]) {
 return res.status(400).json({ error: `${f} is required` });
 }
 }
 next();
 };
};