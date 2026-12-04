"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <p className="reviews-loading" role="status">
      Loading reviews...
    </p>
  ),
});

export default function ProductReviews({
  productName,
}: {
  productName: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="reviews">
      <h2 className="reviews-heading">Sample customer reviews</h2>
      <p className="reviews-summary">
        Example feedback for the {productName}.
      </p>
      <button
        type="button"
        className="reviews-toggle"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? "Hide reviews" : "Read customer reviews"}
      </button>
      {isOpen && <Reviews productName={productName} />}
    </section>
  );
}
