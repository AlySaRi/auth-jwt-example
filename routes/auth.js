import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { findUserByEmail, findUserById, createUser } from '../models/user.js';

const router = express.Router();
const JWT_SECRET = 'mi-secreto-super-seguro-123'; // En producción, usar variable de entorno


// 1. Aquí irá la "Ruta GET de registro" /register
// 1. Ruta GET registro (mostrar formulario)
router.get('/register', (req, res) => {
  res.render('auth/register', { 
    title: 'Crear Cuenta' 
  });
});
// 2. Aquí irá la "Ruta POST de registro" /register
// 2. Ruta POST registro (procesar formulario)
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar que se envíen email y password
    if (!email || !password) {
      return res.render('auth/register', { 
        title: 'Crear Cuenta',
        error: 'Email y password son obligatorios' 
      });
    }

    // Verificar si el usuario ya existe
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return res.render('auth/register', { 
        title: 'Crear Cuenta',
        error: 'Usuario ya existe con este email' 
      });
    }

    // Cifrar el password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Crear el usuario
    const newUser = createUser(email, hashedPassword);

    // Crear token JWT
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );

    // Guardar token en cookie httpOnly
    res.cookie('authToken', token, {
      httpOnly: true,
      secure: false, // true en producción con HTTPS
      maxAge: 24 * 60 * 60 * 1000 // 24 horas
    });

    // Redirigir al home con mensaje de éxito
    res.redirect('/?message=Usuario registrado exitosamente');

  } catch (error) {
    res.render('auth/register', { 
      title: 'Crear Cuenta',
      error: 'Error interno del servidor' 
    });
  }
});
// 3. Aquí irá la "Ruta GET de login" /login
// 3. Ruta GET login (mostrar formulario)
router.get('/login', (req, res) => {
  res.render('auth/login', { 
    title: 'Iniciar Sesión' 
  });
});
// 4. Aquí irá la "Ruta POST de login" /login
// 4. Ruta POST login (procesar formulario)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar que se envíen email y password
    if (!email || !password) {
      return res.render('auth/login', { 
        title: 'Iniciar Sesión',
        error: 'Email y password son obligatorios' 
      });
    }

    // Buscar el usuario por email
    const user = findUserByEmail(email);
    if (!user) {
      return res.render('auth/login', { 
        title: 'Iniciar Sesión',
        error: 'Credenciales inválidas' 
      });
    }

    // Verificar el password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.render('auth/login', { 
        title: 'Iniciar Sesión',
        error: 'Credenciales inválidas' 
      });
    }

    // Crear token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );

    // Guardar token en cookie httpOnly
    res.cookie('authToken', token, {
      httpOnly: true,
      secure: false, // true en producción con HTTPS
      maxAge: 24 * 60 * 60 * 1000 // 24 horas
    });

    // Redirigir al home con mensaje de éxito
    res.redirect('/?message=Login exitoso');

  } catch (error) {
    res.render('auth/login', { 
      title: 'Iniciar Sesión',
      error: 'Error interno del servidor' 
    });
  }
});

export default router;

// Ruta de logout (añadir al final del archivo auth.js)

router.get('/logout', (req, res) => {

  res.clearCookie('authToken');

  res.redirect('/?message=Sesión cerrada exitosamente');

});