(() => {
  const stage = document.getElementById("stage");
  const bar = document.getElementById("bar");
  const count = document.getElementById("count");
  const slides = [...stage.children];
  let current = 0;
  let timer;

  const fit = () => {
    const scale = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `scale(${scale}) translate(-50%, -50%)`;
  };
  const show = (index) => {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => slide.classList.toggle("on", i === current));
    count.textContent = `${current + 1} / ${slides.length}`;
    history.replaceState(null, "", `#${current + 1}`);
  };
  const fromHash = () => show((parseInt(location.hash.slice(1), 10) || 1) - 1);
  const wake = () => {
    bar.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => bar.classList.remove("show"), 2000);
  };
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  };

  addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const onButton = event.target instanceof HTMLButtonElement;
    if (onButton && (event.key === " " || event.key === "Enter")) return;
    if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(event.key)) show(current + 1);
    else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(event.key)) show(current - 1);
    else if (event.key === "Home") show(0);
    else if (event.key === "End") show(slides.length - 1);
    else if (event.key.toLowerCase() === "f") fullscreen();
    else return;
    event.preventDefault();
  });
  stage.parentElement.addEventListener("click", (event) => {
    if (bar.contains(event.target)) return;
    show(current + (event.clientX < innerWidth / 3 ? -1 : 1));
  });
  document.getElementById("prev").onclick = () => show(current - 1);
  document.getElementById("next").onclick = () => show(current + 1);
  document.getElementById("full").onclick = fullscreen;
  addEventListener("pointermove", wake);
  addEventListener("resize", fit);
  addEventListener("hashchange", fromHash);
  fit();
  fromHash();
  wake();
})();
