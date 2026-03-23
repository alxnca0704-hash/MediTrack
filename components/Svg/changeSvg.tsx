import * as React from "react";
import Svg, {
    Defs,
    Image,
    Pattern,
    Rect,
    SvgProps,
    Use,
} from "react-native-svg";
const ChangeSvg = (props: SvgProps) => (
  <Svg width={34} height={34} viewBox="0 0 34 34" fill="none" {...props}>
    <Rect width={34} height={34} fill="url(#pattern0_82_316)" />
    <Defs>
      <Pattern
        id="pattern0_82_316"
        patternContentUnits="objectBoundingBox"
        width={1}
        height={1}
      >
        <Use xlinkHref="#image0_82_316" transform="scale(0.01)" />
      </Pattern>
      <Image
        id="image0_82_316"
        width={100}
        height={100}
        preserveAspectRatio="none"
        xlinkHref="data:image/png;base64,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"
      />
    </Defs>
  </Svg>
);
export default ChangeSvg;
