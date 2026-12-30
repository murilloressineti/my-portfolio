import { useRef, type ReactNode } from "react";

import { motion, useReducedMotion, useScroll, type MotionStyle, type MotionValue } from "motion/react";

interface TimelineProps {
  className: string;
  children: ReactNode;
}

export default function Timeline(props: TimelineProps) {
  const reduced = useReducedMotion();

  return reduced ? <ol role="list" {...props} /> : <ProgressTimeline {...props} />;
}

function ProgressTimeline({ className, children }: TimelineProps) {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 82%", "end 65%"],
  });

  const style: MotionStyle & { "--progress": MotionValue<number> } = {
    "--progress": scrollYProgress,
  };

  return (
    <motion.ol
      ref={list}
      role="list"
      className={`timeline relative ${className}`}
      style={style}
    >
      {children}
    </motion.ol>
  );
}
