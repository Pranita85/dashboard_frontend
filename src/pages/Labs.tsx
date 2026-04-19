// // import React, { useState, useEffect } from 'react';
// // import { Search, Filter } from 'lucide-react';
// // import { Input } from '@/components/ui/input';
// // import { Button } from '@/components/ui/button';
// // import {
// //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // } from '@/components/ui/select';
// // import { Layout } from '@/components/Layout';
// // import { LabCard } from '@/components/LabCard';
// // import { BookingModal } from '@/components/BookingModal';
// // import { Lab } from '@/types';
// // import { useToast } from '@/hooks/use-toast';
// // import { useAuth } from '@/contexts/AuthContext';

// // const Labs: React.FC = () => {
// //   const { user } = useAuth();
// //   const [labs, setLabs] = useState<Lab[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [departmentFilter, setDepartmentFilter] = useState('all');
// //   const [acFilter, setAcFilter] = useState('all');
// //   const [selectedLab, setSelectedLab] = useState<Lab | null>(null);
// //   const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
// //   const { toast } = useToast();

// //   useEffect(() => {
// //     const fetchLabs = async () => {
// //       try {
// //         const token = localStorage.getItem('token');
// //         const res = await fetch('http://localhost:8081/api/classrooms', {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });
// //         if (!res.ok) throw new Error('Failed to fetch');
// //         const data = await res.json();

// //         // Map backend fields to frontend Lab type
// //         const mapped: Lab[] = data.map((item: any) => ({
// //           id: String(item.id),
// //           name: item.name,
// //           capacity: item.capacity,
// //           bccNumber: item.bccNumber || `BCC-${item.id}`,
// //           department: item.department || 'General',
// //           isAC: item.ac ?? item.isAC ?? false,
// //           facilities: item.facilities || [],
// //           hourlyRate: item.pricePerHour || item.hourlyRate || 0,
// //         }));

// //         setLabs(mapped);
// //       } catch {
// //         toast({ title: 'Error', description: 'Could not load labs.', variant: 'destructive' });
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchLabs();
// //   }, []);

// //   const departments = [...new Set(labs.map(lab => lab.department))];

// //   const filteredLabs = labs.filter(lab => {
// //     const matchesSearch =
// //       lab.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //       lab.bccNumber.toLowerCase().includes(searchQuery.toLowerCase());
// //     const matchesDept = departmentFilter === 'all' || lab.department === departmentFilter;
// //     const matchesAC =
// //       acFilter === 'all' ||
// //       (acFilter === 'ac' && lab.isAC) ||
// //       (acFilter === 'non-ac' && !lab.isAC);
// //     return matchesSearch && matchesDept && matchesAC;
// //   });

// //   const handleSelectLab = (lab: Lab) => {
// //     setSelectedLab(lab);
// //     setIsBookingModalOpen(true);
// //   };

// //   const handleBook = async (booking: { labId: string; date: string; slots: string[]; purpose: string }) => {
// //     try {
// //       const token = localStorage.getItem('token');
// //       const startTime = booking.slots[0];
// //       const lastSlot = booking.slots[booking.slots.length - 1];
// //       // end time = last slot hour + 1
// //       const endHour = parseInt(lastSlot.split(':')[0]) + 1;
// //       const endTime = `${String(endHour).padStart(2, '0')}:00`;

// //       const res = await fetch('http://localhost:8081/api/bookings', {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: JSON.stringify({
// //           classroomId: parseInt(booking.labId),
// //           userId: parseInt(user?.id || '0'),
// //           date: booking.date,
// //           startTime,
// //           endTime,
// //           purpose: booking.purpose,
// //         }),
// //       });

// //       if (!res.ok) throw new Error('Booking failed');

// //       toast({
// //         title: 'Booking Confirmed!',
// //         description: `Your booking for ${selectedLab?.name} has been confirmed.`,
// //       });
// //     } catch {
// //       toast({ title: 'Error', description: 'Could not complete booking.', variant: 'destructive' });
// //     }
// //   };

// //   return (
// //     <Layout>
// //       <div className="space-y-6 animate-fade-in">
// //         <div>
// //           <h1 className="text-2xl font-bold text-foreground">Labs & Classrooms</h1>
// //           <p className="text-muted-foreground mt-1">Browse and book available labs and training rooms</p>
// //         </div>

// //         <div className="flex flex-col md:flex-row gap-4">
// //           <div className="relative flex-1">
// //             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
// //             <Input
// //               placeholder="Search by name or BCC number..."
// //               value={searchQuery}
// //               onChange={(e) => setSearchQuery(e.target.value)}
// //               className="pl-10"
// //             />
// //           </div>
// //           <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
// //             <SelectTrigger className="w-full md:w-[180px] bg-background">
// //               <SelectValue placeholder="Department" />
// //             </SelectTrigger>
// //             <SelectContent className="bg-popover">
// //               <SelectItem value="all">All Departments</SelectItem>
// //               {departments.map(dept => (
// //                 <SelectItem key={dept} value={dept}>{dept}</SelectItem>
// //               ))}
// //             </SelectContent>
// //           </Select>
// //           <Select value={acFilter} onValueChange={setAcFilter}>
// //             <SelectTrigger className="w-full md:w-[140px] bg-background">
// //               <SelectValue placeholder="AC Type" />
// //             </SelectTrigger>
// //             <SelectContent className="bg-popover">
// //               <SelectItem value="all">All Types</SelectItem>
// //               <SelectItem value="ac">AC Only</SelectItem>
// //               <SelectItem value="non-ac">Non-AC Only</SelectItem>
// //             </SelectContent>
// //           </Select>
// //         </div>

// //         <p className="text-sm text-muted-foreground">
// //           Showing {filteredLabs.length} of {labs.length} labs
// //         </p>

// //         {loading ? (
// //           <div className="text-center py-12 text-muted-foreground">Loading labs...</div>
// //         ) : (
// //           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
// //             {filteredLabs.map(lab => (
// //               <LabCard key={lab.id} lab={lab} onSelect={handleSelectLab} />
// //             ))}
// //           </div>
// //         )}

// //         {!loading && filteredLabs.length === 0 && (
// //           <div className="text-center py-12">
// //             <Filter className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
// //             <h3 className="font-medium text-lg">No labs found</h3>
// //             <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
// //             <Button variant="outline" className="mt-4" onClick={() => {
// //               setSearchQuery(''); setDepartmentFilter('all'); setAcFilter('all');
// //             }}>
// //               Clear Filters
// //             </Button>
// //           </div>
// //         )}

// //         <BookingModal
// //           lab={selectedLab}
// //           open={isBookingModalOpen}
// //           onClose={() => { setIsBookingModalOpen(false); setSelectedLab(null); }}
// //           onBook={handleBook}
// //         />
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default Labs;


// import React, { useState, useEffect } from 'react';
// import { Search, Filter } from 'lucide-react';
// import { Input } from '@/components/ui/input';
// import { Button } from '@/components/ui/button';
// import {
//   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// } from '@/components/ui/select';
// import { Layout } from '@/components/Layout';
// import { LabCard } from '@/components/LabCard';
// import { BookingModal } from '@/components/BookingModal';
// import { Lab } from '@/types';
// import { useToast } from '@/hooks/use-toast';
// import { useAuth } from '@/contexts/AuthContext';

// const Labs: React.FC = () => {
//   const { user } = useAuth();
//   const [labs, setLabs] = useState<Lab[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [departmentFilter, setDepartmentFilter] = useState('all');
//   const [acFilter, setAcFilter] = useState('all');
//   const [selectedLab, setSelectedLab] = useState<Lab | null>(null);
//   const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
//   const { toast } = useToast();

//   useEffect(() => {
//     const fetchLabs = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const res = await fetch('http://localhost:8081/api/classrooms', {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         if (!res.ok) throw new Error('Failed to fetch');
//         const data = await res.json();

//         // Map backend fields to frontend Lab type
//         const mapped: Lab[] = data.map((item: any) => ({
//           id: String(item.id),
//           name: item.name,
//           capacity: item.capacity,
//           bccNumber: item.bccNumber || `BCC-${item.id}`,
//           department: item.department || 'General',
//           isAC: item.ac ?? item.isAC ?? false,
//           facilities: item.facilities || [],
//           hourlyRate: item.pricePerHour || item.hourlyRate || 0,
//         }));

//         setLabs(mapped);
//       } catch {
//         toast({ title: 'Error', description: 'Could not load labs.', variant: 'destructive' });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchLabs();
//   }, []);

//   const departments = [...new Set(labs.map(lab => lab.department))];

//   const filteredLabs = labs.filter(lab => {
//     const matchesSearch =
//       lab.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       lab.bccNumber.toLowerCase().includes(searchQuery.toLowerCase());
//     const matchesDept = departmentFilter === 'all' || lab.department === departmentFilter;
//     const matchesAC =
//       acFilter === 'all' ||
//       (acFilter === 'ac' && lab.isAC) ||
//       (acFilter === 'non-ac' && !lab.isAC);
//     return matchesSearch && matchesDept && matchesAC;
//   });

//   const handleSelectLab = (lab: Lab) => {
//     setSelectedLab(lab);
//     setIsBookingModalOpen(true);
//   };

//   const handleBook = async (booking: { labId: string; date: string; slots: string[]; purpose: string }) => {
//     try {
//       const token = localStorage.getItem('token');
//       const startTime = booking.slots[0];
//       const lastSlot = booking.slots[booking.slots.length - 1];
//       // end time = last slot hour + 1
//       const endHour = parseInt(lastSlot.split(':')[0]) + 1;
//       const endTime = `${String(endHour).padStart(2, '0')}:00`;

//       const res = await fetch('http://localhost:8081/api/bookings', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           classroomId: parseInt(booking.labId),
//           userId: parseInt(user?.id || '0'),
//           date: booking.date,
//           startTime,
//           endTime,
//           purpose: booking.purpose,
//         }),
//       });

//       if (!res.ok) throw new Error('Booking failed');

//       toast({
//         title: 'Booking Confirmed!',
//         description: `Your booking for ${selectedLab?.name} has been confirmed.`,
//       });
//     } catch {
//       toast({ title: 'Error', description: 'Could not complete booking.', variant: 'destructive' });
//     }
//   };

//   return (
//     <Layout>
//       <div className="space-y-6 animate-fade-in">
//         <div>
//           <h1 className="text-2xl font-bold text-foreground">Labs & Classrooms</h1>
//           <p className="text-muted-foreground mt-1">Browse and book available labs and training rooms</p>
//         </div>

//         <div className="flex flex-col md:flex-row gap-4">
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search by name or BCC number..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="pl-10"
//             />
//           </div>
//           <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
//             <SelectTrigger className="w-full md:w-[180px] bg-background">
//               <SelectValue placeholder="Department" />
//             </SelectTrigger>
//             <SelectContent className="bg-popover">
//               <SelectItem value="all">All Departments</SelectItem>
//               {departments.map(dept => (
//                 <SelectItem key={dept} value={dept}>{dept}</SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//           <Select value={acFilter} onValueChange={setAcFilter}>
//             <SelectTrigger className="w-full md:w-[140px] bg-background">
//               <SelectValue placeholder="AC Type" />
//             </SelectTrigger>
//             <SelectContent className="bg-popover">
//               <SelectItem value="all">All Types</SelectItem>
//               <SelectItem value="ac">AC Only</SelectItem>
//               <SelectItem value="non-ac">Non-AC Only</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>

//         <p className="text-sm text-muted-foreground">
//           Showing {filteredLabs.length} of {labs.length} labs
//         </p>

//         {loading ? (
//           <div className="text-center py-12 text-muted-foreground">Loading labs...</div>
//         ) : (
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {filteredLabs.map(lab => (
//               <LabCard key={lab.id} lab={lab} onSelect={handleSelectLab} />
//             ))}
//           </div>
//         )}

//         {!loading && filteredLabs.length === 0 && (
//           <div className="text-center py-12">
//             <Filter className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
//             <h3 className="font-medium text-lg">No labs found</h3>
//             <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
//             <Button variant="outline" className="mt-4" onClick={() => {
//               setSearchQuery(''); setDepartmentFilter('all'); setAcFilter('all');
//             }}>
//               Clear Filters
//             </Button>
//           </div>
//         )}

//         <BookingModal
//           lab={selectedLab}
//           open={isBookingModalOpen}
//           onClose={() => { setIsBookingModalOpen(false); setSelectedLab(null); }}
//           onBook={handleBook}
//         />
//       </div>
//     </Layout>
//   );
// };

// export default Labs;


import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { LabCard } from '@/components/LabCard';
import { BookingModal } from '@/components/BookingModal';
import { Layout } from '@/components/Layout';
import { Lab } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

const Labs: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [labs, setLabs] = useState<Lab[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLab, setSelectedLab] = useState<Lab | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'All' | 'SDC' | 'HR Building'>('All');

  useEffect(() => {
    const fetchLabs = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:8081/api/classrooms', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed');
        const data = await res.json();
        const mapped: Lab[] = (Array.isArray(data) ? data : []).map((c: any) => ({
          id: String(c.id),
          name: c.name || '',
          capacity: c.capacity || 0,
          bccNumber: c.bccNumber || `BCC-${c.id}`,
          department: c.department || 'General',
          isAC: c.ac ?? false,
          facilities: c.facilities || [],
          hourlyRate: c.pricePerHour || 0,
        }));
        setLabs(mapped);
      } catch {
        toast({ title: 'Error', description: 'Could not load labs.', variant: 'destructive' });
      } finally {
        setLoading(false);
      }
    };
    fetchLabs();
  }, []);

  // Filter by tab and search
  const filtered = labs.filter(lab => {
    const matchSearch = lab.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTab = activeTab === 'All' || lab.department === activeTab;
    return matchSearch && matchTab;
  });

  const sdcCount = labs.filter(l => l.department === 'SDC').length;
  const hrCount = labs.filter(l => l.department === 'HR Building').length;
  const allCount = labs.length;

  const handleSelect = (lab: Lab) => {
    setSelectedLab(lab);
    setModalOpen(true);
  };

  const handleBook = async (booking: { labId: string; date: string; slots: string[]; purpose: string }) => {
    try {
      const token = localStorage.getItem('token');
      const slots = booking.slots.sort();
      const startTime = slots[0] + ':00';
      const lastSlot = slots[slots.length - 1];
      const [h, m] = lastSlot.split(':').map(Number);
      const endTime = `${String(h + 1).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`;

      const res = await fetch('http://localhost:8081/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          classroomId: parseInt(booking.labId),
          userId: user?.id,
          date: booking.date,
          startTime,
          endTime,
          purpose: booking.purpose,
        }),
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || 'Booking failed');
      }

      toast({ title: '🎉 Booking Confirmed!', description: `${selectedLab?.name} booked for ${booking.date}` });
    } catch (e: any) {
      toast({ title: 'Booking Failed', description: e.message, variant: 'destructive' });
    }
  };

  const tabs: { label: string; value: 'All' | 'SDC' | 'HR Building'; count: number; color: string }[] = [
    { label: 'All Labs', value: 'All', count: allCount, color: 'bg-primary text-primary-foreground' },
    { label: 'SDC Department', value: 'SDC', count: sdcCount, color: 'bg-emerald-600 text-white' },
    { label: 'HR Building', value: 'HR Building', count: hrCount, color: 'bg-indigo-600 text-white' },
  ];

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Labs & Rooms</h1>
          <p className="text-muted-foreground mt-1">Browse and book available labs by department</p>
        </div>

        {/* Department Tabs */}
        <div className="flex items-center gap-3 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border
                ${activeTab === tab.value
                  ? `${tab.color} border-transparent shadow-md`
                  : 'bg-background border-border text-muted-foreground hover:border-primary hover:text-primary'
                }`}
            >
              {tab.label}
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold
                ${activeTab === tab.value ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search labs by name..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filtered.length}</span> lab{filtered.length !== 1 ? 's' : ''}
            {activeTab !== 'All' && <span> in <span className="font-medium text-foreground">{activeTab}</span></span>}
          </p>
        )}

        {/* Lab Grid */}
        {loading ? (
          <div className="text-center py-16 text-muted-foreground">Loading labs...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg font-medium">No labs found</p>
            <p className="text-sm mt-1">Try changing your search or department filter</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map(lab => (
              <LabCard key={lab.id} lab={lab} onSelect={handleSelect} />
            ))}
          </div>
        )}
      </div>

      <BookingModal
        lab={selectedLab}
        open={modalOpen}
        onClose={() => { setModalOpen(false); setSelectedLab(null); }}
        onBook={handleBook}
      />
    </Layout>
  );
};

export default Labs;