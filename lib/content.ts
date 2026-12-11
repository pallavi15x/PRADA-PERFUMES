import { BASE_PATH } from "./frames";

// EDIT ME — placeholders only. Replace with verified product information.
export const fragrance={
  name:"PRADA [Fragrance Name]",
  intro:"[Edit: a refined introduction to the fragrance, in the maison's own words.]",
  family:"[Edit: fragrance family]",
  notes:{top:"[Edit: top notes]",heart:"[Edit: heart notes]",base:"[Edit: base notes]"},
  bottle:"Faceted triangular crystal glass, black geometric cap. [Edit: refill / finish details]",
  sizes:["[Edit: size]","[Edit: size]","[Edit: size]"],
  discoverHref:"#",collectionHref:"#"
};
// Macro panels are cropped from the supplied frames. Swap `src` for real macro photography when available.
export const macro=[
  {src:`${BASE_PATH}/frames/f0253.webp`,ox:"48% 58%",scale:2.4,cap:"Golden liquid, held in crystal"},
  {src:`${BASE_PATH}/frames/f0295.webp`,ox:"50% 45%",scale:2.2,cap:"Faceted edges"},
  {src:`${BASE_PATH}/frames/f0064.webp`,ox:"50% 12%",scale:3,cap:"The black geometric cap"},
  {src:`${BASE_PATH}/frames/f0358.webp`,ox:"22% 52%",scale:2,cap:"A fine mist"},
  {src:`${BASE_PATH}/frames/f0400.webp`,ox:"30% 25%",scale:2,cap:"White flowers, softly out of focus"}
];
