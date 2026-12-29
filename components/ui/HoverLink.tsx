"use client";

import { useState, type ComponentProps } from "react";
import Link from "next/link";

/**
 * A link for lists and menus. An ordinary one loads its page as soon as it is in
 * sight, which together is dozens of requests; this one waits for the mouse, a
 * touch or the keyboard.
 */
export function HoverLink(props: ComponentProps<typeof Link>) {
  const { onPointerEnter, onFocus, ...link } = props;
  const [isWanted, setIsWanted] = useState(false);

  return (
    <Link
      {...link}
      prefetch={isWanted ? null : false}
      onPointerEnter={(event) => {
        setIsWanted(true);
        onPointerEnter?.(event);
      }}
      onFocus={(event) => {
        setIsWanted(true);
        onFocus?.(event);
      }}
    />
  );
}
