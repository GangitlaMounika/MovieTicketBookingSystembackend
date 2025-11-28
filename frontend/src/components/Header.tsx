import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, User, Menu, Ticket } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  const navigation = [
    { name: "Movies", href: "/Movies" },
    { name: "Concerts", href: "/Concerts" },
    { name: "Sports", href: "/Sports" },
    { name: "Events", href: "/Events" },
  ];

  const loginOptions = [
    { name: "Admin Login", role: "admin" },
    { name: "Manager Login", role: "manager" },
    { name: "Owner Login", role: "owner" },
    { name: "Customer Login", role: "customer" },
  ];

  // Safely get user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Failed to parse user from localStorage", err);
        setUser(null);
      }
    }
  }, []);

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-primary to-accent rounded-lg">
              <Ticket className="h-6 w-6 text-white" />
            </div>
            <Link to="/" className="text-xl font-bold gradient-text">
              TicketHub
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search events, movies, concerts..."
                className="pl-10 bg-muted/50 border-0"
              />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              // If logged in, show username
              <span className="text-white hidden md:flex">Welcome, {user.username}</span>
            ) : (
              <>
                {/* 🔹 Dropdown for role-based login */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="hidden md:flex">
                      <User className="h-4 w-4 mr-2" />
                      Sign In
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-48">
                    {loginOptions.map((option) => (
                      <DropdownMenuItem
                        key={option.role}
                        onClick={() =>
                          navigate("/login", { state: { role: option.role } })
                        }
                      >
                        {option.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <Link to="/signup">
                  <Button variant="default" size="sm" className="hidden md:flex">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}

            {/* Mobile Menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="sm">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-6 mt-6">
                  {/* Search on Mobile */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search events..." className="pl-10" />
                  </div>

                  {/* Navigation Links */}
                  <nav className="flex flex-col space-y-4">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        className="text-lg font-medium hover:text-primary transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </nav>

                  {/* 🔹 Mobile role-based login */}
                  {!user && (
                    <div className="flex flex-col space-y-2">
                      {loginOptions.map((option) => (
                        <Button
                          key={option.role}
                          className="w-full"
                          onClick={() => {
                            setIsMenuOpen(false);
                            navigate("/login", { state: { role: option.role } });
                          }}
                        >
                          {option.name}
                        </Button>
                      ))}

                      <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                        <Button variant="default" className="w-full">
                          Sign Up
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
