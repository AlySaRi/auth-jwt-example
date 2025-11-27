import express from 'express';
import { engine } from 'express-handlebars';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.js';
import dashboardRouter from './routes/dashboard.js';

const app = express();
const PORT = 3000;

// Configurar Handlebars como motor de plantillas
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

// Middleware global
app.use(express.urlencoded({ extended: true })); // Para todos los formularios
app.use(cookieParser());                    // Para manejar cookies en toda la app

// Ruta de prueba
app.get('/', (req, res) => {
  res.render('home', { 
    title: 'Autenticación JWT',
    message: 'Bienvenida a nuestra aplicación con JWT' 
  });
});

app.use('/auth', authRouter);
app.use('/dashboard', dashboardRouter);

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});