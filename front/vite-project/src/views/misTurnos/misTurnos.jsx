import "./misTurnos.css";
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useUser } from '../../context/UserContext';

export const MisTurnos = () => {
  const navigate = useNavigate();
  const {
    user,
    appointments,
    fetchUserAppointments,
    cancelAppointment,
  } = useUser();

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchUserAppointments(user.id);
  }, [user, navigate]);

  const turnos = appointments || [];
  const turnosActivos = turnos.filter(t => t.status === 'active');
  const turnosCancelados = turnos.filter(t => t.status === 'cancelled');

  const handleCancel = async (turnoId) => {
    const success = await cancelAppointment(turnoId);
    if (success) {
      Swal.fire('Éxito', 'Turno cancelado correctamente', 'success');
    } else {
      Swal.fire('Error', 'No se pudo cancelar el turno', 'error');
    }
  };

  return (
    <div className="mis-turnos">
      <h1>Mis Turnos</h1>
      <button onClick={() => fetchUserAppointments(user.id)} className="refresh-btn">
        🔄 Actualizar lista
      </button>

      {turnos.length === 0 ? (
        <p>No tienes turnos registrados.</p>
      ) : (
        <>
          <details open className="turno-section">
            <summary className="turno-summary">
              📅 Turnos Activos ({turnosActivos.length})
            </summary>
            {turnosActivos.length === 0 ? (
              <p className="no-turnos">No tienes turnos activos.</p>
            ) : (
              turnosActivos.map(turno => (
                <div key={turno.id} className="turno-card activo">
                  <p><strong>Fecha:</strong> {turno.date}</p>
                  <p><strong>Hora:</strong> {turno.time}</p>
                  <button onClick={() => handleCancel(turno.id)} className="cancel-btn">
                    Cancelar turno
                  </button>
                </div>
              ))
            )}
          </details>

          <details className="turno-section">
            <summary className="turno-summary">
              ❌ Turnos Cancelados ({turnosCancelados.length})
            </summary>
            {turnosCancelados.length === 0 ? (
              <p className="no-turnos">No tienes turnos cancelados.</p>
            ) : (
              turnosCancelados.map(turno => (
                <div key={turno.id} className="turno-card cancelado">
                  <p><strong>Fecha:</strong> {turno.date}</p>
                  <p><strong>Hora:</strong> {turno.time}</p>
                </div>
              ))
            )}
          </details>
        </>
      )}
    </div>
  );
};
