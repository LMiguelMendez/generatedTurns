import { CreateAppointmentDTO } from "../dto/appointmentDTO";
import { Appointment } from "../entities/appointment.entity";
import { Status } from "../interfaces/IAppointment";
import { AppointmentRepository } from "../repositories/appointmentRepo";
import { ValidationError } from "../utils/errors";
import { getUserById } from "./usersServices";



export const getAllAppointments = async (): Promise<Appointment[]> => {
  const appointments: Appointment[] = await AppointmentRepository.find()
  if (appointments.length === 0) throw new ValidationError(404,`Error al obtener citas, no hay citas disponibles`);
  return appointments;
};

export const getAppointmentById = async (id: number): Promise<Appointment> => {

  const appointmentFound = await AppointmentRepository.findOne({
    where: {
      id
    }
  })

  if (!appointmentFound) throw new Error(`Cita con id: ${id} no fue encontrada`);
  return appointmentFound;
  

};

export const CreateAppointment = async(Appointment: CreateAppointmentDTO): Promise<Appointment> => {

  await getUserById(Appointment.userId);

  await AppointmentRepository.validateAppointment({
    date: Appointment.date,
    time: Appointment.time,
    userId: Appointment.userId
  })
  await AppointmentRepository.validateExistingAppointment(Appointment.userId, Appointment.date, Appointment.time);

  const createAppointment = AppointmentRepository.create({
    date: Appointment.date,
    time: Appointment.time,
    user: {
      id: Appointment.userId
    }
  })

  return await AppointmentRepository.save(createAppointment)
}

export const cancelAppointment = async (id: number): Promise<void> => {

  const appointmentFound = await AppointmentRepository.findOne({
    where:{
      id
    }
  })
  if (!appointmentFound) throw new Error(`Cita con id: ${id} no fue encontrada`);
  appointmentFound.status = Status.cancelled;
  await AppointmentRepository.save(appointmentFound);
};
