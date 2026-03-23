import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
const BurgerSvg = (props: SvgProps) => (
  <Svg width={32} height={32} viewBox="0 0 32 32" fill="none" {...props}>
    <Path
      d="M4 16H28M4 8H28M4 24H28"
      stroke="#1E1E1E"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default BurgerSvg;
