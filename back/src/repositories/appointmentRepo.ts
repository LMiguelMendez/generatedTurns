import { AppDataSource } from "../config/AppDataSource";
import { Appointment } from "../entities/appointment.entity";
import moment from "moment";
import { Status } from "../interfaces/IAppointment";
import { ValidationError } from "../utils/errors";
import { Raw } from 'typeorm';

export const AppointmentRepository = AppDataSource.getRepository(Appointment).extend({
  async validateAppointment(appointmentData: {
    date: string;
    time: string;
    userId: number;
  }) {
    const dateFormat = "YYYY-MM-DD";
    const timeFormat = "HH:mm";

    if (!moment(appointmentData.date, dateFormat, true).isValid()) {
      throw new ValidationError(404, "Formato de fecha inválido. Use YYYY-MM-DD");
    }

    if (!moment(appointmentData.time, timeFormat, true).isValid()) {
      throw new ValidationError(404, "Formato de hora inválido. Use HH:mm");
    }

    const appointmentDate = moment(
      `${appointmentData.date} ${appointmentData.time}`,
      `${dateFormat} ${timeFormat}`
    );

    if (appointmentDate.isBefore(moment(), "day")) {
      throw new ValidationError(400, "No se pueden agendar citas en fechas pasadas");
    }

    if (appointmentDate.isBefore(moment(), "minute")) {
      throw new ValidationError(400,"No se pueden agendar citas en horarios pasados");
    }

    if (appointmentDate.day() === 0 || appointmentDate.day() === 6) {
      throw new ValidationError(400, "No se pueden agendar citas los fines de semana");
    }

    const hour = appointmentDate.hour();
    if (hour < 9 || hour >= 17) {
      throw new ValidationError(400, "Horario no laboral (solo entre 9:00 y 17:00)");
    }

    return {
      date: appointmentDate.toDate(),
      time: appointmentDate.format("HH:mm"),
      userId: appointmentData.userId,
      status: "active" as Status,
    };
  },

async validateExistingAppointment(userId: number, date: string, time: string) {
  const appointmentFound = await this.findOne({
    where: {
      user: { id: userId },
      time,
      date: Raw((alias) => `${alias} = :date`, { date }),
    },
  });

  if (appointmentFound) {
    throw new ValidationError(
      404,
      `La cita con fecha: ${date} y hora: ${time} ya existe para el usuario con ID: ${userId}`
    );
  }
}
});
