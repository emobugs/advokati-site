import * as React from 'react';
import {
  add, eachDayOfInterval, endOfMonth, endOfWeek, format,
  getDay, isEqual, isSameDay, isSameMonth, isToday, parse,
  startOfToday, startOfWeek,
} from 'date-fns';
import { ChevronLeftIcon, ChevronRightIcon, Clock, CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

interface Booking {
  id: string;
  name: string;
  email: string;
  date: Date;
  time: string;
  notes?: string;
}

interface TimeSlot {
  time: string;
  available: boolean;
}

const colStartClasses = ['', 'col-start-2', 'col-start-3', 'col-start-4', 'col-start-5', 'col-start-6', 'col-start-7'];

const attorneys = [
  {
    name: 'Николета Йовчева',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    title: 'Адвокат',
    speciality: 'Корпоративно, Семейно право',
  },
  {
    name: 'Албена Ангелова',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
    title: 'Адвокат',
    speciality: 'Данъчно, Трудово право',
  },
];

function BookingCalendar({
  availableTimeSlots = [
    { time: '09:00', available: true }, { time: '09:30', available: true },
    { time: '10:00', available: true }, { time: '10:30', available: true },
    { time: '11:00', available: true }, { time: '11:30', available: true },
    { time: '13:00', available: true }, { time: '13:30', available: true },
    { time: '14:00', available: true }, { time: '14:30', available: true },
    { time: '15:00', available: true }, { time: '15:30', available: true },
    { time: '16:00', available: true }, { time: '16:30', available: true },
  ],
  attorney,
}: {
  availableTimeSlots?: TimeSlot[];
  attorney: typeof attorneys[0];
}) {
  const today = startOfToday();
  const [selectedDay, setSelectedDay] = React.useState<Date>(today);
  const [currentMonth, setCurrentMonth] = React.useState(format(today, 'MMM-yyyy'));
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);
  const [selectedTime, setSelectedTime] = React.useState('');
  const [bookingForm, setBookingForm] = React.useState({ name: '', email: '', notes: '' });
  const [bookings, setBookings] = React.useState<Booking[]>([]);
  const [confirmed, setConfirmed] = React.useState(false);

  const firstDayCurrentMonth = parse(currentMonth, 'MMM-yyyy', new Date());
  const days = eachDayOfInterval({
    start: startOfWeek(firstDayCurrentMonth),
    end: endOfWeek(endOfMonth(firstDayCurrentMonth)),
  });

  const previousMonth = () => setCurrentMonth(format(add(firstDayCurrentMonth, { months: -1 }), 'MMM-yyyy'));
  const nextMonth = () => setCurrentMonth(format(add(firstDayCurrentMonth, { months: 1 }), 'MMM-yyyy'));
  const goToToday = () => { setCurrentMonth(format(today, 'MMM-yyyy')); setSelectedDay(today); };

  const handleTimeSelect = (time: string) => { setSelectedTime(time); setIsBookingModalOpen(true); };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDay && selectedTime) {
      setBookings(prev => [...prev, { ...bookingForm, date: selectedDay, time: selectedTime, id: Date.now().toString() }]);
      setIsBookingModalOpen(false);
      setBookingForm({ name: '', email: '', notes: '' });
      setSelectedTime('');
      setConfirmed(true);
      setTimeout(() => setConfirmed(false), 4000);
    }
  };

  const isTimeSlotBooked = (time: string) =>
    bookings.some(b => isSameDay(b.date, selectedDay) && b.time === time);

  return (
    <div className="flex flex-col lg:flex-row w-full gap-0 rounded-2xl border border-[#e8e0d0] bg-white overflow-hidden shadow-xl">
      {/* Left Panel */}
      <div className="w-full lg:w-72 border-b lg:border-b-0 lg:border-r border-[#e8e0d0] bg-[#faf7f2] p-6 space-y-5">
        <div className="flex items-center gap-3">
          <Avatar className="h-14 w-14">
            <AvatarImage src={attorney.avatar} alt={attorney.name} className="object-cover object-top" />
            <AvatarFallback className="bg-[#812c30] text-white">{attorney.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-bold text-[#1a1a1a] text-sm">{attorney.name}</h3>
            <p className="text-xs text-[#812c30] uppercase tracking-wider">{attorney.title}</p>
            <p className="text-xs text-gray-500 mt-0.5">{attorney.speciality}</p>
          </div>
        </div>
        <Separator className="bg-[#e8e0d0]" />
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="h-4 w-4 text-[#812c30]" />
            <span>30-минутна консултация</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <CalendarIcon className="h-4 w-4 text-[#812c30]" />
            <span>Изберете дата и час</span>
          </div>
        </div>
        {selectedDay && (
          <div className="p-4 rounded-xl bg-white border border-[#e8e0d0]">
            <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Избрана дата</p>
            <p className="font-bold text-[#1a1a1a] text-sm">{format(selectedDay, 'dd MMMM yyyy')}</p>
            {selectedTime && <p className="text-xs text-[#812c30] mt-1">Час: {selectedTime}</p>}
          </div>
        )}
        {confirmed && (
          <div className="p-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm text-center font-semibold">
            ✓ Часът е запазен!
          </div>
        )}
      </div>

      {/* Calendar */}
      <div className="flex-1 p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#1a1a1a] uppercase tracking-wider">
              {format(firstDayCurrentMonth, 'MMMM yyyy')}
            </h2>
            <div className="flex gap-2">
              <Button onClick={previousMonth} variant="outline" size="icon" className="h-8 w-8 border-[#e8e0d0] hover:border-[#812c30] hover:text-[#812c30]">
                <ChevronLeftIcon className="h-4 w-4" />
              </Button>
              <Button onClick={goToToday} variant="outline" size="sm" className="border-[#e8e0d0] hover:border-[#812c30] hover:text-[#812c30] text-xs">
                Днес
              </Button>
              <Button onClick={nextMonth} variant="outline" size="icon" className="h-8 w-8 border-[#e8e0d0] hover:border-[#812c30] hover:text-[#812c30]">
                <ChevronRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'].map(d => <div key={d}>{d}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day, dayIdx) => (
              <button
                key={day.toString()}
                onClick={() => setSelectedDay(day)}
                type="button"
                className={cn(
                  'relative h-12 rounded-lg border text-sm transition-all font-medium',
                  isEqual(day, selectedDay) && 'border-[#812c30] bg-[#812c30] text-white',
                  !isEqual(day, selectedDay) && isToday(day) && 'border-[#812c30] bg-[#812c30]/10 text-[#812c30]',
                  !isEqual(day, selectedDay) && !isToday(day) && isSameMonth(day, firstDayCurrentMonth) && 'border-[#e8e0d0] hover:bg-[#faf7f2] hover:border-[#812c30]/40',
                  !isEqual(day, selectedDay) && !isToday(day) && !isSameMonth(day, firstDayCurrentMonth) && 'border-transparent text-gray-300',
                  dayIdx === 0 && colStartClasses[getDay(day)]
                )}
              >
                <time dateTime={format(day, 'yyyy-MM-dd')}>{format(day, 'd')}</time>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Time slots */}
      <div className="w-full lg:w-64 border-t lg:border-t-0 lg:border-l border-[#e8e0d0] bg-[#faf7f2] p-6">
        <div className="space-y-3">
          <div>
            <h3 className="text-xs font-bold text-[#1a1a1a] uppercase tracking-wider mb-1">Свободни часове</h3>
            <p className="text-xs text-gray-400">{format(selectedDay, 'EEEE, d MMMM')}</p>
          </div>
          <div className="space-y-1.5 max-h-[360px] overflow-y-auto pr-1">
            {availableTimeSlots.map((slot) => {
              const isBooked = isTimeSlotBooked(slot.time);
              return (
                <Button
                  key={slot.time}
                  onClick={() => handleTimeSelect(slot.time)}
                  disabled={!slot.available || isBooked}
                  variant={selectedTime === slot.time ? 'default' : 'outline'}
                  className={cn(
                    'w-full justify-start text-xs h-8',
                    selectedTime === slot.time
                      ? 'bg-[#812c30] border-[#812c30] text-white hover:bg-[#9e3539]'
                      : 'border-[#e8e0d0] hover:border-[#812c30] hover:text-[#812c30]'
                  )}
                  size="sm"
                >
                  <Clock className="h-3 w-3 mr-2" />
                  {slot.time}
                  {isBooked && <span className="ml-auto text-xs opacity-50">(заето)</span>}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
        <DialogContent className="border-[#e8e0d0]">
          <DialogHeader>
            <DialogTitle className="text-[#1a1a1a] uppercase tracking-wider">Запазете консултация</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            <div className="p-4 rounded-xl bg-[#faf7f2] border border-[#e8e0d0] space-y-1">
              <p className="text-sm font-bold text-[#1a1a1a]">{format(selectedDay, 'EEEE, d MMMM yyyy')}</p>
              <p className="text-xs text-[#812c30]">{selectedTime} — {attorney.name}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs uppercase tracking-wider text-gray-500">Три имена</Label>
              <Input id="name" placeholder="Иван Петров" value={bookingForm.name}
                onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                required className="border-[#e8e0d0] focus:border-[#812c30]" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs uppercase tracking-wider text-gray-500">Имейл</Label>
              <Input id="email" type="email" placeholder="ivan@example.com" value={bookingForm.email}
                onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                required className="border-[#e8e0d0] focus:border-[#812c30]" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-xs uppercase tracking-wider text-gray-500">Кратко описание (по желание)</Label>
              <Input id="notes" placeholder="Опишете накратко казуса си..." value={bookingForm.notes}
                onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                className="border-[#e8e0d0] focus:border-[#812c30]" />
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <Button type="button" variant="outline" onClick={() => setIsBookingModalOpen(false)}
                className="border-[#e8e0d0] hover:border-[#812c30] hover:text-[#812c30] text-xs uppercase tracking-wider">
                Отказ
              </Button>
              <Button type="submit"
                className="bg-[#812c30] hover:bg-[#9e3539] text-white text-xs uppercase tracking-wider">
                Потвърди
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Booking() {
  const [selectedAttorney, setSelectedAttorney] = React.useState(0);

  return (
    <section id="booking" className="py-24 bg-[#f8f5f0]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-[#812c30] text-xs tracking-[0.4em] uppercase font-semibold mb-3">
            ЗАПАЗЕТЕ ЧАС
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] tracking-wide uppercase mb-4">
            КОНСУЛТАЦИЯ
          </h2>
          <div className="w-16 h-0.5 bg-[#812c30] mx-auto mb-6" />
          <p className="text-gray-500 max-w-xl mx-auto text-sm">
            Изберете удобен за вас ден и час за консултация с един от нашите адвокати.
          </p>
        </div>

        {/* Attorney selector */}
        <div className="flex justify-center gap-4 mb-10">
          {attorneys.map((a, i) => (
            <button
              key={i}
              onClick={() => setSelectedAttorney(i)}
              className={cn(
                'flex items-center gap-3 px-6 py-3 rounded-full border-2 transition-all duration-300 text-sm font-semibold uppercase tracking-wider',
                selectedAttorney === i
                  ? 'border-[#812c30] bg-[#812c30] text-white'
                  : 'border-[#e8e0d0] text-gray-600 hover:border-[#812c30] hover:text-[#812c30] bg-white'
              )}
            >
              <img src={a.avatar} alt={a.name} className="w-7 h-7 rounded-full object-cover object-top" />
              {a.name}
            </button>
          ))}
        </div>

        <BookingCalendar attorney={attorneys[selectedAttorney]} />
      </div>
    </section>
  );
}
