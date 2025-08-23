// pages/posters/index.js
import fs from "fs";
import path from "path";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export async function getStaticProps() {
  const postersDir = path.join(process.cwd(), "public", "posters");

  const files = fs.readdirSync(postersDir).filter((file) =>
    /\.(png|jpe?g|webp)$/i.test(file)
  );

  const posters = files.map((file) => ({
    src: `/posters/${file}`,
    alt: file.replace(/\.(png|jpe?g|webp)$/i, ""),
  }));

  return {
    props: {
      posters,
    },
  };
}

export default function PostersPage({ posters }) {
  const containerRef = useRef(null);
  const [duration, setDuration] = useState(10);

  useEffect(() => {
    if (containerRef.current) {
      const totalWidth = containerRef.current.scrollWidth;
      const speed = 100; // pixels per second (adjust this for comfort)
      setDuration(totalWidth / speed);
    }
  }, []);

  return (
    <div className="w-full h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Infinite loop scroll container */}
      <motion.div
        ref={containerRef}
        className="flex gap-6"
        initial={{ x: 0 }}
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          duration, // ✅ auto-adjusted duration
          ease: "linear",
        }}
      >
        {[...posters, ...posters].map((poster, index) => (
          <motion.div
            key={index}
            className="relative flex-shrink-0 rounded-xl overflow-hidden shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src={poster.src}
              alt={poster.alt}
              width={300}
              height={400}
              className="object-contain h-[300px] w-auto rounded-xl"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
