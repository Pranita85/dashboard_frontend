// import React, { useState, useEffect } from 'react';
// import { Calendar, Clock, MoreVertical, X, Check, IndianRupee } from 'lucide-react';
// import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import {
//   DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import {
//   AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
//   AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
// } from '@/components/ui/alert-dialog';
// import { Layout } from '@/components/Layout';
// import { format } from 'date-fns';
// import { useToast } from '@/hooks/use-toast';
// import { useAuth } from '@/contexts/AuthContext';

// interface Booking {
//   id: number;
//   classroomId: number;
//   classroomName: string;
//   date: string;
//   startTime: string;
//   endTime: string;
//   status: string;
//   totalCost: number;
// }

// const MyBookings: React.FC = () => {
//   const { user } = useAuth();
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
//   const { toast } = useToast();

//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const res = await fetch(`http://localhost:8081/api/bookings/my?userId=${user?.id}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (!res.ok) throw new Error('Failed');
//         setBookings(await res.json());
//       } catch {
//         toast({ title: 'Error', description: 'Could not load bookings.', variant: 'destructive' });
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (user?.id) fetchBookings();
//   }, [user?.id]);

//   const activeBookings = bookings.filter(b => b.status === 'BOOKED');
//   const cancelledBookings = bookings.filter(b => b.status === 'CANCELLED');

//   const handleCancel = async () => {
//     if (!selectedBooking) return;
//     try {
//       const token = localStorage.getItem('token');
//       await fetch(`http://localhost:8081/api/bookings/${selectedBooking.id}/cancel`, {
//         method: 'PUT', headers: { Authorization: `Bearer ${token}` },
//       });
//       setBookings(prev => prev.map(b =>
//         b.id === selectedBooking.id ? { ...b, status: 'CANCELLED' } : b
//       ));
//       toast({ title: 'Cancelled', description: 'Booking has been cancelled.' });
//     } catch {
//       toast({ title: 'Error', description: 'Could not cancel.', variant: 'destructive' });
//     } finally {
//       setCancelDialogOpen(false);
//       setSelectedBooking(null);
//     }
//   };

//   const BookingCard = ({ booking }: { booking: Booking }) => (
//     <Card className="overflow-hidden hover:shadow-elevated transition-all">
//       <CardContent className="p-0">
//         <div className="flex">
//           <div className={`w-1.5 ${booking.status === 'BOOKED' ? 'bg-success' : 'bg-destructive'}`} />
//           <div className="flex-1 p-4">
//             <div className="flex items-start justify-between">
//               <div className="flex items-center gap-2">
//                 <h3 className="font-semibold">{booking.classroomName}</h3>
//                 <Badge className={booking.status === 'BOOKED'
//                   ? 'bg-success/10 text-success border-success/30'
//                   : ''} variant={booking.status === 'CANCELLED' ? 'destructive' : 'outline'}>
//                   {booking.status === 'BOOKED' ? 'Booked' : 'Cancelled'}
//                 </Badge>
//               </div>
//               {booking.status === 'BOOKED' && (
//                 <DropdownMenu>
//                   <DropdownMenuTrigger asChild>
//                     <Button variant="ghost" size="icon" className="h-8 w-8">
//                       <MoreVertical className="h-4 w-4" />
//                     </Button>
//                   </DropdownMenuTrigger>
//                   <DropdownMenuContent align="end" className="bg-popover">
//                     <DropdownMenuItem className="text-destructive" onClick={() => {
//                       setSelectedBooking(booking); setCancelDialogOpen(true);
//                     }}>
//                       <X className="h-4 w-4 mr-2" /> Cancel Booking
//                     </DropdownMenuItem>
//                   </DropdownMenuContent>
//                 </DropdownMenu>
//               )}
//             </div>
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
//               <div className="flex items-center gap-2 text-sm">
//                 <Calendar className="h-4 w-4 text-muted-foreground" />
//                 <span>{format(new Date(booking.date), 'MMM d, yyyy')}</span>
//               </div>
//               <div className="flex items-center gap-2 text-sm">
//                 <Clock className="h-4 w-4 text-muted-foreground" />
//                 <span>{booking.startTime?.substring(0, 5)} - {booking.endTime?.substring(0, 5)}</span>
//               </div>
//               {booking.totalCost > 0 && (
//                 <div className="flex items-center gap-2 text-sm font-medium text-primary">
//                   <IndianRupee className="h-4 w-4" />
//                   <span>{booking.totalCost.toLocaleString()}</span>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );

//   return (
//     <Layout>
//       <div className="space-y-6 animate-fade-in">
//         <div>
//           <h1 className="text-2xl font-bold">My Bookings</h1>
//           <p className="text-muted-foreground mt-1">View and manage your lab reservations</p>
//         </div>

//         {loading ? <div className="text-center py-12 text-muted-foreground">Loading...</div> : (
//           <Tabs defaultValue="active" className="space-y-6">
//             <TabsList>
//               <TabsTrigger value="active" className="flex items-center gap-2">
//                 <Check className="h-4 w-4" /> Active ({activeBookings.length})
//               </TabsTrigger>
//               <TabsTrigger value="cancelled" className="flex items-center gap-2">
//                 <X className="h-4 w-4" /> Cancelled ({cancelledBookings.length})
//               </TabsTrigger>
//             </TabsList>
//             <TabsContent value="active" className="space-y-4">
//               {activeBookings.length > 0 ? activeBookings.map(b => <BookingCard key={b.id} booking={b} />) : (
//                 <Card className="p-12 text-center">
//                   <Calendar className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
//                   <h3 className="font-medium text-lg">No active bookings</h3>
//                   <Button className="mt-4 btn-gradient" onClick={() => window.location.href = '/labs'}>
//                     Book a Lab
//                   </Button>
//                 </Card>
//               )}
//             </TabsContent>
//             <TabsContent value="cancelled" className="space-y-4">
//               {cancelledBookings.length > 0 ? cancelledBookings.map(b => <BookingCard key={b.id} booking={b} />) : (
//                 <Card className="p-12 text-center">
//                   <X className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
//                   <h3 className="font-medium text-lg">No cancelled bookings</h3>
//                 </Card>
//               )}
//             </TabsContent>
//           </Tabs>
//         )}

//         <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
//           <AlertDialogContent>
//             <AlertDialogHeader>
//               <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
//               <AlertDialogDescription>
//                 Cancel booking for <strong>{selectedBooking?.classroomName}</strong>? This cannot be undone.
//               </AlertDialogDescription>
//             </AlertDialogHeader>
//             <AlertDialogFooter>
//               <AlertDialogCancel>Keep Booking</AlertDialogCancel>
//               <AlertDialogAction onClick={handleCancel}
//                 className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
//                 Cancel Booking
//               </AlertDialogAction>
//             </AlertDialogFooter>
//           </AlertDialogContent>
//         </AlertDialog>
//       </div>
//     </Layout>
//   );
// };

// export default MyBookings;


import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MoreVertical, X, Check, IndianRupee } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Layout } from '@/components/Layout';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

interface Booking {
  id: number;
  classroomId: number;
  classroomName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: string;
  totalCost: number;
}

const MyBookings: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:8081/api/bookings/my?userId=${user?.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed');
        setBookings(await res.json());
      } catch {
        toast({ title: 'Error', description: 'Could not load bookings.', variant: 'destructive' });
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) fetchBookings();
  }, [user?.id]);

  const activeBookings = bookings.filter(b => b.status === 'BOOKED');
  const cancelledBookings = bookings.filter(b => b.status === 'CANCELLED');

  const handleCancel = async () => {
    if (!selectedBooking) return;
    try {
      const token = localStorage.getItem('token');
      await fetch(`http://localhost:8081/api/bookings/${selectedBooking.id}/cancel`, {
        method: 'PUT', headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(prev => prev.map(b =>
        b.id === selectedBooking.id ? { ...b, status: 'CANCELLED' } : b
      ));
      toast({ title: 'Cancelled', description: 'Booking has been cancelled.' });
    } catch {
      toast({ title: 'Error', description: 'Could not cancel.', variant: 'destructive' });
    } finally {
      setCancelDialogOpen(false);
      setSelectedBooking(null);
    }
  };

  const BookingCard = ({ booking }: { booking: Booking }) => (
    <Card className="overflow-hidden hover:shadow-elevated transition-all">
      <CardContent className="p-0">
        <div className="flex">
          <div className={`w-1.5 ${booking.status === 'BOOKED' ? 'bg-success' : 'bg-destructive'}`} />
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{booking.classroomName}</h3>
                <Badge className={booking.status === 'BOOKED'
                  ? 'bg-success/10 text-success border-success/30'
                  : ''} variant={booking.status === 'CANCELLED' ? 'destructive' : 'outline'}>
                  {booking.status === 'BOOKED' ? 'Booked' : 'Cancelled'}
                </Badge>
              </div>
              {booking.status === 'BOOKED' && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-popover">
                    <DropdownMenuItem className="text-destructive" onClick={() => {
                      setSelectedBooking(booking); setCancelDialogOpen(true);
                    }}>
                      <X className="h-4 w-4 mr-2" /> Cancel Booking
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{format(new Date(booking.date), 'MMM d, yyyy')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{booking.startTime?.substring(0, 5)} - {booking.endTime?.substring(0, 5)}</span>
              </div>
              {booking.totalCost > 0 && (
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <IndianRupee className="h-4 w-4" />
                  <span>{booking.totalCost.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold">My Bookings</h1>
          <p className="text-muted-foreground mt-1">View and manage your lab reservations</p>
        </div>

        {loading ? <div className="text-center py-12 text-muted-foreground">Loading...</div> : (
          <Tabs defaultValue="active" className="space-y-6">
            <TabsList>
              <TabsTrigger value="active" className="flex items-center gap-2">
                <Check className="h-4 w-4" /> Active ({activeBookings.length})
              </TabsTrigger>
              <TabsTrigger value="cancelled" className="flex items-center gap-2">
                <X className="h-4 w-4" /> Cancelled ({cancelledBookings.length})
              </TabsTrigger>
            </TabsList>
            <TabsContent value="active" className="space-y-4">
              {activeBookings.length > 0 ? activeBookings.map(b => <BookingCard key={b.id} booking={b} />) : (
                <Card className="p-12 text-center">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="font-medium text-lg">No active bookings</h3>
                  <Button className="mt-4 btn-gradient" onClick={() => window.location.href = '/labs'}>
                    Book a Lab
                  </Button>
                </Card>
              )}
            </TabsContent>
            <TabsContent value="cancelled" className="space-y-4">
              {cancelledBookings.length > 0 ? cancelledBookings.map(b => <BookingCard key={b.id} booking={b} />) : (
                <Card className="p-12 text-center">
                  <X className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="font-medium text-lg">No cancelled bookings</h3>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        )}

        <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
              <AlertDialogDescription>
                Cancel booking for <strong>{selectedBooking?.classroomName}</strong>? This cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep Booking</AlertDialogCancel>
              <AlertDialogAction onClick={handleCancel}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Cancel Booking
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </Layout>
  );
};

export default MyBookings;