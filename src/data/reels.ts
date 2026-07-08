import reel1 from "@/assets/reel-1.jpg";
import reel2 from "@/assets/reel-2.jpg";
import reel3 from "@/assets/reel-3.jpg";
import reel4 from "@/assets/reel-4.jpg";
import reel5 from "@/assets/reel-5.jpg";
import reel6 from "@/assets/reel-6.jpg";

export type Reel = {
  id: string;
  cover: string;
  title: string;
  category: string;
  permalink: string;
};

export const reels: Reel[] = [
  { id: "r1", cover: reel1, title: "A day in a Pune street kitchen", category: "Food", permalink: "https://www.instagram.com/" },
  { id: "r2", cover: reel2, title: "Linen season lookbook", category: "Fashion", permalink: "https://www.instagram.com/" },
  { id: "r3", cover: reel3, title: "Slow morning, faster growth", category: "Lifestyle", permalink: "https://www.instagram.com/" },
  { id: "r4", cover: reel4, title: "Rooms that sell themselves", category: "Interiors", permalink: "https://www.instagram.com/" },
  { id: "r5", cover: reel5, title: "Warmup rituals for peak weeks", category: "Fitness", permalink: "https://www.instagram.com/" },
  { id: "r6", cover: reel6, title: "The one-ring wardrobe", category: "Jewelry", permalink: "https://www.instagram.com/" },
  { id: "r7", cover: reel2, title: "Behind a launch campaign", category: "Behind the scenes", permalink: "https://www.instagram.com/" },
  { id: "r8", cover: reel1, title: "How a hook is really written", category: "Craft", permalink: "https://www.instagram.com/" },
];
