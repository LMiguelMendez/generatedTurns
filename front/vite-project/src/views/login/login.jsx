import "./login.css";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

export const Login = () => {
  const navigate = useNavigate();
  const { loginUser } = useUser(); 

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .required('El nombre de usuario es obligatorio'),
    password: Yup.string()
      .required('La contraseña es obligatoria')
      .min(6, 'La contraseña debe tener al menos 6 caracteres'),
  });

  const handleLogin = async (values, { setSubmitting }) => {
    try {
      const response = await axios.post('http://localhost:3000/users/login', values);

      if (!response.data.login || !response.data.user) {
        throw new Error('La respuesta del servidor no contiene datos de usuario');
      }

      const { user } = response.data;

      await loginUser(user);

      await Swal.fire({
        icon: 'success',
        title: `¡Bienvenido ${user.name}!`,
        text: 'Has iniciado sesión correctamente',
        showConfirmButton: false,
        timer: 2000,
      });

      navigate('/');
    } catch (error) {
      console.error('Error durante el login:', error);

      await Swal.fire({
        icon: 'error',
        title: 'Error en el login',
        text:
          error.response?.data?.message ||
          error.message ||
          'Credenciales incorrectas',
        confirmButtonColor: '#d33',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-form">
      <h1>Iniciar Sesión</h1>
      <Formik
        initialValues={{ username: '', password: '' }}
        validationSchema={validationSchema}
        onSubmit={handleLogin}
        validateOnChange={true}
        validateOnBlur={true}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="form-group">
              <Field
                type="text"
                name="username"
                placeholder="Nombre de usuario"
                className="form-input"
              />
              <ErrorMessage
                name="username"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <Field
                type="password"
                name="password"
                placeholder="Contraseña"
                className="form-input"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="error-message"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="submit-btn"
            >
              {isSubmitting ? 'Iniciando sesión...' : 'Ingresar'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
