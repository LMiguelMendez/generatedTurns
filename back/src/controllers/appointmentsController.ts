import { Request, Response } from "express";
import {
  getAllAppointments as getAllAppointmentsService,
  getAppointmentById as getAppointmentByIdService,
  CreateAppointment as createAppointmentService,
  cancelAppointment as cancelAppointmentService,
} from "../services/appointmentServices";
import { Appointment } from "../entities/appointment.entity";
import { ValidationError } from "../utils/errors";

export const getAllAppointments = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const appointments: Appointment[] = await getAllAppointmentsService();
    res.status(200).json(appointments);
  } catch (error) {
    res.status(404).json({ message: "no se encontraron turnos" });
  }
};

export const getAppointmentById = async (
  req: Request<{id: string}>,
  res: Response
): Promise<void> => {
  try {

    const appointmentFound: Appointment = await getAppointmentByIdService(parseInt(req.params.id, 10));
      res.status(200).json({
      message: "Turno encontrado",
      data: appointmentFound
    });
  } catch (error) {
    res.status(404).json({ message: "Turno no encontrado" });
  }
};

export const createAppointment = async (req: Request, res: Response): Promise<void> => {
  try {

    const newAppointment: Appointment = await createAppointmentService(req.body);

    res.status(201).json({
      message: "Turno creado exitosamente",
      data: newAppointment});
  } catch (error) {
    if (error instanceof ValidationError) {
      res.status(400).json({ message: error.message });
    } else if (error instanceof Error && error.message.includes("ya existe")) {
      res.status(400).json({ message: error.message });
    } else {
      res.status(400).json({ message: "Error al crear el turno por favor valide los datos" });
    }
  }
};


export const cancelAppointment = async (
  req: Request<{id: string}>,
  res: Response
): Promise<void> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ message: "ID debe ser un número válido" });
      return;
    }

    const CancelTurn = await cancelAppointmentService(id);

    res.status(200).json({ message: "Turno cancelado exitosamente" });
  } catch (error) {
    console.error('Error en cancelAppointment:', error);
    res.status(404).json({ message: "El turno no fue encontrado" });
  }
};