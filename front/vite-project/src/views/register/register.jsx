import "./register.css";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import Swal from 'sweetalert2';

export const Register = () => {
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required('El nombre completo es obligatorio'),
    username: Yup.string()
      .required('El nombre de usuario es obligatorio'),
    email: Yup.string()
      .email('Formato de email no válido')
      .required('El email es obligatorio'),
    password: Yup.string()
      .required('La contraseña es obligatoria')
      .min(6, 'Debe tener al menos 6 caracteres'),
    birthdate: Yup.date()
      .required('La fecha de nacimiento es obligatoria'),
    nDni: Yup.string()
      .required('El DNI es obligatorio')
      .matches(/^\d+$/, 'El DNI debe contener solo números'),
  });

  const handleRegister = async (values, { setSubmitting, resetForm }) => {
    try {
      await axios.post('http://localhost:3000/users/register', values);

      await Swal.fire({
        icon: 'success',
        title: '¡Registro exitoso!',
        text: 'Tu cuenta ha sido creada correctamente',
        confirmButtonColor: '#3085d6',
      });

      resetForm();
    } catch (error) {
      await Swal.fire({
        icon: 'error',
        title: 'Error en registro',
        text: error.response?.data?.message || 'Ocurrió un error al registrar',
        confirmButtonColor: '#d33',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="register-form">
      <h1>Registro</h1>
      <Formik
        initialValues={{
          name: '',
          username: '',
          email: '',
          password: '',
          birthdate: '',
          nDni: '',
        }}
        validationSchema={validationSchema}
        onSubmit={handleRegister}
        validateOnChange={true}
        validateOnBlur={true}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="form-group">
              <Field type="text" name="name" placeholder="Nombre completo" className="form-input" />
              <ErrorMessage name="name" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <Field type="text" name="username" placeholder="Nombre de usuario" className="form-input" />
              <ErrorMessage name="username" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <Field type="email" name="email" placeholder="Email" className="form-input" />
              <ErrorMessage name="email" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <Field type="password" name="password" placeholder="Contraseña" className="form-input" />
              <ErrorMessage name="password" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <Field type="date" name="birthdate" className="form-input" />
              <ErrorMessage name="birthdate" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <Field type="text" name="nDni" placeholder="DNI" className="form-input" />
              <ErrorMessage name="nDni" component="div" className="error-message" />
            </div>

            <button type="submit" disabled={isSubmitting} className="submit-btn">
              {isSubmitting ? 'Registrando...' : 'Registrarse'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
