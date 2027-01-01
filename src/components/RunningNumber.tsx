import { useRef } from "react";
import { useInView } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";

// 1 Jan 2027 (Elena): numbers run up when they come into view, like a dashboard. Words around them stay ("3 live", "2 years", "5–8").
const RunningNumber = ({ value, className, style }: { value: string; className?: string; style?: React.CSSProperties }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const nums = value.match(/\d+/g) || [];
  const a = useCountUp(Number(nums[0] || 0), 1400, inView);
  const b = useCountUp(Number(nums[1] || 0), 1600, inView);
  let i = 0;
  const shown = value.replace(/\d+/g, () => String(i++ === 0 ? a : b));
  return <div ref={ref} className={(className || "") + " tabular-nums"} style={style}>{shown}</div>;
};

export default RunningNumber;
