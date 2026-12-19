import express from 'express';
import cors from 'cors';
import serviciosRouter from './routes/servicios.routes.js';
import citasRouter from './routes/citas.routes.js';
import iaRouter from './routes/ia.routes.js';
import authRouter from './routes/auth.routes.js';
import { requiereSesion } from './middlewares/sesion.middleware.js';
import { manejarErrores } from './middlewares/errores.middleware.js';

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));

app.use(express.json());

app.get('/api/salud', (req, res) => {
  res.json({ estado: 'ok', servicio: 'agendia-api' });
});

app.use('/api/servicios', serviciosRouter);
app.use('/api/auth', authRouter);
app.use('/api/citas', requiereSesion, citasRouter);
app.use('/api/ia', iaRouter);

app.use(manejarErrores);

export default app;