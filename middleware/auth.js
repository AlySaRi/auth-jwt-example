import jwt from 'jsonwebtoken';



const JWT_SECRET = 'mi-secreto-super-seguro-123';



// Middleware para verificar JWT desde cookies

const authenticateToken = (req, res, next) => {

  // Obtener el token de las cookies

  const token = req.cookies.authToken;



  if (!token) {

    return res.redirect('/auth/login?error=Sesión expirada. Inicia sesión nuevamente');

  }



  // Verificar y decodificar el token

  jwt.verify(token, JWT_SECRET, (err, user) => {

    if (err) {

      // Token inválido, limpiar cookie y redirigir

      res.clearCookie('authToken');

      return res.redirect('/auth/login?error=Sesión inválida. Inicia sesión nuevamente');

    }

    

    // Añadir información del usuario al request

    req.user = user;

    next(); // Continuar al siguiente middleware/ruta

  });

};



export default authenticateToken;