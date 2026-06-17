import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BookingPanel from './components/BookingPanel';
import SignatureStays from './components/SignatureStays';
import Wellness from './components/Wellness';
import Dining from './components/Dining';
import Experiences from './components/Experiences';
import Meditation from './components/Meditation';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Membership from './components/Membership';
import Contact from './components/Contact';
import Footer from './components/Footer';

interface Room {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  size: string;
  features: string[];
}

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  image: string;
  room_type: string;
}

interface Experience {
  id: number;
  name: string;
  description: string;
  duration: string;
  category: string;
  image: string;
}

interface WellnessService {
  id: number;
  name: string;
  description: string;
  duration: string;
  price: number;
  image: string;
}

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [wellnessServices, setWellnessServices] = useState<WellnessService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomsRes, testimonialsRes, experiencesRes, wellnessRes] = await Promise.all([
          fetch('/api/rooms'),
          fetch('/api/testimonials'),
          fetch('/api/experiences'),
          fetch('/api/wellness'),
        ]);

        const roomsData = await roomsRes.json();
        const testimonialsData = await testimonialsRes.json();
        const experiencesData = await experiencesRes.json();
        const wellnessData = await wellnessRes.json();

        setRooms(roomsData);
        setTestimonials(testimonialsData);
        setExperiences(experiencesData);
        setWellnessServices(wellnessData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 mx-auto mb-6 flex items-center justify-center animate-pulse">
            <span className="text-black font-bold text-lg">JBN</span>
          </div>
          <p className="text-white/50 tracking-[0.3em] text-sm">LOADING</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation onBookNow={() => setIsBookingOpen(true)} />
      <Hero onBookNow={() => setIsBookingOpen(true)} />
      <SignatureStays rooms={rooms} onBookNow={() => setIsBookingOpen(true)} />
      <Wellness services={wellnessServices} />
      <Dining />
      <Experiences experiences={experiences} />
      <Meditation />
      <Gallery />
      <Testimonials testimonials={testimonials} />
      <Membership />
      <Contact />
      <Footer />
      <BookingPanel 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        rooms={rooms}
      />
    </div>
  );
}