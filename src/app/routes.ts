import {json, Router } from 'express';
import mailerRoutes from './mailer/routes';

const router = Router();

router.use('/', mailerRoutes);

export default router;