import { motion } from "framer-motion";
import { Moon, Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <motion.div
        className="footer__content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <Moon className="footer__moon" size={28} />

        <p className="footer__title">A strange little miracle</p>

        <p className="footer__message">
          Gracias por formar parte de esta historia.
        </p>

        <div className="footer__ornament">✦ ───── ✦ ───── ✦</div>

        <span className="footer__signature">
          Hecho con <Heart size={12} /> amor
        </span>
      </motion.div>
    </footer>
  );
}

export default Footer;
