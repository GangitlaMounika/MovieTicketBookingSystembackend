import { Trophy, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const sports = [
  {
    id: 1,
    title: "India vs Pakistan - Cricket",
    description: "The ultimate cricket rivalry match.",
    image:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "FIFA World Cup",
    description: "Cheer for your favorite football team!",
    image:
      "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Wimbledon Finals",
    description: "Witness tennis legends battle for glory.",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Sports() {
  const navigate = useNavigate();

  return (
    <div className="p-8 text-white">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-6"
      >
        <ArrowLeft className="h-5 w-5" /> Back
      </button>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2 text-purple-400">
          <Trophy className="h-6 w-6" /> Sports
        </h1>
        <p className="mt-2 text-gray-300">Catch thrilling sports events live.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sports.map((sport) => (
          <div
            key={sport.id}
            className="bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition"
          >
            <img
              src={sport.image}
              alt={sport.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-purple-300">
                {sport.title}
              </h2>
              <p className="text-gray-400 mt-2">{sport.description}</p>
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
