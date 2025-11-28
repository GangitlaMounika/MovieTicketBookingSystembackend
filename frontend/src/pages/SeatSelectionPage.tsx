import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, MapPin, Clock } from 'lucide-react';
import Header from '@/components/Header';
import SeatSelection from '@/components/SeatSelection';

const SeatSelectionPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Mock event data - in real app would fetch from backend
  const eventData = {
    id: searchParams.get('eventId') || '1',
    title: 'Avengers: Endgame',
    date: '2025-01-15',
    time: '7:00 PM',
    venue: 'PVR Cinemas, Connaught Place',
    screen: 'Screen 2',
    duration: '3h 1min',
    rating: 'PG-13',
    language: 'English'
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        {/* Back Navigation */}
        <Button 
          variant="ghost" 
          className="mb-6 hover:bg-muted/50"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Events
        </Button>

        {/* Event Info Header */}
        <Card className="glass-effect mb-8">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-start md:justify-between space-y-4 md:space-y-0">
              <div className="space-y-2">
                <CardTitle className="text-2xl md:text-3xl gradient-text">
                  {eventData.title}
                </CardTitle>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{eventData.date}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{eventData.time}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{eventData.venue}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">{eventData.screen}</Badge>
                <Badge variant="outline">{eventData.duration}</Badge>
                <Badge variant="outline">{eventData.rating}</Badge>
                <Badge variant="outline">{eventData.language}</Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Seat Selection Component */}
        <Card className="glass-effect">
          <CardHeader>
            <CardTitle className="text-xl">Select Your Seats</CardTitle>
          </CardHeader>
          <CardContent>
            <SeatSelection />
          </CardContent>
        </Card>

        {/* Booking Guidelines */}
        <Card className="glass-effect mt-6">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4 text-lg">Booking Guidelines</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-muted-foreground">
              <div className="space-y-2">
                <h4 className="font-medium text-foreground">Important Notes:</h4>
                <ul className="space-y-1">
                  <li>• Maximum 10 tickets per transaction</li>
                  <li>• Tickets are non-refundable</li>
                  <li>• Children above 3 years require a separate ticket</li>
                  <li>• Outside food & beverages are not allowed</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-foreground">Pricing Information:</h4>
                <ul className="space-y-1">
                  <li>• VIP: Premium seats with extra legroom</li>
                  <li>• Premium: Best view with comfortable seating</li>
                  <li>• Regular: Standard theater seating</li>
                  <li>• All prices include taxes and booking fees</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SeatSelectionPage;