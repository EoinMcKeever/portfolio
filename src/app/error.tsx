"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap block-space">
      <h1>This page couldn’t load.</h1>
      <div className="actions">
        <button type="button" className="button primary" onClick={reset}>
          Try again
        </button>
        <Link className="button secondary" href="/">
          Return home
        </Link>
      </div>
    </div>
  );
}
