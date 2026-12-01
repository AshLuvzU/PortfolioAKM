(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),((e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports))((()=>{var e=document.getElementById(`text`);e.innerHTML=`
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
`;var t=document.getElementById(`star-background`);function n(){t.setAttribute(`viewBox`,`0 0 ${window.innerWidth} ${window.innerHeight}`)}n(),window.addEventListener(`resize`,n);var r=1e3,i=25,a=`http://www.w3.org/2000/svg`;function o(){let e=document.createElementNS(a,`circle`),t=Math.random()*window.innerWidth,n=Math.random()*window.innerHeight;return e.setAttribute(`cx`,t),e.setAttribute(`cy`,n),e.setAttribute(`r`,Math.random()*1.2+.4),e}function s(){let e=document.createElementNS(a,`g`),t=document.createElementNS(a,`path`),n=Math.random()*4+3;t.setAttribute(`d`,`M 0 ${-n}
         Q 0 0 ${n} 0
         Q 0 0 0 ${n}
         Q 0 0 ${-n} 0
         Q 0 0 0 ${-n} Z`);let r=Math.random()*window.innerWidth,i=Math.random()*window.innerHeight;return e.setAttribute(`transform`,`translate(${r}, ${i})`),e.appendChild(t),e}for(let e=0;e<r;e++){let e=o();e.classList.add(`star`),e.style.setProperty(`--duration`,Math.random()*4+2+`s`),e.style.setProperty(`--delay`,Math.random()*5+`s`),e.style.setProperty(`--brightness`,Math.random()*.7+.3),t.appendChild(e)}for(let e=0;e<i;e++){let e=s(),n=e.querySelector(`path`);n.classList.add(`star`),n.style.setProperty(`--duration`,Math.random()*5+3+`s`),n.style.setProperty(`--delay`,Math.random()*5+`s`),n.style.setProperty(`--brightness`,Math.random()*.8+.2),t.appendChild(e)}}))();