import { Router } from 'express';
import { registro, login, yo } from '../controllers/auth.controller.js';
import { requiereSesion } from '../middlewares/sesion.middleware.js';

const router = Router();

router.post('/registro', registro);
router.post('/login', login);
router.get('/yo', requiereSesion, yo);

export default router;