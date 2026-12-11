import { movies } from "./data/movies";
import { reviews } from "./data/reviews";
import { formatRuntime } from "./utils/movie";

function App() {
  const selectedMovie = movies[0];
  const filtered = reviews.filter(
    (review) => review.movieid === selectedMovie.id,
  );

  const ratedReviews = filtered.filter((review) => review.rating !== null);
  const totalRating = ratedReviews.reduce(
    (sum, review) => sum + (review.rating ?? 0),
    0,
  );

  const filteredMovies = movies.filter(
    (movie) => movie.id !== selectedMovie.id,
  );

  const averageRating =
    ratedReviews.length === 0 ? null : totalRating / ratedReviews.length;

  return (
    <div className="min-h-screen bg-stone-600 text-stone-100">
      <header className="bg-stone-900 px-6 py-5 text-white">
        <div className="mx-auto max-w-5xl flex items-center justify-between gap-4">
          <p className="text-sm font-semibold tracking-widest text-amber-300">
            MOVIE PICK
          </p>
          <nav className="flex items-center gap-4">
            <a href="#intro" className="text-sm font-semibold text-stone-500">
              소개
            </a>
            <a href="#cast" className="text-sm font-semibold text-stone-500">
              출연진
            </a>
            <a href="#reviews" className="text-sm font-semibold text-stone-500">
              리뷰
            </a>
          </nav>
        </div>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto p-6">
        <section
          id="intro"
          className="self-start col-span-1 bg-white rounded-2xl shadow-sm overflow-hidden "
        >
          <img
            src={selectedMovie.image}
            alt={selectedMovie.name}
            className="w-full h-auto"
          />
        </section>
        <section className="md:col-span-2 shadow-sm space-y-4 border-stone-300">
          <div className="flex gap-2 ">
            <button
              type="button"
              className="text-slate-950 font-bold text-xs bg-amber-300 rounded-2xl py-1 px-3 "
            >
              {" "}
              {selectedMovie.agerating}세
            </button>
            <button
              type="button"
              className=" bg-emerald-300 text-stone-800 font-bold text-xs rounded-xl py-1 px-3 "
            >
              {selectedMovie.showstatus}
            </button>
          </div>
          <h1 className="text-3xl font-bold	text-stone-50">
            {selectedMovie.name}
          </h1>
          <p className="text-stone-300">
            {selectedMovie.releaseYear} · {selectedMovie.genre} ·{" "}
            {formatRuntime(selectedMovie.runtime)}
          </p>
          <hr className=" border-stone-500" />
          <p className="text-base ">{selectedMovie.director}</p>
          <hr className=" border-stone-500" />
          <h2 className="text-lg font-bold text-amber-300">줄거리</h2>
          <p>{selectedMovie.synopsis}</p>
        </section>
        <section id="cast" className="md:col-span-3">
          <h2 className="text-lg font-bold text-amber-300">출연진</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
            {selectedMovie.castmember.map((actor) => (
              <div
                key={actor.id}
                className="border bg-stone-800 rounded-xl p-4"
              >
                <p className="text-stone-100 font-bold">{actor.name}</p>
                <p className="text-stone-300 text-sm"> {actor.role}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="reviews" className="md:col-span-3">
          <div className="flex items-center gap-2">
            <h2 className="text-amber-300 text-lg font-bold ">관람객 리뷰</h2>
            <span className="text-amber-300 text-sm">
              평균 ★{" "}
              {averageRating === null ? "평점 없음" : averageRating.toFixed(1)}
            </span>
          </div>
          <div className=" mt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
            {filtered.map((review) => (
              <div
                key={review.id}
                className="bg-stone-800 rounded-xl p-4 space-y-2"
              >
                <p className="text-amber-300">
                  {"★".repeat(review.rating ?? 0)}
                  {"☆".repeat(5 - (review.rating ?? 0))}
                </p>
                <p className="text-stone-100 text-sm">{review.reviews}</p>

                <p className="text-stone-400 text-xs">
                  {review.recommendation}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="md:col-span-3">
          <h2 className="text-amber-300 text-lg font-bold">
            함께 보면 좋은 영화
          </h2>
          <div className=" mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 ">
            {filteredMovies.map((movie) => (
              <div
                key={movie.id}
                className=" bg-stone-800 rounded-xl overflow-hidden "
              >
                <img
                  src={movie.image}
                  alt={movie.name}
                  className="w-full aspect-[2/3] object-cover "
                />
                <div className="p-3 space-y-1">
                  <p className="font-bold text-sm break-keep">{movie.name}</p>
                  <p className="text-sm text-stone-400">
                    {movie.genre} · {formatRuntime(movie.runtime)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
