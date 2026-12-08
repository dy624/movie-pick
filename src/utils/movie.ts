import type { Movie, Review } from "../types";

import { movies } from "../data/movies";
import { reviews } from "../data/reviews";

export function formatRuntime(runtime: number | null): string {
  if (runtime === null) {
    return "미정";
  } else {
    return `${Math.floor(runtime / 60)}시간 ${runtime % 60}분`;
  }
}

const review1 = reviews.filter((review) => {
  return review.movieid === 1;
});
const review2 = review1.map((review) => review.rating);

const total = review2.reduce((sum, review) => sum + review, 0);
