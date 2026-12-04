"use client";

const reviews = [
  {
    name: "Jordan M.",
    rating: 5,
    title: "A great everyday pick",
    text: "Thoughtful design, easy to use, and exactly what I wanted for daily use.",
  },
  {
    name: "Sam R.",
    rating: 4,
    title: "Solid quality",
    text: "Feels well made and has quickly become part of my everyday routine.",
  },
  {
    name: "Taylor K.",
    rating: 5,
    title: "Would recommend",
    text: "The details are well considered and it works just as described.",
  },
];

export default function Reviews({ productName }: { productName: string }) {
  return (
    <div
      className="review-list"
      aria-label={`Sample customer reviews for ${productName}`}
    >
      {reviews.map((review) => (
        <article className="review" key={review.name}>
          <p aria-label={`${review.rating} out of 5 stars`}>
            {"★".repeat(review.rating)}
          </p>
          <h3 className="review-title">{review.title}</h3>
          <p className="review-text">{review.text}</p>
          <p className="review-text">— {review.name}</p>
        </article>
      ))}
    </div>
  );
}
