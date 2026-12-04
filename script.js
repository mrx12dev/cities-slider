const { gsap } = window;

// Guaranteed offline/fallback scenic artwork if external photos fail
const fallbackSVGs = {
  kyoto:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200">
					<defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#134e4a"/><stop offset="100%" stop-color="#062825"/></linearGradient></defs>
					<rect width="800" height="1200" fill="url(#g1)"/>
					<circle cx="400" cy="360" r="140" fill="#f59e0b" opacity="0.85"/>
					<rect x="110" y="0" width="28" height="1200" fill="#10b981" opacity="0.45"/>
					<rect x="210" y="0" width="36" height="1200" fill="#059669" opacity="0.6"/>
					<rect x="610" y="0" width="32" height="1200" fill="#10b981" opacity="0.5"/>
					<rect x="690" y="0" width="22" height="1200" fill="#34d399" opacity="0.35"/>
				</svg>`,
    ),
  santorini:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200">
					<defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="60%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs>
					<rect width="800" height="1200" fill="url(#g2)"/>
					<circle cx="580" cy="240" r="95" fill="#fde047" opacity="0.9"/>
					<path d="M0 720 Q250 640 500 710 T800 680 L800 1200 L0 1200 Z" fill="#f8fafc"/>
					<path d="M220 670 A90 90 0 0 1 400 670 Z" fill="#1d4ed8"/>
				</svg>`,
    ),
  iceland:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200">
					<defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>
					<rect width="800" height="1200" fill="url(#g3)"/>
					<polygon points="0,950 280,420 560,950" fill="#334155"/>
					<polygon points="320,950 620,380 800,950" fill="#475569"/>
					<rect x="360" y="460" width="90" height="740" fill="#7dd3fc" opacity="0.85"/>
				</svg>`,
    ),
};

document.querySelectorAll("img[data-theme]").forEach((img) => {
  img.addEventListener("error", () => {
    const theme = img.getAttribute("data-theme");
    if (fallbackSVGs[theme] && img.src !== fallbackSVGs[theme]) {
      img.src = fallbackSVGs[theme];
    }
  });
});

const buttons = {
  prev: document.querySelector(".btn--left"),
  next: document.querySelector(".btn--right"),
};
const cardsContainerEl = document.querySelector(".cards__wrapper");
const appBgContainerEl = document.querySelector(".app__bg");
const cardInfosContainerEl = document.querySelector(".info__wrapper");
let isAnimating = false;

buttons.next.addEventListener("click", () => swapCards("right"));
buttons.prev.addEventListener("click", () => swapCards("left"));

// Allow clicking left/right side cards directly
cardsContainerEl.addEventListener("click", (e) => {
  const clickedCard = e.target.closest(".card");
  if (!clickedCard) return;
  if (clickedCard.classList.contains("next--card")) swapCards("right");
  if (clickedCard.classList.contains("previous--card")) swapCards("left");
});

// Allow keyboard arrow navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") swapCards("right");
  if (e.key === "ArrowLeft") swapCards("left");
});

function swapCards(direction) {
  if (isAnimating) return;
  isAnimating = true;

  const currentCardEl = cardsContainerEl.querySelector(".current--card");
  const previousCardEl = cardsContainerEl.querySelector(".previous--card");
  const nextCardEl = cardsContainerEl.querySelector(".next--card");

  const currentBgImageEl = appBgContainerEl.querySelector(".current--image");
  const previousBgImageEl = appBgContainerEl.querySelector(".previous--image");
  const nextBgImageEl = appBgContainerEl.querySelector(".next--image");

  changeInfo(direction);
  swapCardsClass();
  removeCardEvents(currentCardEl);

  function swapCardsClass() {
    currentCardEl.classList.remove("current--card");
    previousCardEl.classList.remove("previous--card");
    nextCardEl.classList.remove("next--card");

    currentBgImageEl.classList.remove("current--image");
    previousBgImageEl.classList.remove("previous--image");
    nextBgImageEl.classList.remove("next--image");

    currentCardEl.style.zIndex = "50";
    currentBgImageEl.style.zIndex = "-2";

    if (direction === "right") {
      previousCardEl.style.zIndex = "20";
      nextCardEl.style.zIndex = "30";
      nextBgImageEl.style.zIndex = "-1";

      currentCardEl.classList.add("previous--card");
      previousCardEl.classList.add("next--card");
      nextCardEl.classList.add("current--card");

      currentBgImageEl.classList.add("previous--image");
      previousBgImageEl.classList.add("next--image");
      nextBgImageEl.classList.add("current--image");
    } else if (direction === "left") {
      previousCardEl.style.zIndex = "30";
      nextCardEl.style.zIndex = "20";
      previousBgImageEl.style.zIndex = "-1";

      currentCardEl.classList.add("next--card");
      previousCardEl.classList.add("current--card");
      nextCardEl.classList.add("previous--card");

      currentBgImageEl.classList.add("next--image");
      previousBgImageEl.classList.add("current--image");
      nextBgImageEl.classList.add("previous--image");
    }
  }
}

function changeInfo(direction) {
  let currentInfoEl = cardInfosContainerEl.querySelector(".current--info");
  let previousInfoEl = cardInfosContainerEl.querySelector(".previous--info");
  let nextInfoEl = cardInfosContainerEl.querySelector(".next--info");

  gsap
    .timeline()
    .to([buttons.prev, buttons.next], {
      duration: 0.2,
      opacity: 0.5,
      pointerEvents: "none",
    })
    .to(
      currentInfoEl.querySelectorAll(".text"),
      {
        duration: 0.4,
        stagger: 0.1,
        translateY: "-120px",
        opacity: 0,
      },
      "-=",
    )
    .call(() => {
      swapInfosClass();
      initCardEvents();
    })
    .fromTo(
      direction === "right"
        ? nextInfoEl.querySelectorAll(".text")
        : previousInfoEl.querySelectorAll(".text"),
      {
        opacity: 0,
        translateY: "40px",
      },
      {
        duration: 0.4,
        stagger: 0.1,
        translateY: "0px",
        opacity: 1,
      },
    )
    .to([buttons.prev, buttons.next], {
      duration: 0.2,
      opacity: 1,
      pointerEvents: "all",
      onComplete: () => {
        isAnimating = false;
      },
    });

  function swapInfosClass() {
    currentInfoEl.classList.remove("current--info");
    previousInfoEl.classList.remove("previous--info");
    nextInfoEl.classList.remove("next--info");

    if (direction === "right") {
      currentInfoEl.classList.add("previous--info");
      nextInfoEl.classList.add("current--info");
      previousInfoEl.classList.add("next--info");
    } else if (direction === "left") {
      currentInfoEl.classList.add("next--info");
      nextInfoEl.classList.add("previous--info");
      previousInfoEl.classList.add("current--info");
    }
  }
}

function updateCard(e) {
  const card = e.currentTarget;
  const box = card.getBoundingClientRect();
  const centerPosition = {
    x: box.left + box.width / 2,
    y: box.top + box.height / 2,
  };
  let angle = Math.atan2(e.pageX - centerPosition.x, 0) * (35 / Math.PI);
  gsap.set(card, {
    "--current-card-rotation-offset": `${angle}deg`,
  });
  const currentInfoEl = cardInfosContainerEl.querySelector(".current--info");
  gsap.set(currentInfoEl, {
    rotateY: `${angle}deg`,
  });
}

function resetCardTransforms(e) {
  const card = e.currentTarget;
  const currentInfoEl = cardInfosContainerEl.querySelector(".current--info");
  gsap.set(card, {
    "--current-card-rotation-offset": 0,
  });
  gsap.set(currentInfoEl, {
    rotateY: 0,
  });
}

function initCardEvents() {
  const currentCardEl = cardsContainerEl.querySelector(".current--card");
  currentCardEl.addEventListener("pointermove", updateCard);
  currentCardEl.addEventListener("pointerout", resetCardTransforms);
}

function removeCardEvents(card) {
  card.removeEventListener("pointermove", updateCard);
  card.removeEventListener("pointerout", resetCardTransforms);
}

initCardEvents();

function init() {
  let tl = gsap.timeline();

  tl.to(cardsContainerEl.children, {
    delay: 0.1,
    duration: 0.5,
    stagger: {
      ease: "power4.inOut",
      from: "right",
      amount: 0.1,
    },
    "--card-translateY-offset": "0%",
  })
    .to(
      cardInfosContainerEl
        .querySelector(".current--info")
        .querySelectorAll(".text"),
      {
        delay: 0.3,
        duration: 0.4,
        stagger: 0.1,
        opacity: 1,
        translateY: 0,
      },
    )
    .to(
      [buttons.prev, buttons.next],
      {
        duration: 0.4,
        opacity: 1,
        pointerEvents: "all",
      },
      "-=0.4",
    );
}

// Native image loader with a 2-second failsafe so it never freezes
const waitForImages = () => {
  const images = [...document.querySelectorAll("img")];
  const totalImages = images.length;
  let loadedImages = 0;
  let started = false;
  const loaderEl = document.querySelector(".loader span");

  gsap.set(cardsContainerEl.children, {
    "--card-translateY-offset": "100vh",
  });
  gsap.set(
    cardInfosContainerEl
      .querySelector(".current--info")
      .querySelectorAll(".text"),
    {
      translateY: "40px",
      opacity: 0,
    },
  );
  gsap.set([buttons.prev, buttons.next], {
    pointerEvents: "none",
    opacity: 0,
  });

  const finishLoading = () => {
    if (started) return;
    started = true;
    gsap
      .timeline()
      .to(".loading__wrapper", {
        duration: 0.6,
        opacity: 0,
        pointerEvents: "none",
      })
      .call(() => init());
  };

  const onAssetDone = () => {
    loadedImages++;
    const loadProgress = Math.min(loadedImages / totalImages, 1);
    gsap.to(loaderEl, {
      duration: 0.5,
      scaleX: loadProgress,
      backgroundColor: `hsl(${loadProgress * 120}, 100%, 50%)`,
    });
    if (loadedImages >= totalImages) {
      finishLoading();
    }
  };

  images.forEach((img) => {
    if (img.complete) {
      onAssetDone();
    } else {
      img.addEventListener("load", onAssetDone, { once: true });
      img.addEventListener("error", onAssetDone, { once: true });
    }
  });

  // Failsafe timeout: open slider after 2 seconds even if network is slow/offline
  setTimeout(finishLoading, 2000);
};

waitForImages();
