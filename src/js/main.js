const container = document.getElementById("text");
container.innerHTML = `
  <div class="title">
    <h1>.‧₊˖ ݁𖥔 ݁˖ . Ashton Maloney's Portfolio .‧₊˖ ݁𖥔 ݁˖ .</h1>
  </div>
  <div class="nav"> 
    <nav>
      <a href="https://ashluvzu.github.io/Portfolio-100/">DIGIT 100</a>
      <a href="https://heheka1.github.io/myImmortal/">My Immortal</a>
      <a href="https://ashluvzu.github.io/EldenRingLore/">Elden Ring Interactive Map</a>
      <a href="https://ashluvzu.github.io/PortfolioAKM/">You Are Here!</a>
      <a href="https://github.com/spaceTimeExperiments/BabyTimeMapper">BabyTimeMapper</a>
      <a href="https://ashluvzu.github.io/techIssueResourceGuide_webDesignAndAI/">Tech Issue Resource Guide</a>
    </nav>
  </div>
  <div class="heading">
    <p class="p">Hello! My name is Ashton Maloney, I use He/Him and currently, December 2026, I am a senior Digital Media, Arts, and Technology, aka DIGIT, major at Penn State Behrend.</p>
    <p class="p">Welcome to my portfolio, here you will find the work I have done during the years 2023 through 2027. All of these projects were made in the several DIGIT classes I took during my time at Penn State Behrend.</p>
  </div>
`;

const svg = document.getElementById("star-background");

function resizeSVG() {
  svg.setAttribute("viewBox", `0 0 ${window.innerWidth} ${window.innerHeight}`);
}

resizeSVG();
window.addEventListener("resize", resizeSVG);

const starCount = 1000;
const fourPointStarCount = 25;
const svgNS = "http://www.w3.org/2000/svg";

function createCircle() {
  const star = document.createElementNS(svgNS, "circle");

  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;

  star.setAttribute("cx", x);
  star.setAttribute("cy", y);
  star.setAttribute("r", Math.random() * 1.2 + 0.4);

  return star;
}

function createFourPointStar() {
  const group = document.createElementNS(svgNS, "g");
  const star = document.createElementNS(svgNS, "path");

  const size = Math.random() * 4 + 3;

  star.setAttribute(
    "d",
    `M 0 ${-size}
         Q 0 0 ${size} 0
         Q 0 0 0 ${size}
         Q 0 0 ${-size} 0
         Q 0 0 0 ${-size} Z`,
  );

  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;

  group.setAttribute("transform", `translate(${x}, ${y})`);

  group.appendChild(star);

  return group;
}

for (let i = 0; i < starCount; i++) {
  const star = createCircle();

  star.classList.add("star");

  star.style.setProperty("--duration", Math.random() * 4 + 2 + "s");

  star.style.setProperty("--delay", Math.random() * 5 + "s");

  star.style.setProperty("--brightness", Math.random() * 0.7 + 0.3);

  svg.appendChild(star);
}

for (let i = 0; i < fourPointStarCount; i++) {
  const group = createFourPointStar();

  const star = group.querySelector("path");

  star.classList.add("star");

  star.style.setProperty("--duration", Math.random() * 5 + 3 + "s");

  star.style.setProperty("--delay", Math.random() * 5 + "s");

  star.style.setProperty("--brightness", Math.random() * 0.8 + 0.2);

  svg.appendChild(group);
}
