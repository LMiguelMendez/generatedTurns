"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelAppointment = exports.scheduleAppointment = exports.getAppointmentDetail = exports.getAllAppointments = void 0;
const getAllAppointments = (req, res) => {
    res.send("Obtener todos los turnos");
};
exports.getAllAppointments = getAllAppointments;
const getAppointmentDetail = (req, res) => {
    res.send(`Detalle del turno con id ${req.params.id}`);
};
exports.getAppointmentDetail = getAppointmentDetail;
const scheduleAppointment = (req, res) => {
    res.send("Agendar nuevo turno");
};
exports.scheduleAppointment = scheduleAppointment;
const cancelAppointment = (req, res) => {
    res.send("Cancelar turno");
};
exports.cancelAppointment = cancelAppointment;
