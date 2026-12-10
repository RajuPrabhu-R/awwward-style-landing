import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";

const FeatureVideo = ({ src, className }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (typeof IntersectionObserver === "undefined") {
      video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      loop
      muted
      playsInline
      preload="metadata"
      className={className}
    />
  );
};

export const BentoTilt = ({ children, className = "" }) => {
  const itemRef = useRef(null);
  const quickToRef = useRef(null);

  useGSAP(
    () => {
      const element = itemRef.current;
      if (!element) return;

      gsap.set(element, { transformPerspective: 700 });
      const tweenConfig = { duration: 0.3, ease: "power2.out" };
      quickToRef.current = {
        rotateX: gsap.quickTo(element, "rotateX", tweenConfig),
        rotateY: gsap.quickTo(element, "rotateY", tweenConfig),
        scale: gsap.quickTo(element, "scale", tweenConfig),
      };
    },
    { scope: itemRef }
  );

  const handleMouseMove = (event) => {
    const qt = quickToRef.current;
    const element = itemRef.current;
    if (!qt || !element) return;

    const { left, top, width, height } = element.getBoundingClientRect();
    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    qt.rotateX((relativeY - 0.5) * 5);
    qt.rotateY((relativeX - 0.5) * -5);
    qt.scale(0.95);
  };

  const handleMouseLeave = () => {
    const qt = quickToRef.current;
    if (!qt) return;

    qt.rotateX(0);
    qt.rotateY(0);
    qt.scale(1);
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

export const BentoCard = ({ src, title, description, isComingSoon }) => {
  const hoverButtonRef = useRef(null);
  const gradientRef = useRef(null);

  const handleMouseMove = (event) => {
    const buttonEl = hoverButtonRef.current;
    const gradientEl = gradientRef.current;
    if (!buttonEl || !gradientEl) return;

    const rect = buttonEl.getBoundingClientRect();
    gradientEl.style.setProperty("--x", `${event.clientX - rect.left}px`);
    gradientEl.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  const handleMouseEnter = () => {
    if (gradientRef.current) {
      gradientRef.current.style.opacity = "1";
    }
  };

  const handleMouseLeave = () => {
    if (gradientRef.current) {
      gradientRef.current.style.opacity = "0";
    }
  };

  return (
    <div className="relative size-full">
      <FeatureVideo
        src={src}
        className="absolute left-0 top-0 size-full object-cover object-center"
      />
      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>
          )}
        </div>

        {isComingSoon && (
          <div
            ref={hoverButtonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="border-hsla relative flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-black px-5 py-2 text-xs uppercase text-white/20"
          >
            {/* Radial gradient hover effect */}
            <div
              ref={gradientRef}
              className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(100px circle at var(--x, 0px) var(--y, 0px), #656fe288, #00000026)",
              }}
            />
            <TiLocationArrow className="relative z-20" />
            <p className="relative z-20">coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Features = () => (
  <section className="bg-black pb-52">
    <div className="container mx-auto px-3 md:px-10">
      <div className="px-5 py-32">
        <p className="font-circular-web text-lg text-blue-50">
          Into the Metagame Layer
        </p>
        <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
          Immerse yourself in a rich and ever-expanding universe where a vibrant
          array of products converge into an interconnected overlay experience
          on your world.
        </p>
      </div>

      <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
        <BentoCard
          src="videos/feature-1.mp4"
          title={
            <>
              radia<b>n</b>t
            </>
          }
          description="A cross-platform metagame app, turning your activities across Web2 and Web3 games into a rewarding adventure."
          isComingSoon
        />
      </BentoTilt>

      <div className="grid h-[135vh] w-full grid-cols-2 grid-rows-3 gap-7">
        <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
          <BentoCard
            src="videos/feature-2.mp4"
            title={
              <>
                zig<b>m</b>a
              </>
            }
            description="An anime and gaming-inspired NFT collection - the IP primed for expansion."
            isComingSoon
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
          <BentoCard
            src="videos/feature-3.mp4"
            title={
              <>
                n<b>e</b>xus
              </>
            }
            description="A gamified social hub, adding a new dimension of play to social interaction for Web3 communities."
            isComingSoon
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
          <BentoCard
            src="videos/feature-4.mp4"
            title={
              <>
                az<b>u</b>l
              </>
            }
            description="A cross-world AI Agent - elevating your gameplay to be more fun and productive."
            isComingSoon
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_2">
          <div className="flex size-full flex-col justify-between bg-violet-300 p-5">
            <h1 className="bento-title special-font max-w-64 text-black">
              M<b>o</b>re co<b>m</b>ing s<b>o</b>on.
            </h1>

            <TiLocationArrow className="m-5 scale-[5] self-end" />
          </div>
        </BentoTilt>

        <BentoTilt className="bento-tilt_2">
          <FeatureVideo
            src="videos/feature-5.mp4"
            className="size-full object-cover object-center"
          />
        </BentoTilt>
      </div>
    </div>
  </section>
);

export default Features;
