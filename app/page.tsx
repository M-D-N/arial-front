"use client";

import { useEffect } from "react";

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
                <a href="#" className="icon brands fa-twitter">
                  <span className="label">Twitter</span>
                </a>
              </li>
              <li>
                <a href="#" className="icon brands fa-facebook-f">
                  <span className="label">Facebook</span>
                </a>
              </li>
              <li>
                <a href="#" className="icon brands fa-dribbble">
                  <span className="label">Dribbble</span>
                </a>
              </li>
              <li>
                <a href="#" className="icon brands fa-github">
                  <span className="label">Github</span>
                </a>
              </li>
              <li>
                <a href="#" className="icon solid fa-envelope">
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
