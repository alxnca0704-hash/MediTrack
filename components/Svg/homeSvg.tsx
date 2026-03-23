import * as React from "react";
import Svg, {
    Defs,
    Image,
    Pattern,
    Rect,
    SvgProps,
    Use,
} from "react-native-svg";
const HomeSvg = (props: SvgProps) => (
  <Svg width={40} height={40} viewBox="0 0 40 40" fill="none" {...props}>
    <Rect width={40} height={40} fill="url(#pattern0_42_256)" />
    <Defs>
      <Pattern
        id="pattern0_42_256"
        patternContentUnits="objectBoundingBox"
        width={1}
        height={1}
      >
        <Use xlinkHref="#image0_42_256" transform="scale(0.01)" />
      </Pattern>
      <Image
        id="image0_42_256"
        width={100}
        height={100}
        preserveAspectRatio="none"
        xlinkHref="data:image/png;base64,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"
      />
    </Defs>
  </Svg>
);
export default HomeSvg;
