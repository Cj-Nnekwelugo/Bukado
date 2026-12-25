export const revealVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
  }
};

export const staggerVariants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.04, staggerChildren: 0.1 }
  }
};

export const heroLineVariants = {
  hidden: { opacity: 0, y: 34, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 90, damping: 14, mass: 0.8 }
  }
};

export const viewportOnce = { once: true, amount: 0.18 };

export const hoverLift = { y: -3 };
export const tapPress = { scale: 0.98 };
