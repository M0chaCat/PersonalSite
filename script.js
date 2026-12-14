import { loadTheme } from "./Scripts/themes.js";
import { createScrollbar } from "./Scripts/scrollbar.js";
import { setupAd } from "./Scripts/ad.js";
import {
  initDVDPFP,
  initRandomPFP
} from "./Scripts/pfp.js";
import {
  updateNowPlaying,
  updateNowPlayingGame,
  updateContributions,
  updateStatus
} from "./Scripts/game-music-github.js";

function makeUrl(host) {
  const protocol = window.location.protocol.startsWith("http")
    ? window.location.protocol
    : "https:";

  return protocol + "//" + host;
}

async function testNyaNet() {
  try {
    const res = await fetch(makeUrl("qt.ouppy/response.txt"));

    if (!res.ok) {
      console.error("HTTP error:", res.status);
      return false;
    }

    const text = await res.text();

    if (text.trim() === "hewwo!") {
      return true;
    }

    console.warn("Unexpected response:", text);
    return false;
  } catch {
    console.log("No NyaNet!!");
    return false;
  }
}

const userHasNyaNet = testNyaNet();

document.querySelectorAll(".hover-text").forEach((el) => {
  const nodes = [...el.childNodes];

  nodes.forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE) return;

    const frag = document.createDocumentFragment();

    [...node.textContent].forEach((char) => {
      const span = document.createElement("span");

      span.className = "letter";
      span.innerHTML = char === " " ? "&nbsp;" : char;

      frag.appendChild(span);
    });

    node.replaceWith(frag);
  });
});

const scrollbar = createScrollbar(
  document.getElementById("my-scrollbar")
);

loadTheme();

if (location.pathname === "/") {
  initDVDPFP();
  initRandomPFP();
}

window.addEventListener("load", () => {
  updateNowPlayingGame(makeUrl);
  updateNowPlaying(makeUrl);
  updateContributions(makeUrl);
  updateStatus(makeUrl);
});

Promise.resolve(userHasNyaNet).then((hasNyaNet) => {
  setupAd(hasNyaNet);
});

if (
  window.location.hostname !== "plushiekitty.party" &&
  window.location.hostname !== "localhost" &&
  window.location.hostname !== "127.0.0.1" &&
  window.location.protocol !== "file:"
) {
  const el = document.getElementById("webrings");

  if (el) {
    el.remove();
  }
}
