import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Round sticker with text on a ring; turns with the page scroll. */
export const RoundStamp = ({ text, className }) => {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 1000], [-14, 150]);

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { scale: 0, rotate: -50 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 190, damping: 14, delay: 0.75 }}
    >
      <svg viewBox="0 0 160 160" width="100%" height="100%" role="img" aria-label={text}>
        <circle cx="80" cy="80" r="78" fill="var(--pop-yellow)" stroke="var(--ink)" strokeWidth="3" />
        <motion.g style={{ rotate: reduced ? 0 : rotate, transformOrigin: "80px 80px" }}>
          <defs>
            <path id="stamp-ring" d="M80 80 m-57 0 a57 57 0 1 1 114 0 a57 57 0 1 1 -114 0" />
          </defs>
          <text
            fill="var(--ink)"
            fontFamily="var(--font-mono)"
            fontSize="15"
            fontWeight="700"
          >
            <textPath href="#stamp-ring" textLength="350" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </motion.g>
        {/* spider, drawn on the 64-unit emblem grid */}
        <g transform="translate(50 49) scale(0.94)" stroke="var(--ink)" fill="none" strokeLinecap="round" strokeWidth="2.8">
          <ellipse cx="32" cy="38" rx="11" ry="14" fill="var(--ink)" stroke="none" />
          <ellipse cx="32" cy="22" rx="8" ry="9" fill="var(--ink)" stroke="none" />
          <path d="M24 18C14 10 8 6 2 4M40 18C50 10 56 6 62 4M22 26C12 24 6 22 1 20M42 26C52 24 58 22 63 20M22 36C12 38 6 42 1 46M42 36C52 38 58 42 63 46M24 46C16 52 10 56 4 60M40 46C48 52 54 56 60 60" />
        </g>
      </svg>
    </motion.div>
  );
};
