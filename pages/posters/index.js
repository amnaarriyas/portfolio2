import fs from "fs";
import path from "path";
import dynamic from "next/dynamic";
import sizeOf from "image-size";

const Masonry = dynamic(() => import("../../components/Masonry"), { ssr: false });

export async function getStaticProps() {
  const postersDir = path.join(process.cwd(), "public", "posters");
  const files = fs
    .readdirSync(postersDir)
    .filter((file) => /\.(png|jpe?g|webp)$/i.test(file));

  const items = files.map((file, index) => {
    const absPath = path.join(postersDir, file);
    const buffer = fs.readFileSync(absPath);

    let width = 1000;
    let height = 1500;

    try {
      const dimensions = sizeOf(buffer);
      width = dimensions.width || width;
      height = dimensions.height || height;
    } catch (err) {
      console.warn(`Failed to get size for ${file}: ${err.message}`);
    }

    return {
      id: index,
      img: `/posters/${file}`,
      url: `/posters/${file}`,
      width,
      height,
    };
  });

  return { props: { items } };
}


export default function PostersPage({ items }) {
  return (
    <Masonry
      items={items}
      animateFrom="bottom"
      blurToFocus
      scaleOnHover
      hoverScale={0.97}
      colorShiftOnHover
      gutter={16}
    />
  );
}
