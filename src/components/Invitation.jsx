import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

function Invitation() {
  return (
    <section className="invitation" id="invitation">
      <div className="invitation__scene" aria-hidden="true">
        <div className="invitation__stars">
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
          <span>✧</span>
          <span>·</span>
          <span>✦</span>
        </div>

        <svg
          className="invitation__hill"
          viewBox="0 0 400 180"
          preserveAspectRatio="none"
        >
          <path d="M0 180 C65 145 90 115 125 95 C160 75 185 88 195 65 C205 43 185 25 205 15 C225 5 245 25 230 42 C220 55 210 60 220 75 C245 105 300 120 400 145 L400 180 Z" />
        </svg>
      </div>
      {/* Murciélagos */}
      <div className="invitation__bats">
        <span className="bat bat--one">🦇</span>
        <span className="bat bat--two">🦇</span>
        <span className="bat bat--three">🦇</span>
      </div>

      {/* Zero creado con CSS */}
      <div className="zero" aria-hidden="true">
        <div className="zero__body">
          <div className="zero__ears">
            <span />
            <span />
          </div>

          <div className="zero__eyes">
            <span />
            <span />
          </div>

          <div className="zero__nose" />
        </div>

        <div className="zero__tail" />
      </div>
      {/* Oogie Boogie */}
      <div className="invitation__oogie" aria-hidden="true">
        <img src="/assets/Oogie-boogie.png" alt="" />
      </div>
      <motion.div
        className="invitation__content"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1 }}
      >
        <div className="invitation__frame">
          <span className="invitation__corner invitation__corner--top-left">
            ❧
          </span>
          <span className="invitation__corner invitation__corner--top-right">
            ❧
          </span>

          <div className="invitation__header">
            <span className="invitation__eyebrow">
              A strange little miracle
            </span>

            <Sparkles className="invitation__icon" />
          </div>

          <h2 className="invitation__title">
            You're invited
            <span>to a strange celebration</span>
          </h2>

          <div className="invitation__divider">
            <span>✦</span>
          </div>

          <p className="invitation__text">
            Entre lunas, sombras y sueños, una nueva historia está por comenzar.
          </p>

          <p className="invitation__text">
            Una pequeña criatura está en camino y queremos celebrar su llegada
            junto a las personas que hacen de este mundo un lugar especial.
          </p>

          <p className="invitation__closing">
            Te esperamos para compartir una noche verdaderamente mágica.
          </p>

          <span className="invitation__ornament">✦ ───── ☽ ───── ✦</span>
        </div>

        <span className="invitation__bottom-text">
          SOMETHING WONDERFUL IS COMING
        </span>
      </motion.div>
    </section>
  );
}

export default Invitation;
