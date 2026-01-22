"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function HomePage() {
  useEffect(() => {
    document.body.classList.remove("is-preload");

    const preventTouchMove = (e: TouchEvent) => e.preventDefault();
    window.addEventListener("touchmove", preventTouchMove, { passive: false });

    const handleOrientationChange = () => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    window.addEventListener("orientationchange", handleOrientationChange);

    return () => {
      window.removeEventListener("touchmove", preventTouchMove);
      window.removeEventListener("orientationchange", handleOrientationChange);
    };
  }, []);

  return (
    <div id="wrapper">
      <div id="bg"></div>
      <div id="overlay"></div>

      <div id="main">
        <header id="header">
          <h1>Adam Jensen</h1>
          <p>
            Security Chief &nbsp;&bull;&nbsp; Cyborg &nbsp;&bull;&nbsp; Never
            asked for this
          </p>

          <nav>
            <ul>
              <li>
                <a href="#" className="icon">
                  <div className="icon__box">
                    <Image width={25} height={25} src="/assets/twitter.png" alt="Twitter" />
                  </div>
                  <span className="label">Twitter</span>
                </a>
              </li>
              <li>
                <a href="#" className="icon">
                  <div className="icon__box">
                    <Image width={25} height={25} src="/assets/facebook.png" alt="Facebook" />
                  </div>
                  <span className="label">Facebook</span>
                </a>
              </li>
              <li>
                <a href="#" className="icon">
                  <div className="icon__box">
                    <Image width={25} height={25} src="/assets/instagram.png" alt="Instagram" />
                  </div>
                  <span className="label">Instagram</span>
                </a>
              </li>
              <li>
                <a href="#" className="icon">
                  <div className="icon__box">
                    <Image width={25} height={25} src="/assets/github.png" alt="GitHub" />
                  </div>
                  <span className="label">Github</span>
                </a>
              </li>
              <li>
                <a href="#" className="icon">
                  <div className="icon__box">
                    <Image width={25} height={25} src="/assets/email.png" alt="Email" />
                  </div>
                  <span className="label">Email</span>
                </a>
              </li>
            </ul>
          </nav>
        </header>

        <footer id="footer">
          <span className="copyright">
            &copy; {new Date().getFullYear()} Digital-разработка: <a href="https://icorp.uz">iCORP</a>
          </span>
        </footer>
      </div>
    </div>
  );
}
