import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
} from "motion/react";

import {
  animationDefaults,
  createAnimationVariants,
  type AnimationType,
} from "../../config/animations";

interface RevealProps extends Omit<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "whileInView" | "variants" | "viewport"
> {
  animation?: AnimationType;
  duration?: number;
  delay?: number;
  distance?: number;
  ease?: Transition["ease"];
  amount?: number | "some" | "all";
  once?: boolean;
  trigger?: "scroll" | "mount";
}

export default function Reveal({
  animation = "fade-up",
  duration = animationDefaults.duration,
  delay = animationDefaults.delay,
  distance = animationDefaults.distance,
  ease = animationDefaults.ease,
  amount = animationDefaults.amount,
  once = animationDefaults.once,
  trigger = "scroll",
  children,
  ...props
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants = createAnimationVariants(animation, {
    duration,
    delay,
    distance,
    ease,
    reducedMotion: Boolean(shouldReduceMotion),
  });

  return (
    <motion.div
      {...props}
      variants={variants}
      initial={shouldReduceMotion ? false : "hidden"}
      animate={
        shouldReduceMotion || trigger === "mount" ? "visible" : undefined
      }
      whileInView={
        !shouldReduceMotion && trigger === "scroll" ? "visible" : undefined
      }
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
}
