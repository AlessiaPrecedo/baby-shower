import { motion } from "framer-motion";

const stars = [
  { top: "15%", left: "12%", delay: 1.2 },
  { top: "22%", left: "78%", delay: 2 },
  { top: "38%", left: "88%", delay: 2.8 },
  { top: "48%", left: "18%", delay: 3.4 },
  { top: "68%", left: "82%", delay: 4 },
  { top: "75%", left: "28%", delay: 4.6 },
  { top: "32%", left: "48%", delay: 2.4 },
  { top: "85%", left: "62%", delay: 5 },
];

function Intro() {
  const discoverInvitation = () => {
    document.getElementById("invitation")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="intro" id="intro">
      {/* Portada */}
      <div className="intro__background" aria-hidden="true">
        <span className="intro__backdrop"></span>
        <span className="intro__mist"></span>
        <span className="intro__artwork"></span>
      </div>

      {/* Estrellas */}
      <div className="intro__stars" aria-hidden="true">
        {stars.map((star, index) => (
          <motion.span
            key={index}
            className="intro__star"
            style={{
              top: star.top,
              left: star.left,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{
              duration: 1.8,
              delay: star.delay,
              ease: "easeInOut",
            }}
          >
            ✦
          </motion.span>
        ))}
      </div>

      {/* Contenido */}
      <motion.div
        className="intro__content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3, delay: 1 }}
      >
        <p className="intro__subtitle">Se acerca una pequeña pesadilla...</p>

        <h1 className="intro__title">Baby Shower</h1>

        <p className="intro__description">
          Una pequeña criatura está por llegar
        </p>

        <motion.button
          className="intro__button"
          onClick={discoverInvitation}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 4 }}
        >
          Descubrir invitación
        </motion.button>
      </motion.div>
    </section>
  );
}

export default Intro;
