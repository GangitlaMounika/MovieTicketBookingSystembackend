import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Calendar, MapPin } from 'lucide-react';
import EventCard from './EventCard';

// Import event images
import avengersImage from '@/assets/avengers-movie.jpg';
import coldplayImage from '@/assets/coldplay-concert.jpg';
import iplImage from '@/assets/ipl-cricket.jpg';
import comedyImage from '@/assets/comedy-club.jpg';
import lionKingImage from '@/assets/lion-king-theater.jpg';
import techImage from '@/assets/tech-conference.jpg';

const EventListing = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');

  // Mock event data
  const events = [
    {
      id: '1',
      title: 'Avengers: Endgame',
      image: avengersImage,
      category: 'Movies',
      date: '2025-01-15',
      time: '7:00 PM',
      venue: 'PVR Cinemas, Connaught Place',
      price: '200',
      rating: 4.5,
      isPopular: true,
    },
    {
      id: '2',
      title: 'Coldplay World Tour',
      image: coldplayImage,
      category: 'Concert',
      date: '2025-02-20',
      time: '8:00 PM',
      venue: 'Jawaharlal Nehru Stadium',
      price: '2500',
      rating: 4.8,
      isPopular: true,
    },
    {
      id: '3',
      title: 'IPL 2025: CSK vs MI',
      image: iplImage,
      category: 'Sports',
      date: '2025-03-10',
      time: '7:30 PM',
      venue: 'Wankhede Stadium, Mumbai',
      price: '800',
      rating: 4.6,
    },
    {
      id: '4',
      title: 'Stand-up Comedy Night',
      image: comedyImage,
      category: 'Comedy',
      date: '2025-01-25',
      time: '9:00 PM',
      venue: 'Canvas Laugh Club',
      price: '500',
      rating: 4.2,
    },
    {
      id: '5',
      title: 'The Lion King Musical',
      image: lionKingImage,
      category: 'Theatre',
      date: '2025-02-05',
      time: '6:00 PM',
      venue: 'National Centre for Performing Arts',
      price: '1200',
      rating: 4.7,
    },
    {
      id: '6',
      title: 'Tech Conference 2025',
      image: techImage,
      category: 'Conference',
      date: '2025-03-15',
      time: '9:00 AM',
      venue: 'India Habitat Centre',
      price: '1500',
      rating: 4.3,
    },
  ];

  const categories = [
    { value: 'all', label: 'All Events' },
    { value: 'movies', label: 'Movies' },
    { value: 'concert', label: 'Concerts' },
    { value: 'sports', label: 'Sports' },
    { value: 'comedy', label: 'Comedy' },
    { value: 'theatre', label: 'Theatre' },
    { value: 'conference', label: 'Conferences' },
  ];

  const cities = [
    { value: 'all', label: 'All Cities' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'bangalore', label: 'Bangalore' },
    { value: 'hyderabad', label: 'Hyderabad' },
    { value: 'pune', label: 'Pune' },
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           event.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center py-12 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold gradient-text">
          Book Your Experience
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover amazing events, movies, concerts, and sports happening around you
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for events, movies, venues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>
        
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full md:w-48 h-12">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedCity} onValueChange={setSelectedCity}>
          <SelectTrigger className="w-full md:w-48 h-12">
            <SelectValue placeholder="City" />
          </SelectTrigger>
          <SelectContent>
            {cities.map((city) => (
              <SelectItem key={city.value} value={city.value}>
                {city.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button variant="outline" className="h-12 px-6">
          <Filter className="h-4 w-4 mr-2" />
          More Filters
        </Button>
      </div>

      {/* Quick Categories */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4 md:grid-cols-7 glass-effect">
          {categories.map((category) => (
            <TabsTrigger 
              key={category.value} 
              value={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className="text-xs md:text-sm"
            >
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Results */}
        <TabsContent value={selectedCategory} className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">
              {filteredEvents.length} Events Found
            </h2>
            <Select defaultValue="popular">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Event Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                {...event}
                onClick={() => navigate(`/seat-selection?eventId=${event.id}`)}
              />
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No events found</p>
                <p>Try adjusting your search or filters</p>
              </div>
              <Button variant="outline" onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedCity('all');
              }}>
                Clear All Filters
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EventListing;