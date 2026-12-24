import { barcode } from "@/lib/work";

export default function Barcode({ text }: { text: string }) {
  const { bars, width } = barcode(text);
  return (
    <svg className="barcode" viewBox={`0 0 ${width} 40`} preserveAspectRatio="none" role="img" aria-label={`Barcode that reads ${text}`}>
      {bars.map(([x, w]) => <rect key={x} x={x} width={w} height="40" />)}
    </svg>
  );
}
