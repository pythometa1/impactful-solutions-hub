import strategy from "@/assets/svc-strategy.jpg";
import creative from "@/assets/svc-creative.jpg";
import growth from "@/assets/svc-growth.jpg";
import web from "@/assets/svc-web.jpg";
import reach from "@/assets/svc-reach.jpg";
import type { Service } from "./services";

export const groupImage: Record<Service["group"], string> = {
  Strategy: strategy,
  Creative: creative,
  Growth: growth,
  Web: web,
  Reach: reach,
};

export const groupGradient: Record<Service["group"], string> = {
  Strategy: "linear-gradient(135deg, #FF7A2E, #FF3D68)",
  Creative: "linear-gradient(135deg, #FF3D68, #8A7CFF)",
  Growth: "linear-gradient(135deg, #FFAE3D, #FF3D68)",
  Web: "linear-gradient(135deg, #8A7CFF, #4FB6E6)",
  Reach: "linear-gradient(135deg, #FF5B2E, #C24BFF)",
};
