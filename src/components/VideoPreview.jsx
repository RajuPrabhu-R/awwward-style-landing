import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

export const VideoPreview = ({ children }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const quickToRef = useRef(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !contentRef.current) return;

      gsap.set(sectionRef.current, { transformPerspective: 500 });

      const tweenConfig = { duration: 1, ease: "power1.out" };
      quickToRef.current = {
        sectionX: gsap.quickTo(sectionRef.current, "x", tweenConfig),
        sectionY: gsap.quickTo(sectionRef.current, "y", tweenConfig),
        rotateX: gsap.quickTo(sectionRef.current, "rotationX", tweenConfig),
        rotateY: gsap.quickTo(sectionRef.current, "rotationY", tweenConfig),
        contentX: gsap.quickTo(contentRef.current, "x", tweenConfig),
        contentY: gsap.quickTo(contentRef.current, "y", tweenConfig),
      };
    },
    { scope: sectionRef }
  );

  const handleMouseMove = ({ clientX, clientY, currentTarget }) => {
    const qt = quickToRef.current;
    if (!qt) return;

    const rect = currentTarget.getBoundingClientRect();
    const xOffset = clientX - (rect.left + rect.width / 2);
    const yOffset = clientY - (rect.top + rect.height / 2);

    qt.sectionX(xOffset);
    qt.sectionY(yOffset);
    qt.rotateY(xOffset / 2);
    qt.rotateX(-yOffset / 2);
    qt.contentX(-xOffset);
    qt.contentY(-yOffset);
  };

  const handleMouseLeave = () => {
    const qt = quickToRef.current;
    if (!qt) return;

    qt.sectionX(0);
    qt.sectionY(0);
    qt.rotateY(0);
    qt.rotateX(0);
    qt.contentX(0);
    qt.contentY(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute z-50 size-full overflow-hidden rounded-lg"
      style={{
        perspective: "500px",
      }}
    >
      <div
        ref={contentRef}
        className="origin-center rounded-lg"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </div>
    </section>
  );
};

export default VideoPreview;
