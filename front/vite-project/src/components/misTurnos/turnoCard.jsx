import './turnoCard.css'

export const TurnoCard = ({ turno }) => {
  return (
    <div className="turno-card">
      <h3>{turno.service || turno.servicio}</h3>
      <p><strong>Fecha:</strong> {new Date(turno.date).toLocaleDateString()}</p>
      <p><strong>Hora:</strong> {turno.time}</p>
      <p><strong>Estado:</strong> <span className={`estado ${turno.status}`}>
        {turno.status?.toUpperCase()}
      </span></p>
    </div>
  );
};