const homeContainer = document.getElementById("text");
const projectContainer = document.getElementById("text2");
const galleryContainer = document.getElementById("gallery");

if (homeContainer) {
  homeContainer.innerHTML = `
  <div class="nav"> 
    <nav id="nav">
      <a href="index.html">Home</a>
      <a href="projects.html">Past Projects</a>
      <a href="gallery.html">Gallery</a>
    </nav>
  </div>
  <div class="title">
    <h1>. ݁˖  ݁𖥔˖₊‧. Ashton Maloney's Portfolio .‧₊˖ ݁𖥔 ݁˖ .</h1>
  </div>
  <div class="heading">
    <p class="p">Welcome to my portfolio! 
      <br> 
    Here you will find the work I have done during the years 2023 through 2026. All of these projects were made in the several DIGIT classes I took during my time at Penn State Behrend.
    </p>
  </div>
  <h2>. ݁˖  ݁𖥔˖₊‧. About Me .‧₊˖ ݁𖥔 ݁˖ .</h2>
  <div class="body">
    <p class="p2">Hello! My name is Ashton Maloney, I use He/Him and currently, December 2026, I am a senior Digital Media, Arts, and Technology, aka DIGIT, major at Penn State Behrend. 
    <br>
    My interests include gaming, photography, and several digital and traditional art forms. I mainly excel at digital character art, but I also do some fibre art such as chrochet.
  </div>
`;
}

if (projectContainer) {
  projectContainer.innerHTML = `
  <div class="nav"> 
    <nav id="nav">
      <a href="index.html">Home</a>
      <a href="projects.html">Past Projects</a>
      <a href="gallery.html">Gallery</a>
    </nav>
  </div>
  <div class="title">
    <h1>. ݁˖  ݁𖥔˖₊‧. Past Projects .‧₊˖ ݁𖥔 ݁˖ .</h1>
  </div>
  <div class="heading">
    <p class="p">These projects are from my time at Penn State Behrend from 2023 through 2027. <br> Most of these projects are made with either Oxygen XML Editor or VSCodium and correspond with the DIGIT class I was taking at the time.</p>
  </div>
  <h2>. ݁˖  ݁𖥔˖₊‧. Web Design .‧₊˖ ݁𖥔 ݁˖ .</h2>
  <div class="body">
    <p class="p2"><a class="link" href="https://ashluvzu.github.io/Portfolio-100/">DIGIT 100 Portfolio</a>: A simple portfolio to learn HTML, CSS, and some very simple inline JavaScript.</p>
  </div>
  <h2>. ݁˖  ݁𖥔˖₊‧. JavaScript .‧₊˖ ݁𖥔 ݁˖ .</h2>
  <div class="body">
    <p class="p2">
      My JavaScript projects focus on the LeafletJS, 11ty, NodeJS, GlobeletJS, and ThreeJS libraries. 
        <br> 
        <br>
      <a class="link" href="https://github.com/spaceTimeExperiments/BabyTimeMapper">BabyTimeMapper</a>: Uses LeafletJS and NodeJs to visual space and time for different events. This is also an education tool for students learning how to edit XML and for advanced students to play with JavaScript. This project is also being used in DIGIT classes 100, 110, and 400.
        <br> 
        <br>
      <a class="link" href="https://ashluvzu.github.io/techIssueResourceGuide_webDesignAndAI/">Tech Issue Resource Guide</a>: Uses 11ty, NodeJS, and GlobeletJS to compile a guide on web design and AI with the use of a Zotero. GlobeletJS was used as a learning project in conjunction with ThreeJS.
    </p>
  </div>
  <h2>. ݁˖  ݁𖥔˖₊‧. Text Encoding and Text analysis .‧₊˖ ݁𖥔 ݁˖ .</h2>
  <div class="body">
    <p class="p2">
      <a class="link" href="https://heheka1.github.io/myImmortal/">My Immortal</a>: An indepth look at how the infamous fanfiction My Immortal was written and how my group-<a class="link" href="https://github.com/heheka1">Knox</a>, <a class="link" href="https://github.com/ams12447-lang">Aya</a>, and I-looked at how frequent and in what ways the characters were referred to by different names.
        <br>
        <br>
      <a class="link" href="https://ashluvzu.github.io/EldenRingLore/">Elden Ring Interactive Map</a>: An indepth look at the characters of the game Elden Ring and how often adjecties were used during their boss fights and npd dialogue. This uses a JSON file of every line of dialogue for the characters and some JavaScript to put them into popups within a custom LeafLet map. I also used cytoscape to visualize the use of the adjectives in the dialogue.
    </p>
  </div>
  <div class="foot">
    <p class="p3">
      ⋆⭒⋆ Check out my gallery for some images of these projects! ⋆⭒⋆
    </p>
  </div>
`;
}
if (galleryContainer) {
  galleryContainer.innerHTML = `
  <div class="nav"> 
    <nav id="nav">
      <a href="index.html">Home</a>
      <a href="projects.html">Past Projects</a>
      <a href="gallery.html">Gallery</a>
    </nav>
  </div>
  </div>
  <div class="title">
    <h1>. ݁˖  ݁𖥔˖₊‧. Gallery .‧₊˖ ݁𖥔 ݁˖ .</h1>
  </div>
  <div class="body">
    <div class="imgGrid">
      <figure>
        <img src="./images/githubProfile.png">
        <figcaption>My GitHub profile</figcaption>
      </figure>
      <figure>
        <img src="./images/portfolio100.png">
        <figcaption>My DIGIT 100 portfolio</figcaption>
      </figure>
      <figure>
        <img src="./images/myImmortal.png">
        <figcaption>My groups My Immortal site</figcaption>
      </figure>
      <figure>
        <img src="./images/eldenRingLore.png">
        <figcaption>One of the maps in my Elden Ring site</figcaption>
      </figure>
      <figure>
        <img src="./images/BabyTimeMapper.png">
        <figcaption>The BabyTimeMapper layout and finished map</figcaption>
      </figure>
      <figure>
        <img src="./images/resourceGuide.png">
        <figcaption>The top of my Tech Issue Resource Guide</figcaption>
      </figure>
      <figure>
        <img src="./images/GlobeletJS.png">
        <figcaption>The GlobeletJS section on my 11ty site</figcaption>
      </figure>
    </div>
  </div>
  `;
}

const svg = document.getElementById("star-background");

function resizeSVG() {
  svg.setAttribute("viewBox", `0 0 ${window.innerWidth} ${window.innerHeight}`);
}

resizeSVG();
window.addEventListener("resize", resizeSVG);

const starCount = 1000;
const fourPointStarCount = 50;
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

  // star.style.setProperty("--delay", Math.random() * 5 + "s");

  star.style.setProperty("--brightness", Math.random() * 0.5 + 0.5);

  svg.appendChild(star);
}

for (let i = 0; i < fourPointStarCount; i++) {
  const group = createFourPointStar();

  const star = group.querySelector("path");

  star.classList.add("star");

  star.style.setProperty("--duration", Math.random() * 5 + 3 + "s");

  // star.style.setProperty("--delay", Math.random() * 5 + "s");

  star.style.setProperty("--brightness", Math.random() * 0.5 + 0.5);

  svg.appendChild(group);
}
