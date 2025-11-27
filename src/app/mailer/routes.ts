import { Router } from 'express';
import { verFormulario, sendEmail } from './controller';

const router = Router();

router.get('/', verFormulario);
router.post('/enviar', sendEmail);

export default router;