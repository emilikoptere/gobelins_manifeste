const zone = document.querySelector(".zone");
const bouton = document.querySelector(".bouton");

bouton.animate(
  [{ rotate: "-10deg" }, { rotate: "10deg" }],
  { duration: 700, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }
);

bouton.style.transition = "translate 0.2s";

zone.addEventListener("mousemove", (e) => {
  const rect = zone.getBoundingClientRect();
  const x = e.clientX - (rect.left + rect.width / 2);
  const y = e.clientY - (rect.top + rect.height / 2);

  bouton.style.translate = `${x * 0.5}px ${y * 0.5}px`;
});

zone.addEventListener("mouseleave", () => {
  bouton.style.translate = "0px 0px";
});