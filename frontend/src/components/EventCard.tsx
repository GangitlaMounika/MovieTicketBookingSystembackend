import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Clock, Star } from 'lucide-react';

interface EventCardProps {
  id: string;
  title: string;
  image: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  price: string;
  rating?: number;
  isPopular?: boolean;
  onClick?: () => void;
}

const EventCard = ({
  title,
  image,
  category,
  date,
  time,
  venue,
  price,
  rating,
  isPopular,
  onClick
}: EventCardProps) => {
  return (
    <Card className="group overflow-hidden hover-scale cursor-pointer glass-effect border-border/50" onClick={onClick}>
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
          {isPopular && (
            <Badge className="text-xs bg-warning text-warning-foreground">
              Popular
            </Badge>
          )}
        </div>
        {rating && (
          <div className="absolute top-3 right-3 flex items-center space-x-1 bg-black/70 rounded-full px-2 py-1">
            <Star className="h-3 w-3 fill-warning text-warning" />
            <span className="text-xs text-white font-medium">{rating}</span>
          </div>
        )}
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{date}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="h-4 w-4 mr-2" />
            <span>{time}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2" />
            <span className="line-clamp-1">{venue}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-lg font-bold gradient-text">
            ₹{price}
          </div>
          <Button size="sm" className="bg-gradient-to-r from-primary to-accent hover:shadow-lg">
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default EventCard;