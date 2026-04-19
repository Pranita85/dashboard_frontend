// import React, { useEffect, useState } from 'react';
// import { Calendar, Building2, ClipboardList, TrendingUp, Clock, Users } from 'lucide-react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { StatCard } from '@/components/StatCard';
// import { Layout } from '@/components/Layout';
// import { useAuth } from '@/contexts/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import { format } from 'date-fns';
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
// } from 'recharts';

// const Dashboard: React.FC = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const isAdmin = user?.role === 'admin';

//   // Admin state
//   const [adminReport, setAdminReport] = useState<any>(null);
//   const [weeklyData, setWeeklyData] = useState<any[]>([]);

//   // User state
//   const [userStats, setUserStats] = useState<any>(null);

//   // Shared
//   const [recentBookings, setRecentBookings] = useState<any[]>([]);
//   const [labCount, setLabCount] = useState(0);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     const headers = { Authorization: `Bearer ${token}` };

//     const fetchAll = async () => {
//       try {
//         // Always fetch lab count and recent bookings
//         const labsRes = await fetch('http://localhost:8081/api/classrooms', { headers });
//         const labs = await labsRes.json();
//         setLabCount(labs.length);

//         if (isAdmin) {
//           // Admin: fetch overall report + analytics + all recent bookings
//           const [reportRes, analyticsRes, bookingsRes] = await Promise.all([
//             fetch('http://localhost:8081/api/dashboard/report', { headers }),
//             fetch('http://localhost:8081/api/dashboard/analytics', { headers }),
//             fetch('http://localhost:8081/api/bookings/all', { headers }),
//           ]);
//           setAdminReport(await reportRes.json());
//           setWeeklyData(await analyticsRes.json());
//           const allBookings = await bookingsRes.json();
//           // Show 3 most recent
//           setRecentBookings(allBookings.slice(0, 3));
//         } else {
//           // Staff: fetch user-specific stats + own bookings
//           const [statsRes, myBookingsRes] = await Promise.all([
//             fetch(`http://localhost:8081/api/dashboard/user-stats?userId=${user?.id}`, { headers }),
//             fetch(`http://localhost:8081/api/bookings/my?userId=${user?.id}`, { headers }),
//           ]);
//           setUserStats(await statsRes.json());
//           const myBookings = await myBookingsRes.json();
//           setRecentBookings(myBookings.filter((b: any) => b.status === 'BOOKED').slice(0, 3));
//         }
//       } catch (err) {
//         console.error('Dashboard fetch failed:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (user?.id) fetchAll();
//   }, [isAdmin, user?.id]);

//   if (loading) return (
//     <Layout>
//       <div className="flex items-center justify-center h-64">
//         <p className="text-muted-foreground">Loading dashboard...</p>
//       </div>
//     </Layout>
//   );

//   return (
//     <Layout>
//       <div className="space-y-6 animate-fade-in">

//         {/* Welcome */}
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//           <div>
//             <h1 className="text-2xl font-bold text-foreground">
//               Welcome back, {user?.name?.split(' ')[0]}! \ud83d\udc4b
//             </h1>
//             <p className="text-muted-foreground mt-1">
//               {isAdmin
//                 ? "Here's an overview of your lab booking system"
//                 : 'View your bookings and reserve a lab'}
//             </p>
//           </div>
//           <Button onClick={() => navigate('/labs')} className="btn-gradient">
//             <Calendar className="h-4 w-4 mr-2" /> Book a Lab
//           </Button>
//         </div>

//         {/* Stats */}
//         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//           {isAdmin ? (
//             <>
//               <StatCard title="Total Bookings" value={adminReport?.totalBookings ?? 0}
//                 icon={ClipboardList} trend={{ value: 12, isPositive: true }} variant="primary" />
//               <StatCard title="Total Revenue"
//                 value={`\u20b9${(adminReport?.totalRevenue ?? 0).toLocaleString()}`}
//                 icon={TrendingUp} trend={{ value: 8, isPositive: true }} variant="success" />
//               <StatCard title="Occupancy Rate" value={`${adminReport?.occupancyRate ?? 0}%`}
//                 icon={Building2} trend={{ value: 5, isPositive: true }} variant="warning" />
//               <StatCard title="Total Labs" value={labCount}
//                 icon={Users} description="Across all departments" />
//             </>
//           ) : (
//             <>
//               <StatCard title="My Bookings" value={userStats?.myBookings ?? 0}
//                 icon={ClipboardList} trend={{ value: 0, isPositive: true }} variant="primary" />
//               <StatCard title="Hours Booked" value={userStats?.myHours ?? 0}
//                 icon={Clock} variant="success" />
//               <StatCard title="Available Labs" value={labCount}
//                 icon={Building2} description="Ready to book" variant="warning" />
//               <StatCard title="My Account" value={user?.role === 'admin' ? 'Admin' : 'Staff'}
//                 icon={Users} description={user?.email ?? ''} />
//             </>
//           )}
//         </div>

//         {/* Admin charts */}
//         {isAdmin && weeklyData.length > 0 && (
//           <div className="grid gap-6 lg:grid-cols-2">
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-lg">Weekly Booking Trends</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="h-[280px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart data={weeklyData}>
//                       <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                       <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                       <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                       <Tooltip contentStyle={{
//                         backgroundColor: 'hsl(var(--card))',
//                         border: '1px solid hsl(var(--border))',
//                         borderRadius: '8px',
//                       }} />
//                       <Bar dataKey="bookingCount" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-lg">Revenue (\u20b9)</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="h-[280px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart data={weeklyData}>
//                       <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                       <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                       <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                       <Tooltip contentStyle={{
//                         backgroundColor: 'hsl(var(--card))',
//                         border: '1px solid hsl(var(--border))',
//                         borderRadius: '8px',
//                       }}
//                         formatter={(v: number) => [`\u20b9${v.toLocaleString()}`, 'Revenue']} />
//                       <Bar dataKey="revenue" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         )}

//         {/* Recent Bookings + Quick Actions */}
//         <div className="grid gap-6 lg:grid-cols-3">
//           <Card className="lg:col-span-2">
//             <CardHeader className="flex flex-row items-center justify-between">
//               <CardTitle className="text-lg">
//                 {isAdmin ? 'Recent Bookings' : 'My Upcoming Bookings'}
//               </CardTitle>
//               <Button variant="ghost" size="sm"
//                 onClick={() => navigate(isAdmin ? '/all-bookings' : '/my-bookings')}>
//                 View All
//               </Button>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {recentBookings.length > 0 ? recentBookings.map((booking: any) => (
//                   <div key={booking.id}
//                     className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
//                     <div className="flex items-center gap-4">
//                       <div className="p-3 rounded-lg bg-primary/10">
//                         <Building2 className="h-5 w-5 text-primary" />
//                       </div>
//                       <div>
//                         <p className="font-medium">
//                           {booking.classroomName || `Room #${booking.classroomId}`}
//                         </p>
//                         <div className="flex items-center gap-2 text-sm text-muted-foreground">
//                           <Calendar className="h-3 w-3" />
//                           <span>{format(new Date(booking.date), 'MMM d, yyyy')}</span>
//                           <Clock className="h-3 w-3 ml-2" />
//                           <span>
//                             {booking.startTime?.substring(0, 5)} - {booking.endTime?.substring(0, 5)}
//                           </span>
//                         </div>
//                         {isAdmin && booking.userName && (
//                           <p className="text-xs text-muted-foreground mt-1">By: {booking.userName}</p>
//                         )}
//                       </div>
//                     </div>
//                     <Badge variant={booking.status === 'BOOKED' ? 'default' : 'secondary'}>
//                       {booking.status}
//                     </Badge>
//                   </div>
//                 )) : (
//                   <div className="text-center py-8 text-muted-foreground">
//                     <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
//                     <p>No bookings yet</p>
//                     <Button variant="link" onClick={() => navigate('/labs')} className="mt-2">
//                       Book a lab now
//                     </Button>
//                   </div>
//                 )}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Quick Actions */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Quick Actions</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               <Button variant="outline" className="w-full justify-start h-12"
//                 onClick={() => navigate('/labs')}>
//                 <Calendar className="h-4 w-4 mr-3" /> Book a New Lab
//               </Button>
//               <Button variant="outline" className="w-full justify-start h-12"
//                 onClick={() => navigate('/labs')}>
//                 <Building2 className="h-4 w-4 mr-3" /> View All Labs
//               </Button>
//               <Button variant="outline" className="w-full justify-start h-12"
//                 onClick={() => navigate('/my-bookings')}>
//                 <ClipboardList className="h-4 w-4 mr-3" /> My Bookings
//               </Button>
//               {isAdmin && (
//                 <Button variant="outline" className="w-full justify-start h-12"
//                   onClick={() => navigate('/analytics')}>
//                   <TrendingUp className="h-4 w-4 mr-3" /> View Analytics
//                 </Button>
//               )}
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Dashboard;

import React, { useEffect, useState, useCallback } from 'react';
import { Calendar, Building2, ClipboardList, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { StatCard } from '@/components/StatCard';
import { Layout } from '@/components/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';

  const [adminReport, setAdminReport] = useState<any>(null);
  const [userStats, setUserStats] = useState<any>(null);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [todayBookings, setTodayBookings] = useState<any[]>([]);
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [allBookings, setAllBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const today = format(new Date(), 'yyyy-MM-dd');

  const fetchData = useCallback(async () => {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    try {
      const [labsRes, allBookingsRes] = await Promise.all([
        fetch('http://localhost:8081/api/classrooms', { headers }),
        fetch('http://localhost:8081/api/bookings/all', { headers }),
      ]);
      const labs = Array.isArray(await labsRes.json()) ? await (await fetch('http://localhost:8081/api/classrooms', { headers })).json() : [];
      const all = Array.isArray(await allBookingsRes.json()) ? await (await fetch('http://localhost:8081/api/bookings/all', { headers })).json() : [];
      setClassrooms(labs);
      setAllBookings(all);

      if (isAdmin) {
        const reportRes = await fetch('http://localhost:8081/api/dashboard/report', { headers });
        setAdminReport(await reportRes.json());
        setRecentBookings(all.slice(0, 4));
        setTodayBookings(all.filter((b: any) => b.date === today && (b.status === 'BOOKED' || b.status === 'PENDING')));
      } else {
        const [statsRes, myRes] = await Promise.all([
          fetch(`http://localhost:8081/api/dashboard/user-stats?userId=${user?.id}`, { headers }),
          fetch(`http://localhost:8081/api/bookings/my?userId=${user?.id}`, { headers }),
        ]);
        setUserStats(await statsRes.json());
        const my = Array.isArray(await myRes.json()) ? await (await fetch(`http://localhost:8081/api/bookings/my?userId=${user?.id}`, { headers })).json() : [];
        setRecentBookings(my.filter((b: any) => b.status === 'BOOKED' || b.status === 'PENDING').slice(0, 4));
        setTodayBookings(my.filter((b: any) => b.date === today && (b.status === 'BOOKED' || b.status === 'PENDING')));
      }
    } catch (err) { console.error('Dashboard fetch failed:', err); }
    finally { setLoading(false); }
  }, [isAdmin, user?.id, today]);

  useEffect(() => { if (user?.id) fetchData(); }, [fetchData]);

  const handleCancel = async (bookingId: number) => {
    const token = localStorage.getItem('token');
    await fetch(`http://localhost:8081/api/bookings/${bookingId}/cancel`, {
      method: 'PUT', headers: { Authorization: `Bearer ${token}` },
    });
    fetchData();
  };

  const todayAllBookings = allBookings.filter((b: any) => b.date === today && (b.status === 'BOOKED' || b.status === 'PENDING'));
  const labAvailability = classrooms.map(lab => {
    const labBookings = todayAllBookings.filter((b: any) => b.classroomId === lab.id);
    return { ...lab, bookedToday: labBookings.length > 0, bookings: labBookings };
  });
  const availableCount = labAvailability.filter(l => !l.bookedToday).length;

  if (loading) return <Layout><div className="flex items-center justify-center h-64"><p className="text-muted-foreground">Loading dashboard...</p></div></Layout>;

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-muted-foreground mt-1">{isAdmin ? "Here's an overview of your lab booking system" : 'View your bookings and reserve a lab'}</p>
          </div>
          <Button onClick={() => navigate('/labs')} className="btn-gradient">
            <Calendar className="h-4 w-4 mr-2" /> Book a Lab
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {isAdmin ? (
            <>
              <StatCard title="Total Bookings" value={adminReport?.totalBookings ?? 0} icon={ClipboardList} description="Confirmed bookings" variant="primary" />
              <StatCard title="Total Revenue" value={`₹${(adminReport?.totalRevenue ?? 0).toLocaleString()}`} icon={TrendingUp} variant="success" />
              <StatCard title="Today's Bookings" value={todayBookings.length} icon={Calendar} description={format(new Date(), 'MMM d, yyyy')} variant="warning" />
              <StatCard title="Available Labs Today" value={`${availableCount}/${classrooms.length}`} icon={Building2} description="Labs free right now" />
            </>
          ) : (
            <>
              <StatCard title="My Bookings" value={userStats?.myBookings ?? 0} icon={ClipboardList} variant="primary" />
              <StatCard title="Hours Booked" value={`${userStats?.myHours ?? 0}h`} icon={Clock} variant="success" />
              <StatCard title="Today's Bookings" value={todayBookings.length} icon={Calendar} description="Your bookings today" variant="warning" />
              <StatCard title="Available Labs" value={`${availableCount}/${classrooms.length}`} icon={Building2} description="Free today" />
            </>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Calendar className="h-5 w-5 text-primary" />Today's Bookings — {format(new Date(), 'MMM d')}</CardTitle></CardHeader>
            <CardContent>
              {todayBookings.length > 0 ? (
                <div className="space-y-3">
                  {todayBookings.map((b: any) => (
                    <div key={b.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-sm">{b.classroomName || `Room #${b.classroomId}`}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                          <Clock className="h-3 w-3" />{b.startTime?.substring(0, 5)} – {b.endTime?.substring(0, 5)} ({b.totalHours}h)
                          {isAdmin && b.userName ? ` · ${b.userName}` : ''}
                        </p>
                      </div>
                      <Badge className={b.status === 'BOOKED' ? 'bg-success/10 text-success border-success/30 text-xs' : 'bg-warning/10 text-warning border-warning/30 text-xs'}>
                        {b.status === 'BOOKED' ? 'Confirmed' : 'Pending'}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="h-10 w-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No bookings today</p>
                  <Button variant="link" className="text-sm mt-1" onClick={() => navigate('/labs')}>Book a lab</Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Building2 className="h-5 w-5 text-primary" />Lab Availability Today</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {labAvailability.map(lab => (
                  <div key={lab.id} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {lab.bookedToday ? <XCircle className="h-4 w-4 text-destructive shrink-0" /> : <CheckCircle className="h-4 w-4 text-success shrink-0" />}
                        <div>
                          <p className="text-sm font-medium">{lab.name}</p>
                          <p className="text-xs text-muted-foreground">{lab.capacity} seats · {lab.ac ? 'AC' : 'Non-AC'}</p>
                        </div>
                      </div>
                      <Badge variant={lab.bookedToday ? 'destructive' : 'outline'} className={!lab.bookedToday ? 'text-success border-success/30 text-xs' : 'text-xs'}>
                        {lab.bookedToday ? 'Occupied' : 'Free'}
                      </Badge>
                    </div>
                    {lab.bookedToday && lab.bookings.length > 0 && (
                      <div className="ml-6 flex flex-wrap gap-1">
                        {lab.bookings.map((b: any) => (
                          <span key={b.id} className="text-xs px-2 py-0.5 bg-destructive/10 text-destructive rounded-full border border-destructive/20">
                            <Clock className="h-2.5 w-2.5 inline mr-0.5" />
                            {b.startTime?.substring(0, 5)}–{b.endTime?.substring(0, 5)}
                            {isAdmin && b.userName ? ` (${b.userName.split(' ')[0]})` : ''}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {classrooms.length > 0 && (
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Availability today</span>
                    <span className="font-medium">{availableCount}/{classrooms.length} free</span>
                  </div>
                  <Progress value={(availableCount / classrooms.length) * 100} className="h-2" />
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">{isAdmin ? 'Recent Bookings' : 'My Active Bookings'}</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => navigate(isAdmin ? '/all-bookings' : '/my-bookings')}>View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentBookings.length > 0 ? recentBookings.map((booking: any) => (
                  <div key={booking.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10"><Building2 className="h-4 w-4 text-primary" /></div>
                      <div>
                        <p className="font-medium text-sm">{booking.classroomName || `Room #${booking.classroomId}`}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>{format(new Date(booking.date), 'MMM d, yyyy')}</span>
                          <Clock className="h-3 w-3 ml-1" />
                          <span>{booking.startTime?.substring(0, 5)} - {booking.endTime?.substring(0, 5)} ({booking.totalHours}h)</span>
                        </div>
                        {isAdmin && booking.userName && <p className="text-xs text-muted-foreground">By: {booking.userName}</p>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={booking.status === 'BOOKED' ? 'text-xs bg-success/10 text-success border-success/30' : booking.status === 'PENDING' ? 'text-xs bg-warning/10 text-warning border-warning/30' : 'text-xs'} variant={booking.status === 'CANCELLED' ? 'destructive' : 'outline'}>
                        {booking.status === 'BOOKED' ? 'Confirmed' : booking.status === 'PENDING' ? 'Pending' : 'Cancelled'}
                      </Badge>
                      {isAdmin && booking.status === 'BOOKED' && (
                        <Button variant="ghost" size="sm" className="h-7 text-xs text-destructive" onClick={() => handleCancel(booking.id)}>Cancel</Button>
                      )}
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-10 w-10 mx-auto mb-3 opacity-40" />
                    <p>No bookings yet</p>
                    <Button variant="link" onClick={() => navigate('/labs')} className="mt-1">Book a lab now</Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-lg">Quick Actions</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start h-11" onClick={() => navigate('/labs')}><Calendar className="h-4 w-4 mr-3" /> Book a New Lab</Button>
              <Button variant="outline" className="w-full justify-start h-11" onClick={() => navigate('/labs')}><Building2 className="h-4 w-4 mr-3" /> View All Labs</Button>
              <Button variant="outline" className="w-full justify-start h-11" onClick={() => navigate(isAdmin ? '/all-bookings' : '/my-bookings')}><ClipboardList className="h-4 w-4 mr-3" />{isAdmin ? 'All Bookings' : 'My Bookings'}</Button>
              {isAdmin && <>
                <Button variant="outline" className="w-full justify-start h-11" onClick={() => navigate('/analytics')}><TrendingUp className="h-4 w-4 mr-3" /> View Analytics</Button>
                <Button variant="outline" className="w-full justify-start h-11" onClick={() => navigate('/charges')}><Building2 className="h-4 w-4 mr-3" /> Lab Management</Button>
              </>}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;