import avif320 from "../assets/portrait/portrait-320.avif";
import avif480 from "../assets/portrait/portrait-480.avif";
import avif682 from "../assets/portrait/portrait-682.avif";
import webp320 from "../assets/portrait/portrait-320.webp";
import webp480 from "../assets/portrait/portrait-480.webp";
import webp682 from "../assets/portrait/portrait-682.webp";

const avif = `${avif320} 320w, ${avif480} 480w, ${avif682} 682w`;
const webp = `${webp320} 320w, ${webp480} 480w, ${webp682} 682w`;

/** Portrait in the smallest size and format that fits. The original is public/sivesh-portrait.png. */
export default function Portrait({ sizes, ...img }) {
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img src={webp682} {...img} />
    </picture>
  );
}
