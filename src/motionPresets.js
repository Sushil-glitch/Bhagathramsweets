// Shared, restrained motion presets (durations 0.25 - 0.7s, no bounce).
export const ease = [0.22, 0.61, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

export const stagger = (delay = 0.1, start = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay, delayChildren: start } },
});

export const viewOnce = { once: true, amount: 0.2 };
