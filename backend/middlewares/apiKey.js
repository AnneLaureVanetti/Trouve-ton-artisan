// Middleware : vérifie que la requête contient la bonne clé d'API
module.exports = (req, res, next) => {
  const cleRecue = req.header('x-api-key');

  if (!cleRecue || cleRecue !== process.env.API_KEY) {
    return res.status(401).json({ message: 'Accès non autorisé.' });
  }

  next();
};