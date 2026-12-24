import type { Transition, Variants } from "motion/react";

export const animationDefaults = {
  duration: 0.5,
  delay: 0,
  distance: 24,
  stagger: 0.12,
  amount: 0.2,
  once: true,
  ease: "easeOut",
} as const;

export type AnimationType =
  | "fade"
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "scale";

interface AnimationOptions {
  distance?: number;
  duration?: number;
  delay?: number;
  ease?: Transition["ease"];
  reducedMotion?: boolean;
}

export function createAnimationVariants(
  animation: AnimationType = "fade-up",
  {
    distance = animationDefaults.distance,
    duration = animationDefaults.duration,
    delay = animationDefaults.delay,
    ease = animationDefaults.ease,
    reducedMotion = false,
  }: AnimationOptions = {},
): Variants {
  if (reducedMotion) {
    return {
      hidden: {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        transition: {
          duration: 0,
          delay: 0,
        },
      },
    };
  }

  const hiddenStates = {
    fade: { opacity: 0 },
    "fade-up": { opacity: 0, y: distance },
    "fade-down": { opacity: 0, y: -distance },
    "fade-left": { opacity: 0, x: distance },
    "fade-right": { opacity: 0, x: -distance },
    scale: { opacity: 0, scale: 0.95 },
  };

  return {
    hidden: hiddenStates[animation],
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration,
        delay,
        ease,
      },
    },
  };
}

export const layoutTransition = {
  duration: 0.42,
  ease: [0.22, 0.75, 0.21, 1],
} satisfies Transition;
