'use client';

import { useState, useEffect } from 'react';
import { Car, MapPin, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  condition: string;
  description: string;
  image_url: string;
}

interface BookingForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function CarListings() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await fetch('/api/cars');
      if (response.ok) {
        const data = await response.json();
        setCars(data);
      }
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingChange = (field: string, value: string) => {
    setBookingForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    if (!selectedCar) return;
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/car-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          car_id: selectedCar.id,
          ...bookingForm,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setBookingForm({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => {
          setSelectedCar(null);
          setSubmitted(false);
        }, 3000);
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          Our <span className="text-amber-500">Car Inventory</span>
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Browse our selection of quality vehicles available for purchase
        </p>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading vehicles...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => (
              <div key={car.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="w-full h-48 bg-gray-200 overflow-hidden">
                  <img
                    src={car.image_url}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {car.year} {car.brand} {car.model}
                  </h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <DollarSign size={18} className="text-amber-500" />
                      <span className="font-semibold text-lg">${car.price.toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-gray-500">{car.condition}</p>
                    <p className="text-sm text-gray-600">{car.description}</p>
                  </div>
                  <Button
                    onClick={() => setSelectedCar(car)}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-2"
                  >
                    Inquire About This Car
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Car Inquiry Modal */}
        {selectedCar && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-2xl font-bold">
                  {selectedCar.year} {selectedCar.brand} {selectedCar.model}
                </h3>
                <button
                  onClick={() => setSelectedCar(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleBookingSubmit} className="p-6 space-y-4">
                <Input
                  placeholder="Your Name"
                  value={bookingForm.name}
                  onChange={(e) => handleBookingChange('name', e.target.value)}
                  required
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={bookingForm.email}
                  onChange={(e) => handleBookingChange('email', e.target.value)}
                  required
                />
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={bookingForm.phone}
                  onChange={(e) => handleBookingChange('phone', e.target.value)}
                  required
                />
                <Textarea
                  placeholder="Additional message or questions..."
                  value={bookingForm.message}
                  onChange={(e) => handleBookingChange('message', e.target.value)}
                  className="min-h-24"
                />
                <div className="flex gap-4">
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold py-2"
                  >
                    {submitting ? 'Sending...' : 'Send Inquiry'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setSelectedCar(null)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
                {submitted && <p className="text-green-600 text-sm font-medium">✓ Inquiry sent successfully!</p>}
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
