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

interface StaggerItemProps extends Omit<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "whileInView" | "variants" | "viewport"
> {
  animation?: AnimationType;
  duration?: number;
  distance?: number;
  ease?: Transition["ease"];
}

export default function StaggerItem({
  animation = "fade-up",
  duration = animationDefaults.duration,
  distance = animationDefaults.distance,
  ease = animationDefaults.ease,
  children,
  ...props
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants = createAnimationVariants(animation, {
    duration,
    distance,
    ease,
    reducedMotion: Boolean(shouldReduceMotion),
  });

  return (
    <motion.div {...props} variants={variants}>
      {children}
    </motion.div>
  );
}
