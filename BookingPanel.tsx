import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, BedDouble, Check, ChevronRight, Sparkles } from 'lucide-react';

interface Room {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

interface BookingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  rooms: Room[];
}

export default function BookingPanel({ isOpen, onClose, rooms }: BookingPanelProps) {
  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const resetForm = () => {
    setStep(1);
    setCheckIn('');
    setCheckOut('');
    setGuests(2);
    setRoomsCount(1);
    setSelectedRoom(null);
    setGuestName('');
    setGuestEmail('');
    setGuestPhone('');
    setSpecialRequests('');
    setIsSubmitting(false);
    setIsConfirmed(false);
    setBookingRef('');
  };

  const handleSubmit = async () => {
    if (!selectedRoom) return;
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          room_id: selectedRoom.id,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          rooms_count: roomsCount,
          guest_name: guestName,
          guest_email: guestEmail,
          guest_phone: guestPhone,
          special_requests: specialRequests,
        }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setBookingRef(`JBN-${Date.now().toString(36).toUpperCase()}`);
        setIsConfirmed(true);
      }
    } catch (error) {
      console.error('Booking error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    if (!selectedRoom) return 0;
    return selectedRoom.price * calculateNights() * roomsCount;
  };

  useEffect(() => {
    if (!isOpen) {
      setTimeout(resetForm, 500);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-b from-zinc-900 to-black border border-white/10 rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-black/80 backdrop-blur-xl border-b border-white/5 p-6 flex items-center justify-between z-10">
              <div>
                <h2 className="text-2xl font-light text-white tracking-wider">RESERVE YOUR STAY</h2>
                <p className="text-amber-400/70 text-sm mt-1">Complete your booking journey</p>
              </div>
              <button
                onClick={onClose}
                className="text-white/50 hover:text-white transition-colors p-2"
              >
                <X size={24} />
              </button>
            </div>

            {/* Progress Steps */}
            <div className="px-6 py-4 border-b border-white/5">
              <div className="flex items-center justify-center gap-4">
                {['Dates', 'Room', 'Details', 'Confirm'].map((label, index) => (
                  <div key={label} className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all ${
                        step > index + 1
                          ? 'bg-amber-500 text-black'
                          : step === index + 1
                          ? 'bg-amber-500/20 border border-amber-500 text-amber-400'
                          : 'bg-white/5 text-white/30'
                      }`}
                    >
                      {step > index + 1 ? <Check size={16} /> : index + 1}
                    </div>
                    <span className={`hidden sm:block text-sm ${step === index + 1 ? 'text-white' : 'text-white/40'}`}>
                      {label}
                    </span>
                    {index < 3 && <ChevronRight size={16} className="text-white/20" />}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6">
              <AnimatePresence mode="wait">
                {/* Step 1: Dates */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white/60 text-sm mb-2 tracking-wider">CHECK-IN DATE</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" size={20} />
                          <input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-amber-500 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-white/60 text-sm mb-2 tracking-wider">CHECK-OUT DATE</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400" size={20} />
                          <input
                            type="date"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            min={checkIn || new Date().toISOString().split('T')[0]}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-amber-500 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white/60 text-sm mb-2 tracking-wider">GUESTS</label>
                        <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl py-4 px-6">
                          <Users className="text-amber-400" size={20} />
                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => setGuests(Math.max(1, guests - 1))}
                              className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                            >
                              -
                            </button>
                            <span className="text-white text-lg w-8 text-center">{guests}</span>
                            <button
                              onClick={() => setGuests(Math.min(10, guests + 1))}
                              className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-white/60 text-sm mb-2 tracking-wider">ROOMS</label>
                        <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl py-4 px-6">
                          <BedDouble className="text-amber-400" size={20} />
                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => setRoomsCount(Math.max(1, roomsCount - 1))}
                              className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                            >
                              -
                            </button>
                            <span className="text-white text-lg w-8 text-center">{roomsCount}</span>
                            <button
                              onClick={() => setRoomsCount(Math.min(5, roomsCount + 1))}
                              className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setStep(2)}
                      disabled={!checkIn || !checkOut}
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black py-4 rounded-xl font-medium tracking-wider hover:from-amber-400 hover:to-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      CONTINUE TO ROOM SELECTION
                    </button>
                  </motion.div>
                )}

                {/* Step 2: Room Selection */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid gap-4">
                      {rooms.map((room) => (
                        <motion.div
                          key={room.id}
                          onClick={() => setSelectedRoom(room)}
                          className={`relative flex gap-4 p-4 rounded-2xl cursor-pointer transition-all border ${
                            selectedRoom?.id === room.id
                              ? 'bg-amber-500/10 border-amber-500'
                              : 'bg-white/5 border-white/10 hover:border-white/30'
                          }`}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          <img
                            src={room.image}
                            alt={room.name}
                            className="w-24 h-24 object-cover rounded-xl"
                          />
                          <div className="flex-1">
                            <h3 className="text-white font-light text-lg">{room.name}</h3>
                            <p className="text-white/50 text-sm mt-1 line-clamp-2">{room.description}</p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-amber-400 font-light">
                                ₹{room.price.toLocaleString()}
                                <span className="text-white/40 text-sm"> /night</span>
                              </span>
                              {selectedRoom?.id === room.id && (
                                <Check className="text-amber-400" size={20} />
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={() => setStep(1)}
                        className="flex-1 border border-white/20 text-white py-4 rounded-xl font-light tracking-wider hover:bg-white/5 transition-all"
                      >
                        BACK
                      </button>
                      <button
                        onClick={() => setStep(3)}
                        disabled={!selectedRoom}
                        className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-black py-4 rounded-xl font-medium tracking-wider hover:from-amber-400 hover:to-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        CONTINUE
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Guest Details */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-white/60 text-sm mb-2 tracking-wider">FULL NAME</label>
                        <input
                          type="text"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white placeholder:text-white/30 focus:border-amber-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-white/60 text-sm mb-2 tracking-wider">EMAIL</label>
                        <input
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="your@email.com"
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white placeholder:text-white/30 focus:border-amber-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-white/60 text-sm mb-2 tracking-wider">PHONE</label>
                        <input
                          type="tel"
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="+91 123 456 7890"
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white placeholder:text-white/30 focus:border-amber-500 focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-white/60 text-sm mb-2 tracking-wider">SPECIAL REQUESTS (OPTIONAL)</label>
                        <textarea
                          value={specialRequests}
                          onChange={(e) => setSpecialRequests(e.target.value)}
                          placeholder="Any special requests or preferences..."
                          rows={3}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white placeholder:text-white/30 focus:border-amber-500 focus:outline-none transition-colors resize-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={() => setStep(2)}
                        className="flex-1 border border-white/20 text-white py-4 rounded-xl font-light tracking-wider hover:bg-white/5 transition-all"
                      >
                        BACK
                      </button>
                      <button
                        onClick={() => setStep(4)}
                        disabled={!guestName || !guestEmail || !guestPhone}
                        className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-black py-4 rounded-xl font-medium tracking-wider hover:from-amber-400 hover:to-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        REVIEW BOOKING
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Confirmation */}
                {step === 4 && !isConfirmed && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                      <h3 className="text-amber-400 text-lg tracking-wider">BOOKING SUMMARY</h3>
                      
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-white/50">Room:</span>
                          <span className="text-white ml-2">{selectedRoom?.name}</span>
                        </div>
                        <div>
                          <span className="text-white/50">Guests:</span>
                          <span className="text-white ml-2">{guests}</span>
                        </div>
                        <div>
                          <span className="text-white/50">Check-in:</span>
                          <span className="text-white ml-2">{new Date(checkIn).toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div>
                          <span className="text-white/50">Check-out:</span>
                          <span className="text-white ml-2">{new Date(checkOut).toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div>
                          <span className="text-white/50">Nights:</span>
                          <span className="text-white ml-2">{calculateNights()}</span>
                        </div>
                        <div>
                          <span className="text-white/50">Rooms:</span>
                          <span className="text-white ml-2">{roomsCount}</span>
                        </div>
                      </div>

                      <div className="border-t border-white/10 pt-4 mt-4">
                        <div className="flex justify-between text-white/50 text-sm">
                          <span>Room Rate</span>
                          <span>₹{selectedRoom?.price.toLocaleString()} × {calculateNights()} nights × {roomsCount} room(s)</span>
                        </div>
                        <div className="flex justify-between text-white text-2xl font-light mt-2">
                          <span>Total</span>
                          <span className="text-amber-400">₹{calculateTotal().toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={() => setStep(3)}
                        className="flex-1 border border-white/20 text-white py-4 rounded-xl font-light tracking-wider hover:bg-white/5 transition-all"
                      >
                        BACK
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-black py-4 rounded-xl font-medium tracking-wider hover:from-amber-400 hover:to-amber-500 transition-all disabled:opacity-50"
                      >
                        {isSubmitting ? 'PROCESSING...' : 'CONFIRM RESERVATION'}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Confirmation Success */}
                {isConfirmed && (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className="w-20 h-20 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 mx-auto flex items-center justify-center mb-6"
                    >
                      <Check size={40} className="text-black" />
                    </motion.div>
                    
                    <h3 className="text-2xl text-white font-light tracking-wider mb-2">RESERVATION CONFIRMED</h3>
                    <p className="text-amber-400 mb-6">Your sacred retreat awaits</p>
                    
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-sm mx-auto">
                      <p className="text-white/50 text-sm mb-2">Booking Reference</p>
                      <p className="text-white text-2xl font-light tracking-wider">{bookingRef}</p>
                    </div>

                    <p className="text-white/50 text-sm mt-6">
                      A confirmation email has been sent to <span className="text-amber-400">{guestEmail}</span>
                    </p>

                    <motion.button
                      onClick={onClose}
                      className="mt-8 bg-gradient-to-r from-amber-500 to-amber-600 text-black px-8 py-3 rounded-full font-medium tracking-wider"
                      whileHover={{ scale: 1.05 }}
                    >
                      CLOSE
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}