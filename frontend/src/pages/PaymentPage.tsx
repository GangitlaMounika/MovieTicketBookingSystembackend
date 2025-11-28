import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, CreditCard, Smartphone, Wallet, Shield, Ticket } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';

const PaymentPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false); // New state for success message

  const bookingData = {
    event: 'Avengers: Endgame',
    date: '2025-01-15',
    time: '7:00 PM',
    venue: 'PVR Cinemas, Connaught Place',
    seats: ['A5', 'A6'],
    seatTypes: ['Premium', 'Premium'],
    prices: [250, 250],
    subtotal: 500,
    taxes: 50,
    bookingFee: 25,
    total: 575
  };

  const handlePayment = async () => {
    setProcessing(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Show toast notification
      toast({
        title: "Payment successful!",
        description: "Your tickets have been booked. Check your email for details.",
      });

      // Set success state
      setSuccess(true);
    } catch (err) {
      toast({
        title: "Payment failed",
        description: "Please try again.",
        variant: 'destructive',
      });
    } finally {
      setProcessing(false);
    }
  };

  if (success) {
    // Success page
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
        <Header />
        <Card className="max-w-md p-6 text-center bg-green-700/30">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Payment Successful!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Your tickets for <strong>{bookingData.event}</strong> have been booked successfully.</p>
            <p>Seats: {bookingData.seats.join(', ')}</p>
            <Button 
              onClick={() => navigate('/')} 
              className="w-full bg-white text-green-700 hover:bg-gray-200"
            >
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Back Navigation */}
        <Button 
          variant="ghost" 
          className="mb-6 hover:bg-muted/50"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Seat Selection
        </Button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="glass-effect sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Ticket className="h-5 w-5 mr-2" />
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{bookingData.event}</h3>
                  <p className="text-sm text-muted-foreground">{bookingData.venue}</p>
                  <p className="text-sm text-muted-foreground">
                    {bookingData.date} • {bookingData.time}
                  </p>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-2">Selected Seats</h4>
                  <div className="flex flex-wrap gap-2">
                    {bookingData.seats.map((seat, index) => (
                      <Badge key={seat} variant="outline" className="bg-success/20 border-success">
                        {seat} ({bookingData.seatTypes[index]})
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{bookingData.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Taxes & Fees</span>
                    <span>₹{bookingData.taxes}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Booking Fee</span>
                    <span>₹{bookingData.bookingFee}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="gradient-text">₹{bookingData.total}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Payment Methods */}
                <div>
                  <Label className="text-base font-medium">Select Payment Method</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="mt-3">
                    {[
                      { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                      { id: 'upi', label: 'UPI', icon: Smartphone },
                      { id: 'wallet', label: 'Digital Wallet', icon: Wallet },
                    ].map((method) => {
                      const Icon = method.icon;
                      return (
                        <div key={method.id} className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value={method.id} id={method.id} />
                          <Icon className="h-5 w-5" />
                          <Label htmlFor={method.id} className="cursor-pointer flex-1">{method.label}</Label>
                        </div>
                      );
                    })}
                  </RadioGroup>
                </div>

                {/* Conditional Forms */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <Input placeholder="1234 5678 9012 3456" />
                    <Input placeholder="MM/YY" />
                    <Input placeholder="CVV" />
                    <Input placeholder="Cardholder Name" />
                  </div>
                )}
                {paymentMethod === 'upi' && <Input placeholder="user@upi" />}
                {paymentMethod === 'wallet' && <p className="text-center">You will be redirected to your wallet app.</p>}

                <div className="flex items-start space-x-3 p-4 bg-success/10 rounded-lg border border-success/20">
                  <Shield className="h-5 w-5 text-success mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-success">Secure Payment</p>
                    <p className="text-muted-foreground mt-1">Your payment information is encrypted and secure.</p>
                  </div>
                </div>

                <Button 
                  className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg text-lg py-6"
                  onClick={handlePayment}
                  disabled={processing}
                >
                  {processing ? 'Processing...' : `Pay ₹${bookingData.total}`}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
