import { Dimensions, PixelRatio } from "react-native";

const { width, height } = Dimensions.get("window");

const guidelineWidth = 390;
const guidelineHeight = 844;

export const screenWidth = width;
export const screenHeight = height;

export const wp = (size: number) =>
  (width / guidelineWidth) * size;

export const hp = (size: number) =>
  (height / guidelineHeight) * size;

export const fp = (size: number) =>
  PixelRatio.roundToNearestPixel(
    (width / guidelineWidth) * size
  );

export const isSmallPhone = width < 360;
export const isTablet = width >= 768;