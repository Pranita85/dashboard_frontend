// import React, { useState, useEffect } from 'react';
// import { Clock, Users, IndianRupee, Building2, Loader2, Calendar } from 'lucide-react';
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { Badge } from '@/components/ui/badge';
// import { Lab } from '@/types';
// import { format } from 'date-fns';
// import { useToast } from '@/hooks/use-toast';

// interface AvailabilitySlot { hour: string; available: boolean; }

// interface BookingModalProps {
//   lab: Lab | null;
//   open: boolean;
//   onClose: () => void;
//   onBook: (booking: { labId: string; date: string; slots: string[]; purpose: string }) => void;
// }

// export const BookingModal: React.FC<BookingModalProps> = ({ lab, open, onClose, onBook }) => {
//   const [step, setStep] = useState(1);
//   const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
//   const [selectedStartSlot, setSelectedStartSlot] = useState<string>('');
//   const [duration, setDuration] = useState<number>(1);
//   const [purpose, setPurpose] = useState('');
//   const [availability, setAvailability] = useState<AvailabilitySlot[]>([]);
//   const [loadingSlots, setLoadingSlots] = useState(false);
//   const { toast } = useToast();

//   useEffect(() => {
//     if (!lab || !selectedDate || !open) return;
//     const fetchAvailability = async () => {
//       setLoadingSlots(true);
//       setSelectedStartSlot('');
//       setDuration(1);
//       try {
//         const token = localStorage.getItem('token');
//         const res = await fetch(
//           `http://localhost:8081/api/bookings/availability?classroomId=${lab.id}&date=${selectedDate}`,
//           { headers: { Authorization: `Bearer ${token}` } }
//         );
//         if (!res.ok) throw new Error('Failed');
//         const data = await res.json();
//         setAvailability(Array.isArray(data) ? data : []);
//       } catch {
//         toast({ title: 'Error', description: 'Could not load availability.', variant: 'destructive' });
//       } finally {
//         setLoadingSlots(false);
//       }
//     };
//     fetchAvailability();
//   }, [lab?.id, selectedDate, open]);

//   const formatTime = (time: string) => time.substring(0, 5);

//   const addHour = (time: string, hours: number) => {
//     const [h, m] = time.split(':').map(Number);
//     return `${String(h + hours).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
//   };

//   const isRangeAvailable = (startTime: string, dur: number): boolean => {
//     const startIdx = availability.findIndex(s => formatTime(s.hour) === startTime);
//     if (startIdx === -1) return false;
//     for (let i = 0; i < dur; i++) {
//       if (startIdx + i >= availability.length || !availability[startIdx + i].available) return false;
//     }
//     return true;
//   };

//   const availableStartSlots = availability.filter((slot, idx) => {
//     if (!slot.available) return false;
//     for (let i = 0; i < duration; i++) {
//       if (idx + i >= availability.length || !availability[idx + i].available) return false;
//     }
//     return true;
//   });

//   const getSelectedSlots = (): string[] => {
//     if (!selectedStartSlot) return [];
//     return Array.from({ length: duration }, (_, i) => addHour(selectedStartSlot, i));
//   };

//   const calculateCharges = () => (lab ? duration * lab.hourlyRate : 0);
//   const endTime = selectedStartSlot ? addHour(selectedStartSlot, duration) : '';

//   const handleBook = () => {
//     if (!lab || !selectedStartSlot) return;
//     onBook({ labId: lab.id, date: selectedDate, slots: getSelectedSlots(), purpose });
//     setStep(1); setSelectedStartSlot(''); setDuration(1); setPurpose(''); onClose();
//   };

//   const handleDurationChange = (dur: number) => {
//     if (!selectedStartSlot || isRangeAvailable(selectedStartSlot, dur)) {
//       setDuration(dur);
//     } else {
//       toast({ title: 'Not available', description: `Not enough consecutive slots for ${dur} hours from ${selectedStartSlot}.`, variant: 'destructive' });
//     }
//   };

//   if (!lab) return null;

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle className="flex items-center gap-3 text-xl">
//             <Building2 className="h-6 w-6 text-primary" /> Book {lab.name}
//           </DialogTitle>
//           <DialogDescription>Select date, duration and start time.</DialogDescription>
//         </DialogHeader>

//         <div className="flex items-center justify-center gap-6 py-2">
//           {[1, 2].map(s => (
//             <div key={s} className={`flex items-center gap-2 ${step >= s ? 'text-primary' : 'text-muted-foreground'}`}>
//               <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>{s}</div>
//               <span className="font-medium text-sm">{s === 1 ? 'Select Time' : 'Confirm'}</span>
//             </div>
//           ))}
//         </div>

//         {step === 1 && (
//           <div className="space-y-5">
//             <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
//               <div><p className="font-medium">{lab.name}</p></div>
//               <div className="flex items-center gap-2">
//                 <Badge variant="outline"><Users className="h-3 w-3 mr-1" />{lab.capacity} seats</Badge>
//                 <Badge variant="secondary"><IndianRupee className="h-3 w-3 mr-1" />₹{lab.hourlyRate}/hr</Badge>
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label className="flex items-center gap-2"><Calendar className="h-4 w-4" /> Select Date</Label>
//               <input type="date" value={selectedDate} min={format(new Date(), 'yyyy-MM-dd')}
//                 onChange={e => setSelectedDate(e.target.value)}
//                 className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm" />
//             </div>

//             <div className="space-y-2">
//               <Label className="flex items-center gap-2"><Clock className="h-4 w-4" /> How many hours?</Label>
//               <div className="flex gap-2 flex-wrap">
//                 {[1, 2, 3, 4, 6, 8].map(h => (
//                   <button key={h} onClick={() => handleDurationChange(h)}
//                     className={`px-4 py-2 rounded-md border text-sm font-medium transition-all ${duration === h ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-input hover:border-primary hover:bg-primary/5'}`}>
//                     {h} {h === 1 ? 'Hour' : 'Hours'}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label>Select Start Time {selectedStartSlot && <span className="text-xs text-muted-foreground ml-1">→ ends at {endTime}</span>}</Label>
//               {loadingSlots ? (
//                 <div className="flex items-center justify-center py-8 text-muted-foreground">
//                   <Loader2 className="h-5 w-5 animate-spin mr-2" /> Loading slots...
//                 </div>
//               ) : availability.length === 0 ? (
//                 <p className="text-sm text-muted-foreground py-4 text-center">No slots available for this date.</p>
//               ) : (
//                 <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
//                   {availability.map(slot => {
//                     const slotTime = formatTime(slot.hour);
//                     const canStart = availableStartSlots.some(s => formatTime(s.hour) === slotTime);
//                     const isSelected = selectedStartSlot === slotTime;
//                     const isBooked = !slot.available;
//                     return (
//                       <button key={slot.hour} disabled={!canStart}
//                         onClick={() => canStart && setSelectedStartSlot(slotTime)}
//                         className={`p-2 rounded-md text-sm border text-center transition-all ${isBooked ? 'bg-destructive/10 text-destructive border-destructive/30 cursor-not-allowed line-through' : !canStart ? 'bg-muted text-muted-foreground border-muted cursor-not-allowed opacity-50' : isSelected ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-input hover:border-primary hover:bg-primary/5 cursor-pointer'}`}>
//                         {slotTime}
//                         <span className="block text-xs opacity-70">{isBooked ? 'Booked' : !canStart ? 'N/A' : isSelected ? '✓ Start' : 'Available'}</span>
//                       </button>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>

//             {selectedStartSlot && (
//               <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="font-medium text-primary">Booking Summary</p>
//                     <p className="text-sm text-muted-foreground mt-1">{selectedStartSlot} – {endTime} ({duration}h)</p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-xs text-muted-foreground">Estimated Cost</p>
//                     <p className="text-xl font-bold text-primary">₹{calculateCharges().toLocaleString()}</p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {step === 2 && (
//           <div className="space-y-5">
//             <div className="grid gap-3 p-5 bg-muted/30 rounded-lg">
//               <div className="grid grid-cols-2 gap-4 text-sm">
//                 <div><Label className="text-muted-foreground">Lab</Label><p className="font-medium mt-1">{lab.name}</p></div>
//                 <div><Label className="text-muted-foreground">Date</Label><p className="font-medium mt-1">{format(new Date(selectedDate), 'EEE, MMM d, yyyy')}</p></div>
//                 <div><Label className="text-muted-foreground">Time</Label><p className="font-medium mt-1">{selectedStartSlot} – {endTime}</p></div>
//                 <div><Label className="text-muted-foreground">Duration</Label><p className="font-medium mt-1">{duration} hour{duration > 1 ? 's' : ''}</p></div>
//                 <div className="col-span-2"><Label className="text-muted-foreground">Total Cost</Label><p className="font-bold text-primary text-lg mt-1">₹{calculateCharges().toLocaleString()}</p></div>
//               </div>
//             </div>
//             <div className="space-y-2">
//               <Label>Purpose of Booking *</Label>
//               <Textarea placeholder="e.g., Training session, Workshop, Team meeting"
//                 value={purpose} onChange={e => setPurpose(e.target.value)} rows={3} />
//             </div>
//           </div>
//         )}

//         <DialogFooter className="gap-2">
//           {step === 1 ? (
//             <>
//               <Button variant="outline" onClick={onClose}>Cancel</Button>
//               <Button onClick={() => setStep(2)} disabled={!selectedStartSlot} className="btn-gradient">Continue</Button>
//             </>
//           ) : (
//             <>
//               <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
//               <Button onClick={handleBook} disabled={!purpose.trim()} className="btn-gradient">Confirm Booking</Button>
//             </>
//           )}
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default BookingModal;


import React, { useState, useEffect } from 'react';
import { Clock, Users, IndianRupee, Building2, Loader2, Calendar } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Lab } from '@/types';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface AvailabilitySlot { hour: string; available: boolean; }
interface BookingModalProps { lab: Lab | null; open: boolean; onClose: () => void; onBook: (booking: { labId: string; date: string; slots: string[]; purpose: string }) => void; }

export const BookingModal: React.FC<BookingModalProps> = ({ lab, open, onClose, onBook }) => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [selectedStartSlot, setSelectedStartSlot] = useState<string>('');
  const [duration, setDuration] = useState<number>(1);
  const [purpose, setPurpose] = useState('');
  const [availability, setAvailability] = useState<AvailabilitySlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!lab || !selectedDate || !open) return;
    const fetchAvailability = async () => {
      setLoadingSlots(true); setSelectedStartSlot(''); setDuration(1);
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:8081/api/bookings/availability?classroomId=${lab.id}&date=${selectedDate}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error('Failed');
        const data = await res.json();
        setAvailability(Array.isArray(data) ? data : []);
      } catch { toast({ title: 'Error', description: 'Could not load availability.', variant: 'destructive' }); }
      finally { setLoadingSlots(false); }
    };
    fetchAvailability();
  }, [lab?.id, selectedDate, open]);

  const formatTime = (time: string) => time.substring(0, 5);
  const addHour = (time: string, hours: number) => { const [h, m] = time.split(':').map(Number); return `${String(h + hours).padStart(2, '0')}:${String(m).padStart(2, '0')}`; };
  const isRangeAvailable = (startTime: string, dur: number) => {
    const startIdx = availability.findIndex(s => formatTime(s.hour) === startTime);
    if (startIdx === -1) return false;
    for (let i = 0; i < dur; i++) { if (startIdx + i >= availability.length || !availability[startIdx + i].available) return false; }
    return true;
  };
  const availableStartSlots = availability.filter((slot, idx) => {
    if (!slot.available) return false;
    for (let i = 0; i < duration; i++) { if (idx + i >= availability.length || !availability[idx + i].available) return false; }
    return true;
  });
  const getSelectedSlots = () => selectedStartSlot ? Array.from({ length: duration }, (_, i) => addHour(selectedStartSlot, i)) : [];
  const calculateCharges = () => lab ? duration * lab.hourlyRate : 0;
  const endTime = selectedStartSlot ? addHour(selectedStartSlot, duration) : '';

  const handleBook = () => {
    if (!lab || !selectedStartSlot) return;
    onBook({ labId: lab.id, date: selectedDate, slots: getSelectedSlots(), purpose });
    setStep(1); setSelectedStartSlot(''); setDuration(1); setPurpose(''); onClose();
  };

  if (!lab) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl"><Building2 className="h-6 w-6 text-primary" />Book {lab.name}</DialogTitle>
          <DialogDescription>Select date, duration and start time.</DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center gap-6 py-2">
          {[1, 2].map(s => (
            <div key={s} className={`flex items-center gap-2 ${step >= s ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>{s}</div>
              <span className="font-medium text-sm">{s === 1 ? 'Select Time' : 'Confirm'}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div><p className="font-medium">{lab.name}</p></div>
              <div className="flex items-center gap-2">
                <Badge variant="outline"><Users className="h-3 w-3 mr-1" />{lab.capacity} seats</Badge>
                <Badge variant="secondary"><IndianRupee className="h-3 w-3 mr-1" />₹{lab.hourlyRate}/hr</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Calendar className="h-4 w-4" />Select Date</Label>
              <input type="date" value={selectedDate} min={format(new Date(), 'yyyy-MM-dd')} onChange={e => setSelectedDate(e.target.value)} className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm" />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Clock className="h-4 w-4" />How many hours?</Label>
              <div className="flex gap-2 flex-wrap">
                {[1, 2, 3, 4, 6, 8].map(h => (
                  <button key={h} onClick={() => { if (!selectedStartSlot || isRangeAvailable(selectedStartSlot, h)) { setDuration(h); } else { toast({ title: 'Not available', description: `Not enough consecutive slots for ${h} hours.`, variant: 'destructive' }); } }}
                    className={`px-4 py-2 rounded-md border text-sm font-medium transition-all ${duration === h ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-input hover:border-primary hover:bg-primary/5'}`}>
                    {h} {h === 1 ? 'Hour' : 'Hours'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Select Start Time {selectedStartSlot && <span className="text-xs text-muted-foreground ml-1">→ ends at {endTime}</span>}</Label>
              {loadingSlots ? (
                <div className="flex items-center justify-center py-8 text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin mr-2" />Loading slots...</div>
              ) : availability.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">No slots available for this date.</p>
              ) : (
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                  {availability.map(slot => {
                    const slotTime = formatTime(slot.hour);
                    const canStart = availableStartSlots.some(s => formatTime(s.hour) === slotTime);
                    const isSelected = selectedStartSlot === slotTime;
                    const isBooked = !slot.available;
                    return (
                      <button key={slot.hour} disabled={!canStart} onClick={() => canStart && setSelectedStartSlot(slotTime)}
                        className={`p-2 rounded-md text-sm border text-center transition-all ${isBooked ? 'bg-destructive/10 text-destructive border-destructive/30 cursor-not-allowed line-through' : !canStart ? 'bg-muted text-muted-foreground border-muted cursor-not-allowed opacity-50' : isSelected ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-input hover:border-primary hover:bg-primary/5 cursor-pointer'}`}>
                        {slotTime}
                        <span className="block text-xs opacity-70">{isBooked ? 'Booked' : !canStart ? 'N/A' : isSelected ? '✓ Start' : 'Available'}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {selectedStartSlot && (
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div><p className="font-medium text-primary">Booking Summary</p><p className="text-sm text-muted-foreground mt-1">{selectedStartSlot} – {endTime} ({duration}h)</p></div>
                  <div className="text-right"><p className="text-xs text-muted-foreground">Estimated Cost</p><p className="text-xl font-bold text-primary">₹{calculateCharges().toLocaleString()}</p></div>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="grid gap-3 p-5 bg-muted/30 rounded-lg">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><Label className="text-muted-foreground">Lab</Label><p className="font-medium mt-1">{lab.name}</p></div>
                <div><Label className="text-muted-foreground">Date</Label><p className="font-medium mt-1">{format(new Date(selectedDate), 'EEE, MMM d, yyyy')}</p></div>
                <div><Label className="text-muted-foreground">Time</Label><p className="font-medium mt-1">{selectedStartSlot} – {endTime}</p></div>
                <div><Label className="text-muted-foreground">Duration</Label><p className="font-medium mt-1">{duration} hour{duration > 1 ? 's' : ''}</p></div>
                <div className="col-span-2"><Label className="text-muted-foreground">Total Cost</Label><p className="font-bold text-primary text-lg mt-1">₹{calculateCharges().toLocaleString()}</p></div>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Purpose of Booking *</Label>
              <Textarea placeholder="e.g., Training session, Workshop, Team meeting" value={purpose} onChange={e => setPurpose(e.target.value)} rows={3} />
            </div>
          </div>
        )}

        <DialogFooter className="gap-2">
          {step === 1 ? (
            <><Button variant="outline" onClick={onClose}>Cancel</Button><Button onClick={() => setStep(2)} disabled={!selectedStartSlot} className="btn-gradient">Continue</Button></>
          ) : (
            <><Button variant="outline" onClick={() => setStep(1)}>Back</Button><Button onClick={handleBook} disabled={!purpose.trim()} className="btn-gradient">Confirm Booking</Button></>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;