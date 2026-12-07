import { motion, useReducedMotion } from 'motion/react';

export type BlurTextTag = 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';

export interface BlurTextProps {
  text: string;
  as?: BlurTextTag;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Crisp, fast (0.35s) word-level blur/fade entrance on initial load.
 * Renders immediate plain text under prefers-reduced-motion.
 */
export function BlurText({
  text,
  as: Tag = 'h1',
  className = '',
  delay = 0,
  stagger = 0.032,
}: BlurTextProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(' ');

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block will-change-[transform,opacity,filter]"
          initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.35,
            delay: delay + index * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
