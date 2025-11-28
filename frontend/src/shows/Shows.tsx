import { Calendar, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const events = [
  {
    id: 1,
    title: "Tech Conference 2025",
    description: "Explore the future of technology and innovations.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Food Festival",
    description: "Delicious food stalls and live music.",
    image:
      "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Art Exhibition",
    description: "Showcasing masterpieces from around the world.",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Events() {
  const navigate = useNavigate();

  return (
    <div className="p-8 text-white min-h-screen bg-black">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-6"
      >
        <ArrowLeft className="h-5 w-5" /> Back
      </button>

      {/* Page Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2 text-purple-400">
          <Calendar className="h-6 w-6" /> Events
        </h1>
        <p className="mt-2 text-gray-300">Discover amazing events near you.</p>
      </div>

      {/* Event Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition"
          >
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-56 object-cover"
              onError={(e) =>
                (e.currentTarget.src =
                  "https://via.placeholder.com/800x400?text=Event+Image+Not+Found")
              }
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-purple-300">
                {event.title}
              </h2>
              <p className="text-gray-400 mt-2">{event.description}</p>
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
