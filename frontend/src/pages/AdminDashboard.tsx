export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-red-600 mb-4">
        Admin Dashboard ⚙️
      </h1>
      <p className="text-gray-700">
        Welcome {user.name || "Admin"}. Here you can manage users, events, and
        oversee the system.
      </p>
    </div>
  );
}
