import express from 'express';

import { findUserById } from '../models/user.js';

import authenticateToken from '../middleware/auth.js';



const router = express.Router();



// Dashboard principal

router.get('/', authenticateToken, (req, res) => {

  res.render('dashboard', {

    title: 'Dashboard',

    user: req.user

  });

});



// Perfil de usuario  

router.get('/profile', authenticateToken, (req, res) => {

  // Buscar el usuario en la "base de datos"

  const user = findUserById(req.user.id);

  

  if (!user) {

    return res.redirect('/auth/login?error=Usuario no encontrado');

  }

  

  res.render('dashboard/profile', {

    title: 'Mi Perfil',

    user: {

      id: user.id,

      email: user.email

      // NO enviamos el password

    }

  });

});



export default router;