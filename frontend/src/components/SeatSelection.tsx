import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Monitor } from 'lucide-react';

interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'regular' | 'premium' | 'vip';
  status: 'available' | 'occupied' | 'selected';
  price: number;
}

const SeatSelection = () => {
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  // Mock seat data
  const seatRows = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'
  ];
  
  const generateSeats = (): Seat[] => {
    const seats: Seat[] = [];
    seatRows.forEach((row, rowIndex) => {
      for (let i = 1; i <= 14; i++) {
        let type: 'regular' | 'premium' | 'vip' = 'regular';
        let price = 150;
        
        if (rowIndex < 3) {
          type = 'vip';
          price = 350;
        } else if (rowIndex < 6) {
          type = 'premium';
          price = 250;
        }

        seats.push({
          id: `${row}${i}`,
          row,
          number: i,
          type,
          status: Math.random() > 0.7 ? 'occupied' : 'available',
          price
        });
      }
    });
    return seats;
  };

  const [seats] = useState(generateSeats());

  const handleSeatClick = (seat: Seat) => {
    if (seat.status === 'occupied') return;

    setSelectedSeats(prev => {
      const isSelected = prev.some(s => s.id === seat.id);
      if (isSelected) {
        return prev.filter(s => s.id !== seat.id);
      } else {
        return [...prev, { ...seat, status: 'selected' }];
      }
    });
  };

  const getSeatClass = (seat: Seat) => {
    const isSelected = selectedSeats.some(s => s.id === seat.id);
    
    let baseClass = "w-8 h-8 rounded-t-lg border-2 cursor-pointer transition-all hover:scale-110 text-xs font-medium flex items-center justify-center";
    
    if (seat.status === 'occupied') {
      return `${baseClass} bg-muted border-muted-foreground/50 cursor-not-allowed text-muted-foreground`;
    }
    
    if (isSelected) {
      return `${baseClass} bg-success border-success text-success-foreground shadow-lg`;
    }
    
    switch (seat.type) {
      case 'vip':
        return `${baseClass} bg-warning/20 border-warning text-warning hover:bg-warning/30`;
      case 'premium':
        return `${baseClass} bg-accent/20 border-accent text-accent hover:bg-accent/30`;
      default:
        return `${baseClass} bg-primary/20 border-primary text-primary hover:bg-primary/30`;
    }
  };

  const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <div className="space-y-6">
      {/* Screen */}
      <div className="flex justify-center">
        <div className="w-full max-w-md">
          <div className="h-2 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full mb-2" />
          <div className="flex items-center justify-center space-x-2 text-muted-foreground">
            <Monitor className="h-4 w-4" />
            <span className="text-sm">SCREEN</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center">
        <div className="flex space-x-6 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-primary/20 border-2 border-primary rounded-t" />
            <span>Regular (₹150)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-accent/20 border-2 border-accent rounded-t" />
            <span>Premium (₹250)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-warning/20 border-2 border-warning rounded-t" />
            <span>VIP (₹350)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-success border-2 border-success rounded-t" />
            <span>Selected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-muted border-2 border-muted-foreground/50 rounded-t" />
            <span>Occupied</span>
          </div>
        </div>
      </div>

      {/* Seating Chart */}
      <div className="space-y-2 max-w-4xl mx-auto">
        {seatRows.map((row) => (
          <div key={row} className="flex items-center justify-center space-x-1">
            <div className="w-8 text-center text-sm font-medium text-muted-foreground">
              {row}
            </div>
            <div className="flex space-x-1">
              {seats
                .filter(seat => seat.row === row)
                .slice(0, 6)
                .map(seat => (
                  <button
                    key={seat.id}
                    className={getSeatClass(seat)}
                    onClick={() => handleSeatClick(seat)}
                    disabled={seat.status === 'occupied'}
                  >
                    {seat.number}
                  </button>
                ))}
            </div>
            <div className="w-8" /> {/* Aisle */}
            <div className="flex space-x-1">
              {seats
                .filter(seat => seat.row === row)
                .slice(6, 14)
                .map(seat => (
                  <button
                    key={seat.id}
                    className={getSeatClass(seat)}
                    onClick={() => handleSeatClick(seat)}
                    disabled={seat.status === 'occupied'}
                  >
                    {seat.number}
                  </button>
                ))}
            </div>
            <div className="w-8 text-center text-sm font-medium text-muted-foreground">
              {row}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Seats Summary */}
      {selectedSeats.length > 0 && (
        <Card className="glass-effect">
          <CardHeader>
            <CardTitle className="text-lg">Selected Seats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {selectedSeats.map((seat) => (
                  <Badge
                    key={seat.id}
                    variant="outline"
                    className="bg-success/20 border-success text-success"
                  >
                    {seat.row}{seat.number} (₹{seat.price})
                  </Badge>
                ))}
              </div>
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total: </span>
                <span className="gradient-text">₹{totalAmount}</span>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg"
                size="lg"
                onClick={() => navigate('/payment')}
              >
                Proceed to Payment
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SeatSelection;