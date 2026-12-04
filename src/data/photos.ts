export type Photo = {
  id: string;
  src: string;
  caption: string;
  costumeName: string;
};

// Gallery content: photorealistic portraits generated for the Haunted Gallery.
// Files live in `public/photos/` — drop new files there and edit this list.
export const photos: Photo[] = [
  { id: "vampire-bride", src: "/photos/vampire-bride.jpg", caption: "She said yes... forever.", costumeName: "Vampire Bride" },
  { id: "pumpkin-king", src: "/photos/pumpkin-king.jpg", caption: "All hail the king of the patch.", costumeName: "Pumpkin King" },
  { id: "ghost-duo", src: "/photos/ghost-duo.jpg", caption: "Boo from the both of us.", costumeName: "Sheet Ghost Duo" },
  { id: "witch-squad", src: "/photos/witch-squad.jpg", caption: "Double, double, toil and trouble.", costumeName: "Witch Squad" },
  { id: "skeleton-crew", src: "/photos/skeleton-crew.jpg", caption: "Working ourselves to the bone.", costumeName: "Skeleton Crew" },
  { id: "haunted-dj", src: "/photos/haunted-dj.jpg", caption: "Dropping beats from beyond.", costumeName: "Haunted DJ" },
  { id: "zombie-prom", src: "/photos/zombie-prom.jpg", caption: "Best night of our afterlives.", costumeName: "Zombie Prom Royalty" },
  { id: "cat-familiar", src: "/photos/cat-familiar.jpg", caption: "The witch's manager.", costumeName: "Black Cat Familiar" },
];
