import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EVENT_DATE = new Date("2027-01-15T16:00:00").getTime();

function getTimeLeft() {
  const difference = EVENT_DATE - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Días", value: timeLeft.days },
    { label: "Horas", value: timeLeft.hours },
    { label: "Minutos", value: timeLeft.minutes },
    { label: "Segundos", value: timeLeft.seconds },
  ];

  return (
    <section className="countdown">
      <motion.div
        className="countdown__content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="countdown__eyebrow">The countdown begins</span>

        <h2>La espera comienza...</h2>

        <div className="countdown__timer">
          {units.map((unit) => (
            <div className="countdown__unit" key={unit.label}>
              <span className="countdown__number">
                {String(unit.value).padStart(2, "0")}
              </span>

              <span className="countdown__label">{unit.label}</span>
            </div>
          ))}
        </div>

        <p className="countdown__message">
          Cada segundo nos acerca a un día mágico.
        </p>
      </motion.div>
    </section>
  );
}

export default Countdown;
