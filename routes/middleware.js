// Si el usuario NO tiene sesión, lo manda al login
function verificarSesion(req, res, next) {
  if (!req.session.usuarioId) {
    return res.redirect('/login');
  }
  next(); // si sí tiene sesión, continúa normalmente
}

module.exports = { verificarSesion };