import { useEffect, useState } from "react";

import {
  AnimatePresence,
  LazyMotion,
  cubicBezier,
  domAnimation,
  m,
  useReducedMotion,
  type TargetAndTransition,
  type Variants,
} from "motion/react";

import logoMark from "@/assets/logo/logo-mark.svg";
import logoText from "@/assets/logo/logo-text.svg";

type MaskVariant = TargetAndTransition & { WebkitMaskImage: string };

const originalMaskEase = cubicBezier(0.19, 1, 0.22, 1);

// O raio fixo evita o gradiente de raio zero no Safari; p² preserva a trajetória original.
const fixedRadiusMaskEase = (time: number) => {
  const progress = originalMaskEase(time);

  return progress * progress;
};

// Transição de saída
const maskVariants = {
  initial: {
    opacity: 1,
    maskImage:
      "radial-gradient(circle 150vw at 50% 50%, transparent 0%, black 0%)",
    WebkitMaskImage:
      "radial-gradient(circle 150vw at 50% 50%, transparent 0%, black 0%)",
  },
  exit: {
    maskImage:
      "radial-gradient(circle 150vw at 50% 50%, transparent 100%, black 100%)",
    WebkitMaskImage:
      "radial-gradient(circle 150vw at 50% 50%, transparent 100%, black 100%)",
    transition: {
      duration: 1.2,
      ease: fixedRadiusMaskEase,
    },
  },
} satisfies Record<"initial" | "exit", MaskVariant>;

const sessionKey = "portfolioLoaded";
const brandEase = [0.19, 1, 0.22, 1] as const;

const brandVariants: Variants = {
  hidden: { opacity: 0, x: 100 },
  visible: (delay: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay, duration: 0.8, ease: brandEase },
  }),
  exit: {
    opacity: 0,
    filter: "blur(10px)",
    transition: { duration: 0.4 },
  },
};

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(sessionKey) === "true";
  } catch {
    return false;
  }
}

export default function LoadingScreen() {
  const reduceMotion = useReducedMotion();
  const [finished, setFinished] = useState(hasSeenIntro);
  const showIntro = reduceMotion === false && !finished;

  useEffect(() => {
    if (!showIntro) return;

    const timer = window.setTimeout(() => {
      setFinished(true);
      try {
        sessionStorage.setItem(sessionKey, "true");
      } catch {
        // A abertura ainda termina quando o navegador bloqueia o armazenamento.
      }
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [showIntro]);

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {showIntro && (
          <m.div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-100 flex items-center justify-center overflow-hidden bg-gray-900 [body:has(:focus-visible)_&]:hidden"
            variants={maskVariants}
            initial="initial"
            exit={
              reduceMotion ? { opacity: 0, transition: { duration: 0 } } : "exit"
            }
            style={{ maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat" }}
          >
            <div className="flex items-center gap-4 md:gap-5">
              <m.div
                variants={brandVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                custom={0}
                className="shrink-0"
              >
                <img
                  src={logoMark}
                  alt=""
                  width={78}
                  height={87}
                  className="h-8 w-auto md:h-11"
                />
              </m.div>
              <m.div
                variants={brandVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                custom={0.6}
              >
                <img
                  src={logoText}
                  alt=""
                  width={515}
                  height={31}
                  className="h-4 w-auto md:h-6"
                />
              </m.div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
