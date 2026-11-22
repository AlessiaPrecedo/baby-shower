import { motion } from "framer-motion";
import { useState } from "react";
import "./BabyJack.scss";

const reactions = {
  jump: {
    y: [0, -25, 0],
    rotate: [0, -8, 8, 0],
  },

  sleepy: {
    rotate: [0, 12, 0],
    y: [0, 4, 0],
  },

  wiggle: {
    rotate: [0, -12, 12, -8, 0],
    x: [0, -5, 5, -3, 0],
  },

  heart: {
    scale: [1, 1.3, 1],
    y: [0, -10, 0],
  },
};

function BabyJack({
  message = "¡Estoy llegando!",
  position = {},
  variant = "jump",
}) {
  const [isAwake, setIsAwake] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const handleInteraction = () => {
    setIsAwake(!isAwake);
    setIsInteracting(true);

    setTimeout(() => {
      setIsInteracting(false);
    }, 800);
  };

  return (
    <motion.div
      className="baby-jack"
      style={position}
      animate={isInteracting ? reactions[variant] : { y: [0, -4, 0] }}
      transition={
        isInteracting
          ? { duration: 0.8 }
          : { duration: 3, repeat: Infinity, ease: "easeInOut" }
      }
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleInteraction}
    >
      <svg
        className="baby-jack__illustration"
        viewBox="0 0 180 250"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Cabeza */}
        <ellipse cx="90" cy="75" rx="55" ry="62" fill="#F0EDE2" />

        {/* Ojos */}
        <ellipse cx="68" cy="68" rx="13" ry="19" fill="#080710" />
        <ellipse cx="112" cy="68" rx="13" ry="19" fill="#080710" />

        {/* Nariz */}
        <path
          d="M88 91 L82 101 L94 101"
          stroke="#080710"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Sonrisa */}
        <path
          d="M61 111 Q90 133 119 111"
          stroke="#080710"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Costuras */}
        <path
          d="
            M64 108 L60 114
            M72 114 L69 119
            M82 118 L80 123
            M94 118 L96 123
            M105 115 L108 120
            M115 109 L120 114
          "
          stroke="#080710"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Cuello */}
        <rect x="78" y="130" width="24" height="18" fill="#F0EDE2" />

        {/* Torso */}
        <path
          d="M55 145 Q90 133 125 145 L139 205 Q90 220 41 205 Z"
          fill="#080710"
        />

        {/* Solapas */}
        <path d="M72 142 L90 164 L80 180 L62 145" fill="#F0EDE2" />
        <path d="M108 142 L90 164 L100 180 L118 145" fill="#F0EDE2" />

        {/* Rayas del traje */}
        <path
          d="M53 158 L47 185 M66 155 L61 199 M116 155 L121 199 M129 158 L135 185"
          stroke="#F0EDE2"
          strokeWidth="2"
        />

        {/* Brazos */}
        <path
          d="M48 151 L24 184 L31 190"
          stroke="#F0EDE2"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M132 151 L156 184 L149 190"
          stroke="#F0EDE2"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Manos */}
        <circle cx="31" cy="191" r="6" fill="#F0EDE2" />
        <circle cx="149" cy="191" r="6" fill="#F0EDE2" />

        {/* Piernas */}
        <path
          d="M68 207 L62 232 M112 207 L118 232"
          stroke="#F0EDE2"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Zapatos */}
        <ellipse cx="59" cy="237" rx="15" ry="7" fill="#080710" />
        <ellipse cx="121" cy="237" rx="15" ry="7" fill="#080710" />

        {/* Chupete */}
        <g className="baby-jack__pacifier">
          <circle
            cx="90"
            cy="103"
            r="13"
            fill="#30206B"
            stroke="#F0EDE2"
            strokeWidth="3"
          />
          <rect x="84" y="113" width="12" height="8" rx="3" fill="#D5D17A" />
        </g>
      </svg>

      {isAwake && (
        <motion.span
          className="baby-jack__message"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          {message}
        </motion.span>
      )}
    </motion.div>
  );
}

export default BabyJack;
