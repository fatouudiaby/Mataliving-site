import Image from "next/image";

/*
 * Exécuté pendant la lecture de la page, avant le premier affichage : le site n'apparaît
 * jamais avant l'ouverture. Durées en millisecondes.
 */
const script = `(() => {
  const intro = document.getElementById("ouverture");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    if (reduced || location.hash || sessionStorage.getItem("mataIntro")) return;
    sessionStorage.setItem("mataIntro", "1");
  } catch { return; }

  const [background, mark, light, word] = ["fond", "monogramme", "clair", "nom"]
    .map((part) => intro.querySelector("[data-part=" + part + "]"));
  const ease = "cubic-bezier(.2,.7,.3,1)";
  const show = (element, frames, options) => element.animate(frames, { fill: "both", easing: ease, ...options });
  const close = () => { intro.hidden = true; };

  intro.hidden = false;
  const images = [...intro.querySelectorAll("img")].map((image) => image.decode().catch(() => {}));
  Promise.race([Promise.all(images), new Promise((done) => setTimeout(done, 1200))]).then(() => {
    show(mark, { opacity: [0, 1], scale: [0.93, 1] }, { duration: 650 });
    show(word, { opacity: [0, 1] }, { duration: 550, delay: 220 });
    setTimeout(() => {
      const from = mark.getBoundingClientRect();
      const to = document.querySelector("header [data-logo]")?.getBoundingClientRect();
      intro.style.pointerEvents = "none";
      show(word, { opacity: [1, 0] }, { duration: 300 });
      show(background, { opacity: [1, 0] }, { duration: 550, delay: 180 });
      if (!to?.height) {
        show(mark, { opacity: [1, 0] }, { duration: 400 });
        setTimeout(close, 750);
        return;
      }
      const x = to.left + to.width / 2 - from.left - from.width / 2;
      const y = to.top + to.height / 2 - from.top - from.height / 2;
      show(light, { opacity: [0, 1] }, { duration: 400, delay: 250 });
      show(mark, { translate: ["0 0", x + "px " + y + "px"], scale: [1, to.height / from.height] },
        { duration: 820, easing: "cubic-bezier(.68,0,.22,1)" }).finished.then(close, close);
    }, 1150);
  });
})();`;

/**
 * Ouverture de marque : le logo s'affiche en grand sur fond uni, puis le monogramme rejoint
 * sa place dans l'en-tête. Une fois par visite, jamais si les animations sont réduites ni
 * si l'adresse vise une section. À placer juste avant <Header>.
 */
export function Intro() {
  return (
    <>
      <div
        id="ouverture"
        className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-7"
        aria-hidden="true"
        hidden
        suppressHydrationWarning
      >
        <div data-part="fond" className="absolute inset-0 bg-cream" suppressHydrationWarning />
        <div data-part="monogramme" className="relative w-[min(46vw,15rem)] opacity-0">
          <Image src="/images/monogramme.png" alt="" width={370} height={270} loading="eager" />
          <Image
            data-part="clair"
            className="absolute inset-0 opacity-0"
            src="/images/monogramme-clair.png"
            alt=""
            width={370}
            height={270}
            loading="eager"
          />
        </div>
        <Image
          data-part="nom"
          className="relative w-[min(54vw,17rem)] opacity-0"
          src="/images/mot.png"
          alt=""
          width={460}
          height={100}
          loading="eager"
        />
      </div>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
