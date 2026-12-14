import Link from "next/link";
import { ABOUT_PATH, FOUNDERS } from "@/lib/public/about";

/** Small homepage section introducing the founders, linking to the About page. */
export default function FoundersTeaser() {
  return (
    <section id="about" aria-labelledby="about-title" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="about-title" className="lp-h2">
            Who is behind WortSchicht.
          </h2>
          <p className="lp-body">
            Free German practice for people who came to Germany to work.{" "}
            <Link href={ABOUT_PATH} className="lp-link">
              Read our story
            </Link>
          </p>
        </div>

        <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
          {FOUNDERS.map((f) => (
            <li key={f.name}>
              <Link
                href={ABOUT_PATH}
                className="lp-tile flex items-center gap-4"
                style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-start", textAlign: "left" }}
              >
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[18px] font-bold text-white"
                  style={{ background: f.color }}
                >
                  {f.initials}
                </span>
                <span className="min-w-0">
                  <span className="lp-tile__name block">{f.name}</span>
                  <span className="lp-body block">{f.role}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
