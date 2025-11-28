import { Film, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const movies = [
  {
    id: 1,
    title: "Avengers: Endgame",
    description: "The epic finale of the Avengers saga.",
    image:
      "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    description: "A journey through space and time to save humanity.",
    image:
      "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
  },
  {
    id: 3,
    title: "Oppenheimer",
    description: "The story of J. Robert Oppenheimer and the atomic bomb.",
    image:
      "https://upload.wikimedia.org/wikipedia/en/7/74/Oppenheimer_%28film%29.jpg",
  },
];

export default function Movies() {
  const navigate = useNavigate();

  return (
    <div className="p-8 text-white">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-6"
      >
        <ArrowLeft className="h-5 w-5" /> Back
      </button>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2 text-purple-400">
          <Film className="h-6 w-6" /> Movies
        </h1>
        <p className="mt-2 text-gray-300">Watch the latest blockbusters.</p>
      </div>

      {/* Movie Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition"
          >
            <img
              src={movie.image}
              alt={movie.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-purple-300">
                {movie.title}
              </h2>
              <p className="text-gray-400 mt-2">{movie.description}</p>
              <button className="mt-4 w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
