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
