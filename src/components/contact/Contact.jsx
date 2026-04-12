import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import "./Contact.css";
import { validateContactForm } from "../../utils/validations";
import { siteConfig } from "../../utils/config";
import { WhatsAppButton } from "./WhatsAppButton";

export const Contact = () => {
  const [formValues, setFormValues] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });
  const [formErrors, setFormErrors] = useState({});
  return (
    <section id="contacto" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <div className="hero-badge" style={{ marginBottom: "20px" }}>
            <span className="hero-badge-text">Contacto</span>
          </div>
          <h2 className="contact-title">
            Iniciemos una <span>conversación</span>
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
                <h4>Ubicación de Oficina</h4>
                <p>{siteConfig.contact.address}</p>
                <p>{siteConfig.contact.city}</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <Phone size={24} />
              </div>
              <div>
                <h4>Teléfono Directo</h4>
                <p>{siteConfig.contact.phone}</p>
                <p>{siteConfig.contact.schedule}</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <Mail size={24} />
              </div>
              <div>
                <h4>Email de Consultas</h4>
                <p>{siteConfig.contact.email}</p>
              </div>
            </div>

            <div className="contact-logo-wrapper">
              <img
                src="/img/molca1.png"
                alt="Molca Desarrolladora"
                className="contact-brand-logo"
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
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                const errors = validateContactForm(formValues);
                setFormErrors(errors);
                if (Object.keys(errors).length === 0) {
                  alert("Formulario enviado correctamente!");
                  // Limpiamos el formulario tras un envío exitoso
                  setFormValues({
                    nombre: "",
                    email: "",
                    telefono: "",
                    mensaje: "",
                  });
                }
              }}
            >
              <div className="form-group">
                <label>Nombre Completo</label>
                <input
                  type="text"
                  placeholder="Ej: Juan Pérez"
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
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="juan@ejemplo.com"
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
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    placeholder="+54 381..."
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
                <label>Mensaje / Consulta</label>
                <textarea
                  rows="5"
                  placeholder="Cuéntanos en qué unidad estás interesado..."
                  value={formValues.mensaje}
                  onChange={(e) =>
                    setFormValues({ ...formValues, mensaje: e.target.value })
                  }
                ></textarea>
                {formErrors.mensaje && (
                  <span className="form-error">{formErrors.mensaje}</span>
                )}
              </div>
              <button type="submit" className="submit-btn">
                <span className="pulse-dot"></span>
                Enviar Solicitud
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
