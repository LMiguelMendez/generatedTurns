import { Router } from 'express';
import { getAllAppointments, getAppointmentById, createAppointment, cancelAppointment } from '../controllers/appointmentsController';

const appointmentsRoutes = Router();

appointmentsRoutes.get('/', getAllAppointments);
appointmentsRoutes.get('/:id', getAppointmentById);
appointmentsRoutes.post('/schedule', createAppointment);
appointmentsRoutes.put('/cancel/:id', cancelAppointment);

export default appointmentsRoutes;
