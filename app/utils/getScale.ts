import { FadeInProps } from "../components/animations/fadeIn";

export const getScale = (direction: FadeInProps["direction"]) => {
  return direction === "none" ? "scale-95" : "";
};
