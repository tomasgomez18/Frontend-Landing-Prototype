export const validateContactForm = (values) => {
  let errors = {};
  if (!values.nombre.trim()) {
    errors.nombre = "El nombre es obligatorio";
  } else if (values.nombre.length < 3) {
    errors.nombre = "El nombre debe tener al menos 3 caracteres";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email) {
    errors.email = "El email es obligatorio";
  } else if (!emailRegex.test(values.email)) {
    errors.email = "El formato de email no es válido";
  }
  if (values.telefono && !/^\d+$/.test(values.telefono)) {
    errors.telefono = "Solo se permiten números";
  }
  if (!values.mensaje.trim()) {
    errors.mensaje = "Por favor, cuéntanos tu consulta";
  }
  return errors;
};