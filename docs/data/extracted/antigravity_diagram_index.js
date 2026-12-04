(function () {
  "use strict";

  const questionFile =
    "115年第4-1次初級AI應用規劃師_第二科_生成式AI應用與規劃_公告試題_20260410164328.pdf";
  const diagrams = {};

  for (let number = 1; number <= 50; number += 1) {
    const paddedNumber = String(number).padStart(2, "0");
    diagrams[`${questionFile}#q${number}`] =
      `data/extracted/antigravity-diagrams/(${paddedNumber})115.4-1.第二科.html`;
  }

  diagrams[
    "115年第4-2次初級AI應用規劃師_第二科_生成式AI應用與規劃_公告試題_20260604212719.pdf#q1"
  ] =
    "data/extracted/antigravity-diagrams/(01)115.4-2.第二科.html";

  window.ANTIGRAVITY_DIAGRAMS = diagrams;
})();
