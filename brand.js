(() => {
  const flower = document.querySelector(".heroArtwork .brand-flower");
  if (typeof flower?.animate !== "function") return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let animation;
  let direction = 1;

  function sway(from) {
    const previous = animation;
    const to = direction * (1 + Math.random() * 2.2);
    direction *= -1;
    animation = flower.animate(
      [{transform: `rotate(${from}deg)`}, {transform: `rotate(${to}deg)`}],
      {duration: 3400 + Math.random() * 3000, easing: "ease-in-out", fill: "forwards"}
    );
    previous?.cancel();
    animation.onfinish = () => {
      sway(to);
      syncMotion();
    };
  }

  function syncMotion() {
    if (reduced.matches) {
      animation?.cancel();
      animation = undefined;
    } else if (document.hidden || document.body.classList.contains("paused")) {
      animation?.pause();
    } else if (!animation) {
      sway(0);
    } else if (animation.playState === "paused") {
      animation.play();
    }
  }

  reduced.addEventListener("change", syncMotion);
  document.addEventListener("visibilitychange", syncMotion);
  new MutationObserver(syncMotion).observe(document.body, {attributes: true, attributeFilter: ["class"]});
  syncMotion();
})();
