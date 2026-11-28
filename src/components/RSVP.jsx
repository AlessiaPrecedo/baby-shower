import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Heart } from "lucide-react";

function RSVP() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("Sí, voy a asistir");

  const handleSubmit = (e) => {
    e.preventDefault();

    const phone = "+5491122510008";

    const message = `¡Hola! Soy ${name}. ${attendance} al baby shower. ¡Gracias por la invitación!`;

    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="rsvp">
      <motion.div
        className="rsvp__content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="rsvp__eyebrow">We are waiting for you</span>

        <h2>¿Venís a celebrar?</h2>

        <Heart className="rsvp__heart" size={25} />

        <p className="rsvp__message">
          Confirmá tu asistencia y acompañanos en este momento tan especial.
        </p>

        <form className="rsvp__form" onSubmit={handleSubmit}>
          <label htmlFor="guest-name">Tu nombre</label>

          <input
            id="guest-name"
            type="text"
            placeholder="Escribí tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="attendance">¿Vas a asistir?</label>

          <select
            id="attendance"
            value={attendance}
            onChange={(e) => setAttendance(e.target.value)}
          >
            <option>Sí, voy a asistir</option>
            <option>No voy a poder asistir</option>
          </select>

          <button type="submit" available={name.trim()}>
            <MessageCircle size={18} />
            Confirmar por WhatsApp
          </button>
        </form>
      </motion.div>
    </section>
  );
}

export default RSVP;
