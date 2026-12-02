import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  minHeight?: string;
  mobileMinHeight?: string;
  tabletMinHeight?: string;
  rootMargin?: string;
  sectionId?: string;
  staggerMs?: number;
};

const DeferredSection = ({
  children,
  minHeight = "720px",
  mobileMinHeight,
  tabletMinHeight,
  rootMargin = "1100px 0px",
  sectionId,
  staggerMs,
}: Props) => {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const placeholderStyle = {
    minHeight,
    "--deferred-mobile-height": mobileMinHeight ?? minHeight,
    "--deferred-tablet-height": tabletMinHeight ?? mobileMinHeight ?? minHeight,
  } as React.CSSProperties;
  const suspenseFallbackStyle = {
    minHeight,
    "--deferred-mobile-height": mobileMinHeight ?? minHeight,
    "--deferred-tablet-height": tabletMinHeight ?? mobileMinHeight ?? minHeight,
  } as React.CSSProperties;

  useEffect(() => {
    if (ready) return;
    const anchor = anchorRef.current;
    if (!anchor || !("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setReady(true);
        observer.disconnect();
      },
      { rootMargin },
    );

    observer.observe(anchor);

    let idleTimer: number | undefined;
    if (typeof staggerMs === "number") {
      idleTimer = window.setTimeout(() => {
        setReady(true);
        observer.disconnect();
      }, staggerMs);
    }

    return () => {
      if (idleTimer !== undefined) window.clearTimeout(idleTimer);
      observer.disconnect();
    };
  }, [ready, rootMargin, staggerMs]);

  return (
    <div
      ref={anchorRef}
      id={!ready ? sectionId : undefined}
      data-deferred-section={sectionId}
      className={ready ? "deferred-section deferred-section-enter" : "deferred-section deferred-section-placeholder"}
      style={ready ? undefined : placeholderStyle}
    >
      {ready ? <Suspense fallback={<div className="deferred-section-placeholder" style={suspenseFallbackStyle} aria-hidden="true" />}>{children}</Suspense> : null}
    </div>
  );
};

export default DeferredSection;
