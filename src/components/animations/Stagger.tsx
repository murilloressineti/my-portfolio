import {
  motion,
  stagger as createStagger,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from "motion/react";

import { animationDefaults } from "../../config/animations";

interface StaggerProps extends Omit<
  HTMLMotionProps<"div">,
  "initial" | "animate" | "whileInView" | "variants" | "viewport"
> {
  stagger?: number;
  delay?: number;
  amount?: number | "some" | "all";
  once?: boolean;
  trigger?: "scroll" | "mount";
}

export default function Stagger({
  stagger = animationDefaults.stagger,
  delay = animationDefaults.delay,
  amount = animationDefaults.amount,
  once = animationDefaults.once,
  trigger = "scroll",
  children,
  ...props
}: StaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: shouldReduceMotion
          ? 0
          : createStagger(stagger, {
              startDelay: delay,
            }),
      },
    },
  };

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
