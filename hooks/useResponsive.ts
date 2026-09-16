import { useWindowDimensions } from "react-native";

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  return {
    width,
    height,
    isTablet: width >= 768,
    isSmallPhone: width < 360,
    isMediumPhone:
      width >= 360 && width < 430,
    isLargePhone: width >= 430,
  };
}
