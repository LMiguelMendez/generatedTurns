export interface CreateAppointmentDTO {
    date: string;       
    time: string;       
    userId: number;     
}

export interface AppointmentResponseDTO {
    id: number;
    date: string;
    time: string;
    userId: number;
    status: "active" | "cancelled";
}

export interface CancelAppointmentDTO {
    id: number;         
}