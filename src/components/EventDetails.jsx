import { motion } from "framer-motion";
import { CalendarDays, Clock, Sparkles } from "lucide-react";

function EventDetails() {
  return (
    <section className="event-details">
      <motion.div
        className="event-details__content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="event-details__eyebrow">Save the date</span>

        <h2>Una noche especial</h2>

        <div className="event-details__ornament">✦</div>

        <div className="event-details__items">
          <div className="event-details__item">
            <CalendarDays size={26} />

            <div>
              <span>Fecha</span>
              <p>15 de enero de 2027</p>
            </div>
          </div>

          <div className="event-details__item">
            <Clock size={26} />

            <div>
              <span>Horario</span>
              <p>16:00 hs</p>
            </div>
          </div>
        </div>

        <p className="event-details__message">
          Nos encantaría compartir este momento tan especial con vos.
        </p>

        <Sparkles className="event-details__sparkle" size={22} />
      </motion.div>
    </section>
  );
}

export default EventDetails;
