import { useEffect, useState } from "react";
import API from "../services/api";

export default function Events() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    API.get("/events").then((res) => setEvents(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Events</h2>
      <div className="space-y-4">
        {events.map((e) => (
          <div
            key={e.id}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">{e.title}</h3>
            <p className="text-muted-foreground">{e.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
