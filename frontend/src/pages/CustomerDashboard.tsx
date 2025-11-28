export default function CustomerDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        Welcome, {user.name || "Customer"} 👋
      </h1>
      <p className="text-gray-700">
        This is your customer dashboard. You can browse events, book tickets, and
        view your bookings here.
      </p>
    </div>
  );
}
