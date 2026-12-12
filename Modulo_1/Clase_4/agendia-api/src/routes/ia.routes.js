import { Router } from 'express';
import { generarRecordatorio, generarDescripcion } from '../controllers/ia.controller.js';

const router = Router();

router.post('/citas/:id/recordatorio', generarRecordatorio);
router.post('/servicios/:id/descripcion', generarDescripcion);

export default router;