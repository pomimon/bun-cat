import { getRandomCatFace } from "./index";

const HEART = ["💜"];

function combineCatFaces(): string {
  const cat1 = getRandomCatFace();
  const cat2 = getRandomCatFace();
  return `${cat1}  ${HEART}  ${cat2}`;
}

console.log(combineCatFaces());
