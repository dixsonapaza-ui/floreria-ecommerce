import "./Support.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null);
  const navigate = useNavigate();

  // Número de WhatsApp (formato internacional sin +)
  const phoneNumber = "51955724530"; // Cambia este número por el real
  const message = encodeURIComponent(
    "¡Hola! Me interesa conocer más sobre sus productos. 🌸"
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  const faqs = [
    {
      id: 1,
      question: "¿Cómo realizo un pedido?",
      answer:
        "Puedes realizar un pedido navegando por nuestros productos, agregándolos al carrito y completando el proceso de checkout. Asegúrate de tener una cuenta creada e iniciar sesión.",
    },
    {
      id: 2,
      question: "¿Cuáles son los métodos de pago disponibles?",
      answer:
        "Aceptamos pagos con tarjeta de crédito y débito. El pago se procesa de forma segura a través de nuestro sistema.",
    },
    {
      id: 3,
      question: "¿Hacen envíos a todo el país?",
      answer:
        "Sí, realizamos envíos a todo el Perú. El tiempo de entrega varía según la ubicación, generalmente de 3 a 7 días hábiles.",
    },
    {
      id: 4,
      question: "¿Puedo cancelar o modificar mi pedido?",
      answer:
        "Puedes cancelar o modificar tu pedido antes de que sea procesado. Una vez que el pedido esté en preparación, contacta con nuestro servicio de atención al cliente.",
    },
    {
      id: 5,
      question: "¿Qué hago si mi producto llega dañado?",
      answer:
        "Si recibes un producto dañado, contáctanos inmediatamente a través de WhatsApp o email. Te enviaremos un reemplazo sin costo adicional.",
    },
    {
      id: 6,
      question: "¿Ofrecen garantía en las plantas?",
      answer:
        "Sí, ofrecemos garantía de 7 días en todas nuestras plantas. Si tu planta no sobrevive en este período, te reemplazamos sin costo adicional.",
    },
    {
      id: 7,
      question: "¿Cómo cuido mis plantas después de recibirlas?",
      answer:
        "Cada planta incluye instrucciones de cuidado. También puedes contactarnos por WhatsApp para recibir asesoría personalizada sobre el cuidado de tus plantas.",
    },
    {
      id: 8,
      question: "¿Tienen tienda física?",
      answer:
        "Actualmente operamos principalmente online, pero puedes visitarnos previa cita. Contáctanos por WhatsApp para coordinar una visita.",
    },
  ];

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleWhatsAppClick = () => {
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="support-container">
      <button className="back-to-home-btn" onClick={() => navigate("/")}>
        ← Volver a Inicio
      </button>
      
      <div className="support-header">
        <h1>Centro de Soporte</h1>
        <p>Estamos aquí para ayudarte 🌸</p>
      </div>

      <div className="support-content">
        {/* Sección de Contacto */}
        <section className="contact-section">
          <h2>¿Necesitas ayuda? Contáctanos</h2>
          <div className="contact-options">
            <div className="contact-card whatsapp-card" onClick={handleWhatsAppClick}>
              <div className="contact-icon whatsapp-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  width="40"
                  height="40"
                >
                  <path
                    fill="currentColor"
                    d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 339.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56 81.2 56 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
                  />
                </svg>
              </div>
              <h3>WhatsApp</h3>
              <p>Respuesta inmediata</p>
              <span className="contact-action">Escribir ahora →</span>
            </div>

            <div 
              className="contact-card email-card" 
              onClick={() => window.location.href = "mailto:dixson.apaza@tecsup.edu.pe?subject=Consulta - Florería Eleganz"}
            >
              <div className="contact-icon email-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                  width="40"
                  height="40"
                >
                  <path
                    fill="currentColor"
                    d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"
                  />
                </svg>
              </div>
              <h3>Email</h3>
              <p>contacto@floreriaeleganz.com</p>
              <span className="contact-action">Enviar email →</span>
            </div>

            <div className="contact-card hours-card">
              <div className="contact-icon hours-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                  width="40"
                  height="40"
                >
                  <path
                    fill="currentColor"
                    d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"
                  />
                </svg>
              </div>
              <h3>Horarios</h3>
              <p>Lun - Sáb: 9:00 AM - 7:00 PM</p>
              <p>Domingo: 10:00 AM - 5:00 PM</p>
            </div>
          </div>
        </section>

        {/* Sección de Preguntas Frecuentes */}
        <section className="faq-section">
          <h2>Preguntas Frecuentes</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className={`faq-item ${openFaq === faq.id ? "open" : ""}`}
              >
                <div
                  className="faq-question"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <h3>{faq.question}</h3>
                  <span className="faq-icon">
                    {openFaq === faq.id ? "−" : "+"}
                  </span>
                </div>
                {openFaq === faq.id && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

