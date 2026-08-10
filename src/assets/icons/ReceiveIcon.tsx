import { forwardRef } from "react";
import type { ComponentProps } from "react";

export const ReceiveIcon = forwardRef<
  SVGSVGElement,
  Omit<ComponentProps<"svg">, "ref">
>(function ReceiveIcon(props, ref) {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      ref={ref}
      {...props}
    >
      <path
        d="M14.9863 56.9863L56.9863 14.9863"
        stroke="currentColor"
        strokeWidth="3"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.001 26.251V57.061H45.811"
        stroke="currentColor"
        strokeWidth="3"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});
