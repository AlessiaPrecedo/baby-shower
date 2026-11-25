import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";

function Location() {
  const address = "Dirección del evento, Buenos Aires";

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section className="location">
      <motion.div
        className="location__content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="location__eyebrow">Where the magic happens</span>

        <h2>¿Dónde nos encontramos?</h2>

        <MapPin className="location__icon" size={34} />

        <p className="location__address">{address}</p>

        <p className="location__message">
          Te esperamos para compartir una noche llena de magia y momentos
          especiales.
        </p>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="location__button"
        >
          <Navigation size={17} />
          Cómo llegar
        </a>
      </motion.div>
    </section>
  );
}

export default Location;
