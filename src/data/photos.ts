export type Photo = {
  id: string;
  src: string;
  caption: string;
  costumeName: string;
};

// Sample content so the demo works with zero setup.
// To use real photos: drop files into `public/photos/` and edit this list.
export const photos: Photo[] = [
  { id: "vampire-bride", src: "/photos/vampire-bride.svg", caption: "She said yes... forever.", costumeName: "Vampire Bride" },
  { id: "pumpkin-king", src: "/photos/pumpkin-king.svg", caption: "All hail the king of the patch.", costumeName: "Pumpkin King" },
  { id: "ghost-duo", src: "/photos/ghost-duo.svg", caption: "Boo from the both of us.", costumeName: "Sheet Ghost Duo" },
  { id: "witch-squad", src: "/photos/witch-squad.svg", caption: "Double, double, toil and trouble.", costumeName: "Witch Squad" },
  { id: "skeleton-crew", src: "/photos/skeleton-crew.svg", caption: "Working ourselves to the bone.", costumeName: "Skeleton Crew" },
  { id: "haunted-dj", src: "/photos/haunted-dj.svg", caption: "Dropping beats from beyond.", costumeName: "Haunted DJ" },
  { id: "zombie-prom", src: "/photos/zombie-prom.svg", caption: "Best night of our afterlives.", costumeName: "Zombie Prom Royalty" },
  { id: "cat-familiar", src: "/photos/cat-familiar.svg", caption: "The witch's manager.", costumeName: "Black Cat Familiar" },
];
