import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

function Intro() {
  return (
    <section className="intro">
      <div className="intro__moon" />

      <div className="intro__stars">
        <span>✦</span>
        <span>✧</span>
        <span>·</span>
        <span>✦</span>
        <span>✧</span>
      </div>

      <motion.div
        className="intro__content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        <span className="intro__subtitle">A little nightmare is coming...</span>

        <h1>
          Baby
          <span>Shower</span>
        </h1>

        <p className="intro__description">
          Una celebración fuera de este mundo
        </p>

        <motion.a
          href="#invitation"
          className="intro__button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Descubrir invitación
          <ArrowDown size={16} />
        </motion.a>
      </motion.div>

      <span className="intro__bottom-text">WELCOME TO OUR STRANGE WORLD</span>
    </section>
  );
}

export default Intro;
