import clsx from "clsx";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

import Button from "./Button";

const navItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];
const INDICATOR_BARS = [1, 2, 3, 4];

const NavBar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const isNavVisibleRef = useRef(true);
  const rafIdRef = useRef(null);

  const toggleAudioIndicator = () => {
    const nextState = !isAudioPlaying;
    setIsAudioPlaying(nextState);

    const audio = audioElementRef.current;
    if (!audio) return;

    if (nextState) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  useEffect(() => {
    const navEl = navContainerRef.current;
    if (!navEl) return;

    const updateNav = () => {
      rafIdRef.current = null;
      const currentScrollY = window.scrollY;
      const lastScrollY = lastScrollYRef.current;

      if (currentScrollY === lastScrollY) return;

      let nextVisible;

      if (currentScrollY <= 0) {
        nextVisible = true;
        navEl.classList.remove("floating-nav");
      } else if (currentScrollY > lastScrollY) {
        nextVisible = false;
        navEl.classList.add("floating-nav");
      } else {
        nextVisible = true;
        navEl.classList.add("floating-nav");
      }

      lastScrollYRef.current = currentScrollY;

      if (nextVisible !== isNavVisibleRef.current) {
        isNavVisibleRef.current = nextVisible;
        gsap.to(navEl, {
          y: nextVisible ? 0 : -100,
          opacity: nextVisible ? 1 : 0,
          duration: 0.2,
          overwrite: "auto",
        });
      }
    };

    const handleScroll = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(updateNav);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      gsap.killTweensOf(navEl);
    };
  }, []);

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-[background-color,border-color,border-radius] duration-700 sm:inset-x-6"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          {/* Logo and Product button */}
          <div className="flex items-center gap-7">
            <img
              src="/img/logo.png"
              alt="logo"
              decoding="async"
              className="w-10"
            />

            <Button
              id="product-button"
              title="Products"
              rightIcon={<TiLocationArrow />}
              containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1"
            />
          </div>

          {/* Navigation Links and Audio Button */}
          <div className="flex h-full items-center">
            <div className="hidden md:block">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="nav-hover-btn"
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleAudioIndicator}
              aria-label="Toggle background audio"
              aria-pressed={isAudioPlaying}
              className="ml-10 flex cursor-pointer items-center space-x-0.5"
            >
              <audio
                ref={audioElementRef}
                className="hidden"
                src="/audio/loop.mp3"
                preload="none"
                loop
              />
              {INDICATOR_BARS.map((bar) => (
                <div
                  key={bar}
                  className={clsx("indicator-line", {
                    active: isAudioPlaying,
                  })}
                  style={{
                    animationDelay: `${bar * 0.1}s`,
                  }}
                />
              ))}
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default NavBar;

