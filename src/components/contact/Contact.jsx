import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import "./Contact.css";
import { validateContactForm } from "../../utils/validations";
import { siteConfig } from "../../utils/config";
import { WhatsAppButton } from "./WhatsAppButton";
import Swal from "sweetalert2";

// Movemos los textos fuera para cumplir con estándares de i18n
const CONTACT_TEXTS = {
  sectionBadge: "Contacto",
  titlePart1: "Iniciemos una",
  titlePart2: "conversación",
  info: {
    addressLabel: "Ubicación de Oficina",
    phoneLabel: "Teléfono Directo",
    emailLabel: "Email de Consultas",
  },
  form: {
    labels: {
      name: "Nombre Completo",
      email: "Email",
      phone: "Teléfono",
      message: "Mensaje / Consulta",
    },
    placeholders: {
      name: "Ej: Juan Pérez",
      email: "juan@ejemplo.com",
      phone: "+54 381...",
      message: "Cuéntanos en qué unidad estás interesado...",
    },
    submit: "Enviar",
  },
};

export const Contact = () => {
  const [formValues, setFormValues] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateContactForm(formValues);
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setIsSubmitting(true);
      try {
        const response = await fetch(
          `https://formsubmit.co/ajax/${siteConfig.contact.email}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              Nombre: formValues.nombre,
              Email: formValues.email,
              Teléfono: formValues.telefono,
              Mensaje: formValues.mensaje,
              _subject: "Nuevo contacto desde la web MOLCA",
              _template: "table",
            }),
          },
        );

        if (response.ok) {
          Swal.fire({
            title: "¡Enviado!",
            text: "Nos pondremos en contacto a la brevedad.",
            icon: "success",
            confirmButtonColor: "#0f172a",
          });
          setFormValues({ nombre: "", email: "", telefono: "", mensaje: "" });
        } else {
          Swal.fire({
            title: "Ups...",
            text: "Hubo un problema al enviar el mensaje. Por favor, intenta nuevamente.",
            icon: "error",
            confirmButtonColor: "#0f172a",
          });
        }
      } catch (error) {
        Swal.fire({
          title: "Error de conexión",
          text: "Verifica tu internet y vuelve a intentar.",
          icon: "warning",
          confirmButtonColor: "#0f172a",
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section id="contacto" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <div className="hero-badge" style={{ marginBottom: "20px" }}>
            <span className="hero-badge-text">
              {CONTACT_TEXTS.sectionBadge}
            </span>
          </div>
          <h2 className="contact-title">
            {CONTACT_TEXTS.titlePart1} <span>{CONTACT_TEXTS.titlePart2}</span>
          </h2>
        </div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="info-item">
              <div className="info-icon">
                <MapPin size={24} />
              </div>
              <div>
                <h4>{CONTACT_TEXTS.info.addressLabel}</h4>
                <p>{siteConfig.contact.address}</p>
                <p>{siteConfig.contact.city}</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <Phone size={24} />
              </div>
              <div>
                <h4>{CONTACT_TEXTS.info.phoneLabel}</h4>
                <p>{siteConfig.contact.phone}</p>
                <p>{siteConfig.contact.schedule}</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <Mail size={24} />
              </div>
              <div>
                <h4>{CONTACT_TEXTS.info.emailLabel}</h4>
                <p>{siteConfig.contact.email}</p>
              </div>
            </div>

            <div className="contact-logo-wrapper">
              <img
                src="/img/molca1.png"
                alt="Molca Desarrolladora"
                className="contact-brand-logo"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nombre_input">
                  {CONTACT_TEXTS.form.labels.name}
                </label>
                <input
                  id="nombre_input"
                  type="text"
                  placeholder={CONTACT_TEXTS.form.placeholders.name}
                  value={formValues.nombre}
                  onChange={(e) =>
                    setFormValues({ ...formValues, nombre: e.target.value })
                  }
                />
                {formErrors.nombre && (
                  <span className="form-error">{formErrors.nombre}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email_input">
                    {CONTACT_TEXTS.form.labels.email}
                  </label>
                  <input
                    id="email_input"
                    type="email"
                    placeholder={CONTACT_TEXTS.form.placeholders.email}
                    value={formValues.email}
                    onChange={(e) =>
                      setFormValues({ ...formValues, email: e.target.value })
                    }
                  />
                  {formErrors.email && (
                    <span className="form-error">{formErrors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="tel_input">
                    {CONTACT_TEXTS.form.labels.phone}
                  </label>
                  <input
                    id="tel_input"
                    type="tel"
                    placeholder={CONTACT_TEXTS.form.placeholders.phone}
                    value={formValues.telefono}
                    onChange={(e) =>
                      setFormValues({ ...formValues, telefono: e.target.value })
                    }
                  />
                  {formErrors.telefono && (
                    <span className="form-error">{formErrors.telefono}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="msg_input">
                  {CONTACT_TEXTS.form.labels.message}
                </label>
                <textarea
                  id="msg_input"
                  rows="5"
                  placeholder={CONTACT_TEXTS.form.placeholders.message}
                  value={formValues.mensaje}
                  onChange={(e) =>
                    setFormValues({ ...formValues, mensaje: e.target.value })
                  }
                ></textarea>
                {formErrors.mensaje && (
                  <span className="form-error">{formErrors.mensaje}</span>
                )}
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                <span className="pulse-dot"></span>
                {isSubmitting ? "Enviando..." : CONTACT_TEXTS.form.submit}
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      <WhatsAppButton />
    </section>
  );
};
