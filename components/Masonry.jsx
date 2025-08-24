"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import styles from "./Masonry.module.css";

// Responsive hook
const useMedia = (queries, values, defaultValue) => {
  const get = () => {
    if (typeof window === "undefined") return defaultValue;
    const idx = queries.findIndex((q) => window.matchMedia(q).matches);
    return values[idx] ?? defaultValue;
  };
  const [value, setValue] = useState(get);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const handler = () => setValue(get());
    const mqs = queries.map((q) => window.matchMedia(q));
    mqs.forEach((mq) => mq.addEventListener?.("change", handler));
    return () => mqs.forEach((mq) => mq.removeEventListener?.("change", handler));
  }, [queries.join("|")]);
  return value;
};

// Measure container
const useMeasure = () => {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, size];
};

// Preload images
const preloadImages = async (urls) => {
  if (typeof window === "undefined") return;
  await Promise.all(
    urls.map(
      (src) =>
        new Promise((resolve) => {
          const img = new window.Image();
          img.src = src;
          img.onload = img.onerror = () => resolve();
        })
    )
  );
};

const Masonry = ({
  items,
  ease = "power3.out",
  duration = 0.6,
  stagger = 0.05,
  animateFrom = "bottom",
  scaleOnHover = true,
  hoverScale = 0.96,
  blurToFocus = true,
  colorShiftOnHover = false,
  gutter = 16,
}) => {
  // Responsive columns: 2 on mobile, 3–6 on desktops
  const columns = useMedia(
    ["(min-width:1800px)", "(min-width:1500px)", "(min-width:1200px)", "(min-width:900px)"],
    [6, 5, 4, 3],
    2
  );

  const [containerRef, { width }] = useMeasure();
  const [imagesReady, setImagesReady] = useState(false);

  useEffect(() => {
    preloadImages(items.map((i) => i.img)).then(() => setImagesReady(true));
  }, [items]);

  const { grid, containerHeight } = useMemo(() => {
    if (!width || !items.length) return { grid: [], containerHeight: 0 };
    const colHeights = new Array(columns).fill(0);
    const columnWidth = (width - gutter * (columns - 1)) / columns;
    const positioned = items.map((child) => {
      const scaledHeight = child.height * (columnWidth / child.width);
      const col = colHeights.indexOf(Math.min(...colHeights));
      const x = col * (columnWidth + gutter);
      const y = colHeights[col];
      colHeights[col] += scaledHeight + gutter;
      return { ...child, x, y, w: columnWidth, h: scaledHeight };
    });
    return { grid: positioned, containerHeight: Math.max(...colHeights) - gutter };
  }, [columns, items, width, gutter]);

  useLayoutEffect(() => {
    if (containerRef.current) containerRef.current.style.height = `${Math.max(containerHeight, 0)}px`;
  }, [containerHeight, containerRef]);

  const hasMounted = useRef(false);
  const getInitialPosition = (item) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return { x: item.x, y: item.y };
    let direction = animateFrom === "random" ? ["top", "bottom", "left", "right"][Math.floor(Math.random() * 4)] : animateFrom;
    switch (direction) {
      case "top": return { x: item.x, y: -200 };
      case "bottom": return { x: item.x, y: window.innerHeight + 200 };
      case "left": return { x: -200, y: item.y };
      case "right": return { x: window.innerWidth + 200, y: item.y };
      case "center": return { x: rect.width / 2 - item.w / 2, y: rect.height / 2 - item.h / 2 };
      default: return { x: item.x, y: item.y + 100 };
    }
  };

  useLayoutEffect(() => {
    if (!grid.length || !imagesReady) return;
    grid.forEach((item, index) => {
      const selector = `[data-key="${item.id}"]`;
      const toProps = { x: item.x, y: item.y, width: item.w, height: item.h, opacity: 1 };
      if (!hasMounted.current) {
        const from = getInitialPosition(item);
        gsap.fromTo(
          selector,
          { ...from, opacity: 0, filter: blurToFocus ? "blur(10px)" : "none" },
          { ...toProps, filter: blurToFocus ? "blur(0px)" : "none", duration: 0.8, ease: "power3.out", delay: index * stagger }
        );
      } else {
        gsap.to(selector, { ...toProps, duration, ease, overwrite: "auto" });
      }
    });
    hasMounted.current = true;
  }, [grid, imagesReady, blurToFocus, duration, ease, stagger]);

  const handleMouseEnter = (e, item) => {
    const selector = `[data-key="${item.id}"]`;
    scaleOnHover && gsap.to(selector, { scale: hoverScale, duration: 0.25, ease: "power2.out" });
    if (colorShiftOnHover) {
      const overlay = e.currentTarget.querySelector(`.${styles.colorOverlay}`);
      overlay && gsap.to(overlay, { opacity: 0.3, duration: 0.25 });
    }
  };

  const handleMouseLeave = (e, item) => {
    const selector = `[data-key="${item.id}"]`;
    scaleOnHover && gsap.to(selector, { scale: 1, duration: 0.25, ease: "power2.out" });
    if (colorShiftOnHover) {
      const overlay = e.currentTarget.querySelector(`.${styles.colorOverlay}`);
      overlay && gsap.to(overlay, { opacity: 0, duration: 0.25 });
    }
  };

  return (
    <div className="relative">
      {/* Loading overlay */}
      {!imagesReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="loader"></div>
        </div>
      )}

      <div ref={containerRef} className={styles.list} style={{ opacity: imagesReady ? 1 : 0, transition: "opacity 0.5s ease" }}>
        {grid.map((item) => (
          <div
            key={item.id}
            data-key={item.id}
            className={styles.itemWrapper}
            style={{ width: item.w, height: item.h, position: "absolute" }}
            onClick={() => item.url && window.open(item.url, "_blank", "noopener")}
            onMouseEnter={(e) => handleMouseEnter(e, item)}
            onMouseLeave={(e) => handleMouseLeave(e, item)}
          >
            <Image
              src={item.img}
              alt={`Poster ${item.id}`}
              fill
              style={{ objectFit: "cover", borderRadius: "12px" }}
              draggable={false}
            />
            {colorShiftOnHover && <div className={styles.colorOverlay} />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Masonry;
