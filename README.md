# China Cities — 3D Interactive GSAP Card Slider

A sleek, dark-themed 3D perspective card carousel showcasing **Shanghai**, **Chongqing**, and **Beijing**, built with **HTML5**, **CSS3**, and **JavaScript (GSAP 3)**. Features interactive pointer-tilt physics, synchronized blurred ambient backgrounds, and multi-input navigation.

---

## ✨ FEATURES

- **3D Perspective Card Carousel:** Smoothly rotates between foreground and angled side cards (`rotateY(±25deg)`) with depth scaling and opacity transitions.
- **Interactive Pointer-Tilt Physics:** Tracks cursor movement over the active card to dynamically tilt both the card and its floating 3D city typography (`transform-style: preserve-3d`).
- **Synchronized Ambient Backgrounds:** Cross-fades and translates blurred full-bleed background photography (`img1.jpg`–`img3.jpg`) in sync with the active city slide.
- **Multiple Navigation Controls:** Switch slides using the left/right arrow buttons, clicking directly on adjacent side cards, or pressing the `ArrowLeft` / `ArrowRight` keyboard keys.
- **Animated Asset Preloader:** Displays a color-shifting progress bar while preloading images, paired with a 2-second failsafe timeout so the UI never freezes.

---

## 🛠️ LANGUAGES & TECHNOLOGIES USED

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

- **HTML5:** Semantic card deck, city metadata layers, blurred background wrappers, and inline SVG navigation icons.
- **CSS3:** CSS custom properties (`--card-width`, `--card-height`), 3D perspective transforms, responsive breakpoints, and backdrop blur effects.
- **JavaScript:** GSAP 3 timeline animations, pointer tracking, keyboard/click event listeners, and image preloading logic.
- **Libraries & Fonts (CDN):** GSAP 3 (`3.12.5`), Font Awesome, and Google Fonts (`Montserrat`).

---

### 👤 Author

**Mohamed Kammou (MRX)**
- **GitHub:** [@mrx12dev](https://github.com/mrx12dev)
- **LinkedIn:** [Mohamed Kammou](https://www.linkedin.com/in/mohamedkammou/)
- **Email:** [mrxmk700@gmail.com](mailto:mrxmk700@gmail.com)

---

## 📁 PROJECT STRUCTURE

```text
China/
├── index.html      # Main slider layout, city info layers, & SVG arrow symbols
├── style.css       # 3D card perspective, ambient background blur, & loader styles
├── script.js       # GSAP timelines, pointer tilt, keyboard navigation, & preloader
├── img1.jpg        # Shanghai photography
├── img2.jpg        # Chongqing photography
├── img3.jpg        # Beijing photography
└── README.md       # Project documentation
