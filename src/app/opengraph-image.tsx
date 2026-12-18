import { renderOg, ogSize } from "@/lib/og";

export const alt = "Atamu Social Club of Nigeria: Unity & Progress since 1991";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    kicker: "Urhobo socio-cultural club · Lagos · Since 1991",
    title: "Unity & Progress.",
    sub: "We gather. We teach. We heal. Join the next chapter.",
  });
}
