import "./createTurno.css";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

export const CreateTurno = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const validationSchema = Yup.object().shape({
    date: Yup.date()
      .required('La fecha es obligatoria')
      .min(new Date(), 'No puedes seleccionar una fecha pasada'),
    time: Yup.string()
      .required('La hora es obligatoria')
      .matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Formato de hora inválido (HH:MM)'),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    if (!user || !user.id) {
      Swal.fire('Error', 'Debes iniciar sesión para crear un turno', 'error');
      navigate('/login');
      return;
    }

    try {
      const payload = {
        date: values.date,
        time: values.time,
        userId: user.id,
      };

      await axios.post('http://localhost:3000/appointments/schedule', payload);

      Swal.fire({
        title: 'Éxito',
        text: 'Turno creado correctamente',
        icon: 'success',
      });
      navigate('/appointments');
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: error.response?.data?.message || 'Error al crear el turno',
        icon: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="create-turno">
      <h1>Agendar Nuevo Turno</h1>
      <Formik
        initialValues={{ date: '', time: '' }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        validateOnChange={true}
        validateOnBlur={true}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="form-group">
              <label htmlFor="date">Fecha:</label>
              <Field type="date" name="date" className="form-control" />
              <ErrorMessage name="date" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="time">Hora:</label>
              <Field type="time" name="time" className="form-control" />
              <ErrorMessage name="time" component="div" className="error-message" />
            </div>

            <button type="submit" disabled={isSubmitting} className="submit-btn">
              {isSubmitting ? 'Agendando...' : 'Agendar Turno'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
