import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear auth token
    navigate("/login"); // redirect to login
  };

  useEffect(() => {
    // Optional: check if token expired here with backend verification
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4">Welcome to Your Dashboard 🎉</h1>
        <p className="text-muted-foreground mb-6">
          You are logged in successfully. From here you can manage your tickets,
          view events, and explore more features.
        </p>
        <div className="space-x-4">
          <Button onClick={() => navigate("/")}>Go to Home</Button>
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
