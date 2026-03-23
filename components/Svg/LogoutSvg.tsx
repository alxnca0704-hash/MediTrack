import * as React from "react";
import Svg, {
    Defs,
    Image,
    Pattern,
    Rect,
    SvgProps,
    Use,
} from "react-native-svg";
const LogoutSvg = (props: SvgProps) => (
  <Svg width={34} height={34} viewBox="0 0 34 34" fill="none" {...props}>
    <Rect width={34} height={34} fill="url(#pattern0_82_319)" />
    <Defs>
      <Pattern
        id="pattern0_82_319"
        patternContentUnits="objectBoundingBox"
        width={1}
        height={1}
      >
        <Use xlinkHref="#image0_82_319" transform="scale(0.01)" />
      </Pattern>
      <Image
        id="image0_82_319"
        width={100}
        height={100}
        preserveAspectRatio="none"
        xlinkHref="data:image/png;base64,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"
      />
    </Defs>
  </Svg>
);
export default LogoutSvg;
