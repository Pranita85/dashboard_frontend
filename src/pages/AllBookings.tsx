// // import React, { useState, useEffect } from 'react';
// // import { Search, Filter, Download, MoreVertical, X, Eye } from 'lucide-react';
// // import { Card, CardContent } from '@/components/ui/card';
// // import { Button } from '@/components/ui/button';
// // import { Input } from '@/components/ui/input';
// // import { Badge } from '@/components/ui/badge';
// // import {
// //   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// // } from '@/components/ui/table';
// // import {
// //   DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
// // } from '@/components/ui/dropdown-menu';
// // import {
// //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // } from '@/components/ui/select';
// // import { Layout } from '@/components/Layout';
// // import { format } from 'date-fns';
// // import { useToast } from '@/hooks/use-toast';

// // interface Booking {
// //   id: number;
// //   classroomId: number;
// //   classroomName: string;
// //   userId: number;
// //   userName: string;
// //   userEmail: string;
// //   date: string;
// //   startTime: string;
// //   endTime: string;
// //   status: string;
// //   totalCost: number;
// //   totalHours: number;
// // }

// // const AllBookings: React.FC = () => {
// //   const [bookings, setBookings] = useState<Booking[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [statusFilter, setStatusFilter] = useState('all');
// //   const { toast } = useToast();

// //   useEffect(() => {
// //     const fetchBookings = async () => {
// //       try {
// //         const token = localStorage.getItem('token');
// //         const res = await fetch('http://localhost:8081/api/bookings/all', {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //         if (!res.ok) throw new Error('Failed');
// //         setBookings(await res.json());
// //       } catch (err) {
// //         toast({ title: 'Error', description: 'Could not load bookings.', variant: 'destructive' });
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchBookings();
// //   }, []);

// //   const filtered = bookings.filter(b => {
// //     const matchSearch =
// //       (b.classroomName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
// //       (b.userName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
// //       (b.userEmail || '').toLowerCase().includes(searchQuery.toLowerCase());
// //     const matchStatus = statusFilter === 'all' || b.status === statusFilter;
// //     return matchSearch && matchStatus;
// //   });

// //   const handleCancel = async (id: number) => {
// //     try {
// //       const token = localStorage.getItem('token');
// //       await fetch(`http://localhost:8081/api/bookings/${id}/cancel`, {
// //         method: 'PUT', headers: { Authorization: `Bearer ${token}` },
// //       });
// //       setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'CANCELLED' } : b));
// //       toast({ title: 'Cancelled', description: 'Booking has been cancelled.' });
// //     } catch {
// //       toast({ title: 'Error', description: 'Could not cancel.', variant: 'destructive' });
// //     }
// //   };

// //   const getStatusBadge = (status: string) => {
// //     switch (status) {
// //       case 'BOOKED':    return <Badge className="bg-success/10 text-success border-success/30">Booked</Badge>;
// //       case 'CANCELLED': return <Badge variant="destructive">Cancelled</Badge>;
// //       default:          return <Badge variant="secondary">{status}</Badge>;
// //     }
// //   };

// //   return (
// //     <Layout>
// //       <div className="space-y-6 animate-fade-in">
// //         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
// //           <div>
// //             <h1 className="text-2xl font-bold">All Bookings</h1>
// //             <p className="text-muted-foreground mt-1">Manage and monitor all lab reservations</p>
// //           </div>
// //           <Button variant="outline" className="flex items-center gap-2">
// //             <Download className="h-4 w-4" /> Export CSV
// //           </Button>
// //         </div>

// //         <Card>
// //           <CardContent className="p-4">
// //             <div className="flex flex-col md:flex-row gap-4">
// //               <div className="relative flex-1">
// //                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
// //                 <Input placeholder="Search by lab, user..." value={searchQuery}
// //                   onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
// //               </div>
// //               <Select value={statusFilter} onValueChange={setStatusFilter}>
// //                 <SelectTrigger className="w-full md:w-[180px] bg-background">
// //                   <SelectValue placeholder="Status" />
// //                 </SelectTrigger>
// //                 <SelectContent className="bg-popover">
// //                   <SelectItem value="all">All Status</SelectItem>
// //                   <SelectItem value="BOOKED">Booked</SelectItem>
// //                   <SelectItem value="CANCELLED">Cancelled</SelectItem>
// //                 </SelectContent>
// //               </Select>
// //             </div>
// //           </CardContent>
// //         </Card>

// //         <Card>
// //           <CardContent className="p-0">
// //             {loading ? (
// //               <div className="text-center py-12 text-muted-foreground">Loading bookings...</div>
// //             ) : (
// //               <Table>
// //                 <TableHeader>
// //                   <TableRow>
// //                     <TableHead>Lab / Room</TableHead>
// //                     <TableHead>Booked By</TableHead>
// //                     <TableHead>Date & Time</TableHead>
// //                     <TableHead>Hours</TableHead>
// //                     <TableHead>Cost</TableHead>
// //                     <TableHead>Status</TableHead>
// //                     <TableHead className="text-right">Actions</TableHead>
// //                   </TableRow>
// //                 </TableHeader>
// //                 <TableBody>
// //                   {filtered.map(booking => (
// //                     <TableRow key={booking.id}>
// //                       <TableCell>
// //                         <p className="font-medium">{booking.classroomName || `Room #${booking.classroomId}`}</p>
// //                       </TableCell>
// //                       <TableCell>
// //                         <p className="font-medium">{booking.userName || '\u2014'}</p>
// //                         <p className="text-xs text-muted-foreground">{booking.userEmail || ''}</p>
// //                       </TableCell>
// //                       <TableCell>
// //                         <p>{format(new Date(booking.date), 'MMM d, yyyy')}</p>
// //                         <p className="text-sm text-muted-foreground">
// //                           {booking.startTime?.substring(0, 5)} - {booking.endTime?.substring(0, 5)}
// //                         </p>
// //                       </TableCell>
// //                       <TableCell>{booking.totalHours || '\u2014'}</TableCell>
// //                       <TableCell className="font-medium">
// //                         {booking.totalCost ? `\u20b9${booking.totalCost.toLocaleString()}` : '\u2014'}
// //                       </TableCell>
// //                       <TableCell>{getStatusBadge(booking.status)}</TableCell>
// //                       <TableCell className="text-right">
// //                         <DropdownMenu>
// //                           <DropdownMenuTrigger asChild>
// //                             <Button variant="ghost" size="icon" className="h-8 w-8">
// //                               <MoreVertical className="h-4 w-4" />
// //                             </Button>
// //                           </DropdownMenuTrigger>
// //                           <DropdownMenuContent align="end" className="bg-popover">
// //                             {booking.status !== 'CANCELLED' && (
// //                               <DropdownMenuItem className="text-destructive"
// //                                 onClick={() => handleCancel(booking.id)}>
// //                                 <X className="h-4 w-4 mr-2" /> Cancel
// //                               </DropdownMenuItem>
// //                             )}
// //                           </DropdownMenuContent>
// //                         </DropdownMenu>
// //                       </TableCell>
// //                     </TableRow>
// //                   ))}
// //                 </TableBody>
// //               </Table>
// //             )}
// //             {!loading && filtered.length === 0 && (
// //               <div className="text-center py-12">
// //                 <Filter className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
// //                 <h3 className="font-medium text-lg">No bookings found</h3>
// //               </div>
// //             )}
// //           </CardContent>
// //         </Card>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default AllBookings;

// import React, { useState, useEffect } from 'react';
// import { Search, Filter, Download, MoreVertical, X, Eye } from 'lucide-react';
// import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import {
//   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// } from '@/components/ui/table';
// import {
//   DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import {
//   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// } from '@/components/ui/select';
// import { Layout } from '@/components/Layout';
// import { format } from 'date-fns';
// import { useToast } from '@/hooks/use-toast';

// interface Booking {
//   id: number;
//   classroomId: number;
//   classroomName: string;
//   userId: number;
//   userName: string;
//   userEmail: string;
//   date: string;
//   startTime: string;
//   endTime: string;
//   status: string;
//   totalCost: number;
//   totalHours: number;
// }

// const AllBookings: React.FC = () => {
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');
//   const { toast } = useToast();

//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const res = await fetch('http://localhost:8081/api/bookings/all', {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (!res.ok) throw new Error('Failed');
//         setBookings(await res.json());
//       } catch (err) {
//         toast({ title: 'Error', description: 'Could not load bookings.', variant: 'destructive' });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchBookings();
//   }, []);

//   const filtered = bookings.filter(b => {
//     const matchSearch =
//       (b.classroomName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
//       (b.userName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
//       (b.userEmail || '').toLowerCase().includes(searchQuery.toLowerCase());
//     const matchStatus = statusFilter === 'all' || b.status === statusFilter;
//     return matchSearch && matchStatus;
//   });

//   const handleCancel = async (id: number) => {
//     try {
//       const token = localStorage.getItem('token');
//       await fetch(`http://localhost:8081/api/bookings/${id}/cancel`, {
//         method: 'PUT', headers: { Authorization: `Bearer ${token}` },
//       });
//       setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'CANCELLED' } : b));
//       toast({ title: 'Cancelled', description: 'Booking has been cancelled.' });
//     } catch {
//       toast({ title: 'Error', description: 'Could not cancel.', variant: 'destructive' });
//     }
//   };

//   const getStatusBadge = (status: string) => {
//     switch (status) {
//       case 'BOOKED':    return <Badge className="bg-success/10 text-success border-success/30">Booked</Badge>;
//       case 'CANCELLED': return <Badge variant="destructive">Cancelled</Badge>;
//       default:          return <Badge variant="secondary">{status}</Badge>;
//     }
//   };

//   return (
//     <Layout>
//       <div className="space-y-6 animate-fade-in">
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//           <div>
//             <h1 className="text-2xl font-bold">All Bookings</h1>
//             <p className="text-muted-foreground mt-1">Manage and monitor all lab reservations</p>
//           </div>
//           <Button variant="outline" className="flex items-center gap-2">
//             <Download className="h-4 w-4" /> Export CSV
//           </Button>
//         </div>

//         <Card>
//           <CardContent className="p-4">
//             <div className="flex flex-col md:flex-row gap-4">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                 <Input placeholder="Search by lab, user..." value={searchQuery}
//                   onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
//               </div>
//               <Select value={statusFilter} onValueChange={setStatusFilter}>
//                 <SelectTrigger className="w-full md:w-[180px] bg-background">
//                   <SelectValue placeholder="Status" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-popover">
//                   <SelectItem value="all">All Status</SelectItem>
//                   <SelectItem value="BOOKED">Booked</SelectItem>
//                   <SelectItem value="CANCELLED">Cancelled</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardContent className="p-0">
//             {loading ? (
//               <div className="text-center py-12 text-muted-foreground">Loading bookings...</div>
//             ) : (
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Lab / Room</TableHead>
//                     <TableHead>Booked By</TableHead>
//                     <TableHead>Date & Time</TableHead>
//                     <TableHead>Hours</TableHead>
//                     <TableHead>Cost</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead className="text-right">Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {filtered.map(booking => (
//                     <TableRow key={booking.id}>
//                       <TableCell>
//                         <p className="font-medium">{booking.classroomName || `Room #${booking.classroomId}`}</p>
//                       </TableCell>
//                       <TableCell>
//                         <p className="font-medium">{booking.userName || '\u2014'}</p>
//                         <p className="text-xs text-muted-foreground">{booking.userEmail || ''}</p>
//                       </TableCell>
//                       <TableCell>
//                         <p>{format(new Date(booking.date), 'MMM d, yyyy')}</p>
//                         <p className="text-sm text-muted-foreground">
//                           {booking.startTime?.substring(0, 5)} - {booking.endTime?.substring(0, 5)}
//                         </p>
//                       </TableCell>
//                       <TableCell>{booking.totalHours || '\u2014'}</TableCell>
//                       <TableCell className="font-medium">
//                         {booking.totalCost ? `\u20b9${booking.totalCost.toLocaleString()}` : '\u2014'}
//                       </TableCell>
//                       <TableCell>{getStatusBadge(booking.status)}</TableCell>
//                       <TableCell className="text-right">
//                         <DropdownMenu>
//                           <DropdownMenuTrigger asChild>
//                             <Button variant="ghost" size="icon" className="h-8 w-8">
//                               <MoreVertical className="h-4 w-4" />
//                             </Button>
//                           </DropdownMenuTrigger>
//                           <DropdownMenuContent align="end" className="bg-popover">
//                             {booking.status !== 'CANCELLED' && (
//                               <DropdownMenuItem className="text-destructive"
//                                 onClick={() => handleCancel(booking.id)}>
//                                 <X className="h-4 w-4 mr-2" /> Cancel
//                               </DropdownMenuItem>
//                             )}
//                           </DropdownMenuContent>
//                         </DropdownMenu>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             )}
//             {!loading && filtered.length === 0 && (
//               <div className="text-center py-12">
//                 <Filter className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
//                 <h3 className="font-medium text-lg">No bookings found</h3>
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       </div>
//     </Layout>
//   );
// };

// export default AllBookings;

import React, { useState, useEffect } from 'react';
import { Search, Filter, Download, CheckCircle, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Layout } from '@/components/Layout';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface Booking {
  id: number;
  classroomId: number;
  classroomName: string;
  userId: number;
  userName: string;
  userEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  status: string;
  totalCost: number;
  totalHours: number;
}

const AllBookings: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { toast } = useToast();

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  const fetchBookings = async () => {
    try {
      const res = await fetch('http://localhost:8081/api/bookings/all', { headers });
      if (!res.ok) throw new Error('Failed');
      setBookings(await res.json());
    } catch {
      toast({ title: 'Error', description: 'Could not load bookings.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const filtered = bookings.filter(b => {
    const matchSearch =
      (b.classroomName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.userName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.userEmail || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleCancel = async (id: number) => {
    try {
      await fetch(`http://localhost:8081/api/bookings/${id}/cancel`, { method: 'PUT', headers });
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'CANCELLED' } : b));
      toast({ title: 'Cancelled', description: 'Booking has been cancelled.' });
    } catch {
      toast({ title: 'Error', description: 'Could not cancel.', variant: 'destructive' });
    }
  };

  const handleApprove = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8081/api/bookings/${id}/approve`, { method: 'PUT', headers });
      if (!res.ok) throw new Error('Failed');
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'BOOKED' } : b));
      toast({ title: '✅ Approved!', description: 'Booking has been confirmed.' });
    } catch {
      toast({ title: 'Error', description: 'Could not approve booking.', variant: 'destructive' });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'BOOKED':    return <Badge className="bg-success/10 text-success border border-success/30">Confirmed</Badge>;
      case 'PENDING':   return <Badge className="bg-warning/10 text-warning border border-warning/30">Pending Approval</Badge>;
      case 'CANCELLED': return <Badge variant="destructive">Cancelled</Badge>;
      default:          return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const pendingCount = bookings.filter(b => b.status === 'PENDING').length;

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">All Bookings</h1>
            <p className="text-muted-foreground mt-1">Manage and monitor all lab reservations</p>
          </div>
          <div className="flex items-center gap-3">
            {pendingCount > 0 && (
              <Badge className="bg-warning/10 text-warning border border-warning/30 px-3 py-1">
                {pendingCount} pending approval
              </Badge>
            )}
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" /> Export CSV
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by lab, user..." value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[200px] bg-background">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="PENDING">Pending Approval</SelectItem>
                  <SelectItem value="BOOKED">Confirmed</SelectItem>
                  <SelectItem value="CANCELLED">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="text-center py-12 text-muted-foreground">Loading bookings...</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lab / Room</TableHead>
                    <TableHead>Booked By</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Hours</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map(booking => (
                    <TableRow key={booking.id}
                      className={booking.status === 'PENDING' ? 'bg-warning/5' : ''}>
                      <TableCell>
                        <p className="font-medium">{booking.classroomName || `Room #${booking.classroomId}`}</p>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{booking.userName || '—'}</p>
                        <p className="text-xs text-muted-foreground">{booking.userEmail || ''}</p>
                      </TableCell>
                      <TableCell>
                        <p>{booking.date ? format(new Date(booking.date), 'MMM d, yyyy') : '—'}</p>
                        <p className="text-sm text-muted-foreground">
                          {booking.startTime?.substring(0, 5)} - {booking.endTime?.substring(0, 5)}
                        </p>
                      </TableCell>
                      <TableCell>{booking.totalHours || '—'}</TableCell>
                      <TableCell className="font-medium">
                        {booking.totalCost ? `₹${booking.totalCost.toLocaleString()}` : '—'}
                      </TableCell>
                      <TableCell>{getStatusBadge(booking.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* Approve button — only for PENDING */}
                          {booking.status === 'PENDING' && (
                            <Button size="sm" className="h-8 text-xs gap-1 bg-success hover:bg-success/90 text-white"
                              onClick={() => handleApprove(booking.id)}>
                              <CheckCircle className="h-3 w-3" /> Approve
                            </Button>
                          )}
                          {/* Cancel button — for PENDING and BOOKED */}
                          {(booking.status === 'PENDING' || booking.status === 'BOOKED') && (
                            <Button size="sm" variant="outline"
                              className="h-8 text-xs gap-1 text-destructive border-destructive/30 hover:bg-destructive/10"
                              onClick={() => handleCancel(booking.id)}>
                              <X className="h-3 w-3" /> Cancel
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
            {!loading && filtered.length === 0 && (
              <div className="text-center py-12">
                <Filter className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                <h3 className="font-medium text-lg">No bookings found</h3>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default AllBookings;