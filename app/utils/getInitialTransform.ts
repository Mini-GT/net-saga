import { FadeInProps } from "../components/animations/fadeIn";

export const getInitialTransform = (direction: FadeInProps["direction"]) => {
  switch (direction) {
    case "up":
      return "translate-y-10";
    case "down":
      return "-translate-y-10";
    case "left":
      return "-translate-x-10";
    case "right":
      return "translate-x-10";
    default:
      return "";
  }
};
