import { Image, Text, View } from "nsh";
import { cn } from "../../lib/utils";

export interface QrCodeProps {
  /** Payload encoded in the code (URL, text, wifi string…). */
  value: string;
  /** Rendered size in points. Default: 180 */
  size?: number;
  /** Caption under the code. */
  label?: string;
  className?: string;
}

/**
 * be-ui's AnimatedQrCode on NSH. The web draws a scannable matrix with a
 * settle animation; NSH has no QR encoder, so this renders a real,
 * scannable code from a QR service image (needs the `network`
 * capability or a standalone app). Swap the src for a bundled encoder
 * later without changing the API.
 */
export function QrCode(props: QrCodeProps) {
  const size = props.size ?? 180;
  const src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(props.value)}`;
  return (
    <View accessibilityLabel="QR code" class={cn("items-center gap-2", props.className)}>
      <View class="rounded-2xl bg-white p-3">
        <Image src={src} style={{ width: size, height: size }} />
      </View>
      {props.label ? <Text class="text-xs text-muted-foreground">{props.label}</Text> : null}
    </View>
  );
}
