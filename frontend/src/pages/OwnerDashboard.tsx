export default function OwnerDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-green-600 mb-4">
        Owner Dashboard 🏢
      </h1>
      <p className="text-gray-700">
        Hello {user.name || "Owner"}. Manage your venues, revenue, and overall
        performance here.
      </p>
    </div>
  );
}
