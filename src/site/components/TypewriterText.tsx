import React, { useState, useEffect, useRef } from 'react';

interface TypewriterTextProps {
  /** Single string to type once, or array of strings to cycle through */
  text?: string;
  words?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  loop?: boolean;
  className?: string;
  cursorClassName?: string;
  showCursor?: boolean;
  cursorChar?: string;
  /** Start typing only when scrolled into view (default: true) */
  triggerOnView?: boolean;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  words,
  typingSpeed = 45,
  deletingSpeed = 25,
  pauseDuration = 2200,
  loop,
  className = '',
  cursorClassName = 'text-[#D4AF37]',
  showCursor = true,
  cursorChar = '|',
  triggerOnView = true,
}) => {
  const wordList = words && words.length > 0 ? words : text ? [text] : [];
  const isMultiWord = wordList.length > 1;
  const shouldLoop = loop !== undefined ? loop : isMultiWord;

  const [displayedText, setDisplayedText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStarted, setHasStarted] = useState(!triggerOnView);
  const containerRef = useRef<HTMLSpanElement>(null);

  // Trigger on viewport entry
  useEffect(() => {
    if (!triggerOnView) {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasStarted(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [triggerOnView]);

  useEffect(() => {
    if (!hasStarted || wordList.length === 0) return;

    const currentWord = wordList[wordIndex % wordList.length];

    if (!isDeleting) {
      // Typing phase
      if (displayedText.length < currentWord.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentWord.slice(0, displayedText.length + 1));
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        // Word is fully typed
        if (shouldLoop) {
          const timeout = setTimeout(() => {
            setIsDeleting(true);
          }, pauseDuration);
          return () => clearTimeout(timeout);
        }
      }
    } else {
      // Deleting phase
      if (displayedText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentWord.slice(0, displayedText.length - 1));
        }, deletingSpeed);
        return () => clearTimeout(timeout);
      } else {
        // Word completely cleared, move to next
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % wordList.length);
      }
    }
  }, [
    hasStarted,
    displayedText,
    isDeleting,
    wordIndex,
    wordList,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    shouldLoop,
  ]);

  return (
    <span ref={containerRef} className={`inline-block min-h-[1.1em] ${className}`} aria-label={wordList.join(', ')}>
      <span className="inline-block min-h-[1.1em]">{displayedText || '\u00A0'}</span>
      {showCursor && (
        <span
          className={`inline-block font-mono font-light ml-0.5 animate-pulse ${cursorClassName}`}
          aria-hidden="true"
        >
          {cursorChar}
        </span>
      )}
    </span>
  );
};
