/*
==============================================================
      _   ___     ___    ____   ____ ____  ___ ____ _____
     | | / \ \   / / \  / ___| / ___|  _ \|_ _|  _ \_   _|
  _  | |/ _ \ \ / / _ \ \___ \| |   | |_) || || |_) || |
 | |_| / ___ \ V / ___ \ ___) | |___|  _ < | ||  __/ | |
  \___/_/   \_\_/_/   \_\____/ \____|_| \_\___|_|    |_|

  WHAT HAPPENS WHEN YOU TAP
==============================================================

  In this file, from top to bottom:
  1. Find the duck   get the big duck from index.html
  2. Looks           the looks the duck can have
  3. Change the look every tap gives the duck the next look

  Try it: change "blue" to "pink" and reload the page.
==============================================================
*/

const bigDuck = document.querySelector("#big-duck");
const looks = ["yellow", "blue", "pink"];
let currentLook = 0;

function showNextLook() {
  currentLook = (currentLook + 1) % looks.length;
  bigDuck.dataset.look = looks[currentLook];
  bigDuck.classList.remove("hop");
  void bigDuck.offsetWidth;
  bigDuck.classList.add("hop");
}

bigDuck.addEventListener("click", showNextLook);
