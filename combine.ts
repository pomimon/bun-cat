import { getRandomCatFace } from "./index";

const HEART = "💜";

function combineCatFaces(): string {
  const cat1 = getRandomCatFace();
  const cat2 = getRandomCatFace();
  return `${cat1}  ${HEART}  ${cat2}`;
}

function buncat() {
  const face: string = getRandomCatFace();
  const size: number = face.length;

  const topLine = `╭${"─".repeat(size)}╮`;
  const midLine = ` ${face} `;
  const botLine = `╰${"─".repeat(size)}╯`;

  return [topLine, midLine, botLine].join("\n");
}

console.log(buncat());
