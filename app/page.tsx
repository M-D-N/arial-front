// app/page.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getRedaktorStraniczyPage } from "@/lib/strapiApi";

type PageState = {
  title: string;
  subtitleHtml: string;
  socials: { url: string; imageUrl: string | null; title?: string }[];
};

export default function HomePage() {
  const [data, setData] = useState<PageState>({
    title: "",
    subtitleHtml: "",
    socials: [],
  });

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

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const res = await getRedaktorStraniczyPage();
        if (alive) setData(res);
      } catch (e) {
        console.error("Failed to load Strapi page data:", e);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  return (
    <div id="wrapper">
      <div id="bg"></div>
      <div id="overlay"></div>

      <div id="main">
        <header id="header">
          <h1>{data.title || "—"}</h1>

          {/* Subtitle у тебя HTML с &nbsp; и буллитами */}
          <p dangerouslySetInnerHTML={{ __html: data.subtitleHtml || "" }} />

          <nav>
            <ul>
              {data.socials.map((s, idx) => (
                <li key={`${s.url}-${idx}`}>
                  <a
                    href={s.url}
                    className="icon"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div className="icon__box">
                      {s.imageUrl ? (
                        <Image
                          width={25}
                          height={25}
                          src={s.imageUrl}
                          alt={s.title ?? "social"}
                          unoptimized
                        />
                      ) : null}
                    </div>

                    {/* label можно сделать красивее: либо title, либо домен */}
                    <span className="label">{s.title ?? "Link"}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <footer id="footer">
          <span className="copyright">
            &copy; {new Date().getFullYear()} Digital-разработка:{" "}
            <a href="https://icorp.uz">iCORP</a>
          </span>
        </footer>
      </div>
    </div>
  );
}
