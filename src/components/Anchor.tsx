/* @jsxImportSource @solidjs/web */
import "solid-js";

import type { JSX } from "@solidjs/web";

import styles from "./Anchor.module.css";

export default function Anchor(
  props: JSX.AnchorHTMLAttributes<HTMLAnchorElement>,
) {
  return (
    <a {...props} class={styles.anchor}>
      {props.children}
    </a>
  );
}
