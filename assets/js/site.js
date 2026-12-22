// Contact links carry the address as base64-encoded ROT13 (see the E-Mail entry in hugo.toml).
const rot13 = (s) =>
  s.replace(/[a-z]/gi, (c) => {
    const base = c <= "Z" ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });

document.querySelectorAll("a[data-contact]").forEach((link) => {
  link.href = "mailto:" + rot13(atob(link.dataset.contact));
  link.removeAttribute("data-contact");
});

// Copy buttons stay hidden without JavaScript or clipboard access.
if (navigator.clipboard) {
  document.querySelectorAll(".code").forEach((block) => {
    const button = block.querySelector(".code__copy");
    const code = block.querySelector("pre code");
    if (!button || !code) return;
    button.hidden = false;
    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(code.innerText);
      button.textContent = "Copied";
      setTimeout(() => (button.textContent = "Copy"), 1500);
    });
  });
}

// Table of contents: highlight the section currently at the top of the window.
document.querySelectorAll(".toc").forEach((toc) => {
  const links = [...toc.querySelectorAll("a")];
  const headings = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  const update = () => {
    const current = headings.findLastIndex((h) => h && h.getBoundingClientRect().top < 120);
    links.forEach((a, i) => a.classList.toggle("is-active", i === current));
  };
  addEventListener("scroll", update, { passive: true });
  // Also fires when a language switch reveals the post.
  new ResizeObserver(update).observe(toc.closest(".post"));

  // On small screens the list is a popover; close it once a chapter is picked.
  const panel = toc.querySelector("[popover]");
  links.forEach((a) => a.addEventListener("click", () => panel?.matches(":popover-open") && panel.hidePopover()));
});

// Translated posts contain both languages; the lang attribute of <html> decides which one CSS shows.
const languageButtons = [...document.querySelectorAll("button[data-lang]")];
const setTitle = () => {
  const heading = document.querySelector(`.post[lang="${document.documentElement.lang}"] h1`);
  document.title = document.title.replace(/.*(?= – )/, heading.textContent);
};
languageButtons.forEach((button) =>
  button.addEventListener("click", () => {
    document.documentElement.lang = button.dataset.lang;
    setTitle();
    languageButtons.find((other) => other !== button).focus();
    localStorage.setItem("lang", button.dataset.lang);
  })
);
if (languageButtons.length) setTitle();

// Audio version of a post: the button in the meta line opens a floating player, one per language.
const clock = (seconds) => Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
const players = [...document.querySelectorAll(".player")];
const closePlayer = (player) => {
  player.querySelector("audio").pause();
  player.hidden = true;
};
players.forEach((player) => {
  const audio = player.querySelector("audio");
  const seek = player.querySelector(".player__seek");
  const rate = player.querySelector(".player__rate");
  const opener = document.querySelector(`[aria-controls="${player.id}"]`);
  const toggles = [opener, player.querySelector(".player__play")];

  toggles.forEach((button) =>
    button.addEventListener("click", () => {
      players.filter((other) => other !== player).forEach(closePlayer);
      player.hidden = false;
      if (audio.paused) audio.play();
      else audio.pause();
    })
  );
  ["play", "pause"].forEach((event) =>
    audio.addEventListener(event, () => toggles.forEach((button) => button.setAttribute("aria-pressed", !audio.paused)))
  );

  audio.addEventListener("loadedmetadata", () => {
    seek.max = audio.duration;
    player.querySelector(".player__total").textContent = clock(audio.duration);
  });
  audio.addEventListener("timeupdate", () => {
    seek.value = audio.currentTime;
    seek.style.setProperty("--progress", `${(audio.currentTime / audio.duration) * 100}%`);
    seek.setAttribute("aria-valuetext", clock(audio.currentTime));
    player.querySelector(".player__now").textContent = clock(audio.currentTime);
  });
  seek.addEventListener("input", () => (audio.currentTime = seek.value));
  player.querySelectorAll(".player__skip").forEach((button) =>
    button.addEventListener("click", () => (audio.currentTime += Number(button.dataset.seconds)))
  );
  rate.addEventListener("change", () => (audio.playbackRate = rate.value));

  player.querySelector(".player__close").addEventListener("click", () => {
    closePlayer(player);
    opener.focus({ preventScroll: true });
  });
});
