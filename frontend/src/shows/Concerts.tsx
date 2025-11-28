import { Music, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const concerts = [
  {
    id: 1,
    title: "Arijit Singh Live",
    description: "Experience the soulful voice of Arijit Singh in concert.",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Coldplay World Tour",
    description: "Coldplay performing live with their world-famous hits.",
    image:
      "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "EDM Night with Martin Garrix",
    description: "Dance to electrifying beats with Martin Garrix.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Concerts() {
  const navigate = useNavigate();

  return (
    <div className="p-8 text-white">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-6"
      >
        <ArrowLeft className="h-5 w-5" />
        Back
      </button>

      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2 text-purple-400">
          <Music className="h-6 w-6" /> Concerts
        </h1>
        <p className="mt-2 text-gray-300">
          Discover live concerts and book tickets.
        </p>
      </div>

      {/* Grid of concerts */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {concerts.map((concert) => (
          <div
            key={concert.id}
            className="bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:scale-105 transform transition"
          >
            <img
              src={concert.image}
              alt={concert.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-purple-300">
                {concert.title}
              </h2>
              <p className="text-gray-400 mt-2">{concert.description}</p>
              <button className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
