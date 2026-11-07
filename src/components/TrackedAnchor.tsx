"use client";

import React from "react";
import { track } from "@vercel/analytics";

interface TrackedAnchorProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: string;
  eventData?: Record<string, string | number | boolean>;
}

export default function TrackedAnchor({
  eventName,
  eventData,
  onClick,
  children,
  ...rest
}: TrackedAnchorProps) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(eventName, eventData);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}

