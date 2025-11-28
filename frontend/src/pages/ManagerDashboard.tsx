export default function ManagerDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-purple-600 mb-4">
        Manager Dashboard 📊
      </h1>
      <p className="text-gray-700">
        Hi {user.name || "Manager"}. You can oversee event operations, assign
        tasks, and monitor progress here.
      </p>
    </div>
  );
}
