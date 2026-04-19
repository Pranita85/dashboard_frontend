// import React, { useEffect, useState } from 'react';
// import { TrendingUp, Building2, IndianRupee, Calendar } from 'lucide-react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Progress } from '@/components/ui/progress';
// import { StatCard } from '@/components/StatCard';
// import { Layout } from '@/components/Layout';
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
//   ResponsiveContainer, AreaChart, Area,
// } from 'recharts';
// import { useToast } from '@/hooks/use-toast';

// const Analytics: React.FC = () => {
//   const [report, setReport] = useState<any>(null);
//   const [analytics, setAnalytics] = useState<any[]>([]);
//   const [utilization, setUtilization] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const { toast } = useToast();

//   useEffect(() => {
//     const fetchAll = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const headers = { Authorization: `Bearer ${token}` };
//         const [r1, r2, r3] = await Promise.all([
//           fetch('http://localhost:8081/api/dashboard/report', { headers }),
//           fetch('http://localhost:8081/api/dashboard/analytics', { headers }),
//           fetch('http://localhost:8081/api/dashboard/utilization', { headers }),
//         ]);
//         setReport(await r1.json());
//         setAnalytics(await r2.json());
//         setUtilization(await r3.json());
//       } catch {
//         toast({ title: 'Error', description: 'Could not load analytics.', variant: 'destructive' });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAll();
//   }, []);

//   if (loading) return (
//     <Layout><div className="text-center py-12 text-muted-foreground">Loading analytics...</div></Layout>
//   );

//   return (
//     <Layout>
//       <div className="space-y-6 animate-fade-in">
//         <div>
//           <h1 className="text-2xl font-bold text-foreground">Analytics Dashboard</h1>
//           <p className="text-muted-foreground mt-1">Comprehensive insights into lab usage and revenue</p>
//         </div>

//         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//           <StatCard title="Total Bookings" value={report?.totalBookings ?? 0} icon={Calendar}
//             trend={{ value: 12, isPositive: true }} variant="primary" />
//           <StatCard title="Total Revenue" value={`\u20b9${(report?.totalRevenue ?? 0).toLocaleString()}`}
//             icon={IndianRupee} trend={{ value: 18, isPositive: true }} variant="success" />
//           <StatCard title="Occupancy Rate" value={`${report?.occupancyRate ?? 0}%`}
//             icon={Building2} trend={{ value: 5, isPositive: true }} variant="warning" />
//           <StatCard title="Most Booked" value={report?.mostBookedLab ?? '\u2014'} icon={TrendingUp} />
//         </div>

//         <div className="grid gap-6 lg:grid-cols-2">
//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Weekly Booking Trends</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="h-[300px]">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <AreaChart data={analytics}>
//                     <defs>
//                       <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
//                         <stop offset="5%" stopColor="hsl(213, 100%, 18%)" stopOpacity={0.3} />
//                         <stop offset="95%" stopColor="hsl(213, 100%, 18%)" stopOpacity={0} />
//                       </linearGradient>
//                     </defs>
//                     <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                     <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                     <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                     <Tooltip contentStyle={{
//                       backgroundColor: 'hsl(var(--card))',
//                       border: '1px solid hsl(var(--border))',
//                       borderRadius: '8px',
//                     }} />
//                     <Area type="monotone" dataKey="bookingCount" stroke="hsl(213, 100%, 18%)"
//                       strokeWidth={2} fill="url(#colorBookings)" />
//                   </AreaChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle className="text-lg">Revenue Overview (\u20b9)</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="h-[300px]">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={analytics}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                     <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                     <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
//                     <Tooltip contentStyle={{
//                       backgroundColor: 'hsl(var(--card))',
//                       border: '1px solid hsl(var(--border))',
//                       borderRadius: '8px',
//                     }}
//                       formatter={(v: number) => [`\u20b9${v.toLocaleString()}`, 'Revenue']} />
//                     <Bar dataKey="revenue" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {utilization && (
//           <Card className="bg-gradient-to-r from-primary/5 via-primary/10 to-accent/5 border-primary/20">
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm text-muted-foreground font-medium">Lab Utilization</p>
//                   <h3 className="text-2xl font-bold text-primary mt-1">{utilization.utilization}</h3>
//                   <p className="text-sm text-muted-foreground mt-2">
//                     {utilization.bookedHours} booked hours out of {utilization.totalAvailableHours} available
//                   </p>
//                 </div>
//                 <div className="p-4 rounded-full bg-primary/10">
//                   <Building2 className="h-8 w-8 text-primary" />
//                 </div>
//               </div>
//               <Progress
//                 value={parseFloat(utilization.utilization)}
//                 className="mt-4 h-2"
//               />
//             </CardContent>
//           </Card>
//         )}
//       </div>
//     </Layout>
//   );
// };

// export default Analytics;


import React, { useEffect, useState } from 'react';
import { Building2, IndianRupee, Calendar, TrendingUp, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/Layout';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useToast } from '@/hooks/use-toast';

const COLORS = ['#002B5B', '#0052CC', '#4A90D9', '#7EB3F1', '#1D9E75', '#BA7517', '#E24B4A', '#9B59B6', '#B5D4F7'];

const Analytics: React.FC = () => {
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchAll = async () => {
    setError(null); setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };
      const [r1, r2, r3] = await Promise.all([
        fetch('http://localhost:8081/api/classrooms', { headers }),
        fetch('http://localhost:8081/api/bookings/all', { headers }),
        fetch('http://localhost:8081/api/dashboard/analytics', { headers }),
      ]);
      if (!r1.ok || !r2.ok || !r3.ok) throw new Error('Failed to load data');
      const [c, b, a] = await Promise.all([r1.json(), r2.json(), r3.json()]);
      setClassrooms(Array.isArray(c) ? c : []);
      setBookings(Array.isArray(b) ? b : []);
      setAnalytics(Array.isArray(a) ? a : []);
    } catch (e: any) {
      setError(e.message);
      toast({ title: 'Error', description: 'Could not load analytics.', variant: 'destructive' });
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchAll(); }, []);

  const classroomStats = classrooms.map(c => {
    const cb = bookings.filter(b => b.classroomId === c.id && b.status === 'BOOKED');
    return { name: c.name, id: c.id, bookings: cb.length, revenue: cb.reduce((s: number, b: any) => s + (b.totalCost || 0), 0), hours: cb.reduce((s: number, b: any) => s + (b.totalHours || 0), 0) };
  }).sort((a, b) => b.bookings - a.bookings);

  const totalBookings = bookings.filter(b => b.status === 'BOOKED').length;
  const totalRevenue = bookings.filter(b => b.status === 'BOOKED').reduce((s, b) => s + (b.totalCost || 0), 0);
  const totalCancelled = bookings.filter(b => b.status === 'CANCELLED').length;
  const totalPending = bookings.filter(b => b.status === 'PENDING').length;
  const pieData = classroomStats.filter(c => c.bookings > 0).map(c => ({ name: c.name, value: c.bookings }));

  // Filter to last 7 days only
  const sevenDaysAgo = new Date(); sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const chartData = analytics
    .filter(a => new Date(a.date) >= sevenDaysAgo)
    .map(a => ({ label: a.date?.substring(5), 'Bookings': a.bookingsCount, 'Revenue (₹)': a.revenue }));

  const tooltipStyle = { backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '13px' };

  if (loading) return <Layout><div className="text-center py-12 text-muted-foreground">Loading analytics...</div></Layout>;
  if (error) return <Layout><div className="text-center py-12"><AlertCircle className="h-12 w-12 mx-auto text-destructive/50 mb-4" /><p className="text-destructive font-medium">{error}</p><Button className="mt-4" onClick={fetchAll}>Retry</Button></div></Layout>;

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div><h1 className="text-2xl font-bold text-foreground">Analytics</h1><p className="text-muted-foreground mt-1">Daily trends and overall classroom performance</p></div>
          <Button variant="outline" size="sm" onClick={fetchAll}>Refresh</Button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {[
            { label: 'Confirmed Bookings', value: totalBookings, icon: Calendar, bg: 'bg-primary/10', col: 'text-primary' },
            { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: IndianRupee, bg: 'bg-success/10', col: 'text-success' },
            { label: 'Pending Approval', value: totalPending, icon: TrendingUp, bg: 'bg-warning/10', col: 'text-warning' },
            { label: 'Cancellations', value: totalCancelled, icon: Building2, bg: 'bg-destructive/10', col: 'text-destructive' },
          ].map((s, i) => (
            <Card key={i}><CardContent className="p-4 flex items-center gap-4">
              <div className={`p-3 rounded-lg ${s.bg}`}><s.icon className={`h-6 w-6 ${s.col}`} /></div>
              <div><p className="text-2xl font-bold">{s.value}</p><p className="text-sm text-muted-foreground">{s.label}</p></div>
            </CardContent></Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-lg">Daily Booking Trend — Last 7 Days</CardTitle><p className="text-sm text-muted-foreground">Number of labs booked per day</p></CardHeader>
            <CardContent>
              {chartData.length > 0 ? (
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 30 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" fontSize={11} label={{ value: 'Date', position: 'insideBottom', offset: -15, fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} allowDecimals={false} label={{ value: 'No. of Bookings', angle: -90, position: 'insideLeft', fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [v, 'Bookings']} />
                      <Bar dataKey="Bookings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[260px] text-muted-foreground">
                  <TrendingUp className="h-10 w-10 mb-3 opacity-30" />
                  <p className="text-sm font-medium">No bookings in last 7 days</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-lg">Daily Revenue — Last 7 Days</CardTitle><p className="text-sm text-muted-foreground">Revenue generated each day (₹)</p></CardHeader>
            <CardContent>
              {chartData.length > 0 ? (
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 10, left: 15, bottom: 30 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" fontSize={11} label={{ value: 'Date', position: 'insideBottom', offset: -15, fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} label={{ value: 'Revenue (₹)', angle: -90, position: 'insideLeft', offset: 10, fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(v) => v >= 1000 ? `${v / 1000}K` : v} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`₹${v.toLocaleString()}`, 'Revenue']} />
                      <Bar dataKey="Revenue (₹)" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[260px] text-muted-foreground">
                  <IndianRupee className="h-10 w-10 mb-3 opacity-30" />
                  <p className="text-sm font-medium">No revenue in last 7 days</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-lg">Overall Usage Distribution</CardTitle><p className="text-sm text-muted-foreground">All-time share of bookings per classroom</p></CardHeader>
            <CardContent>
              {pieData.length > 0 ? (
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value" label={({ percent }) => percent > 0.05 ? `${Math.round(percent * 100)}%` : ''} labelLine={false}>
                        {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={(v: number, name: string) => [`${v} bookings`, name]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : <div className="flex items-center justify-center h-[280px] text-muted-foreground">No booking data yet</div>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-lg">Overall Classroom Performance</CardTitle><p className="text-sm text-muted-foreground">All-time bookings, hours and revenue per lab</p></CardHeader>
            <CardContent>
              {classroomStats.length === 0 ? <div className="text-center py-8 text-muted-foreground">No data yet</div> : (
                <div className="space-y-4">
                  {classroomStats.map((c, i) => {
                    const pct = totalBookings > 0 ? Math.round((c.bookings / totalBookings) * 100) : 0;
                    return (
                      <div key={c.id} className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                            <span className="font-medium text-sm truncate">{c.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs shrink-0 ml-2">
                            <span className="text-muted-foreground">{c.bookings} bk</span>
                            <span className="text-muted-foreground">{c.hours}h</span>
                            <span className="font-semibold text-success">₹{c.revenue.toLocaleString()}</span>
                            <span className="font-bold w-8 text-right">{pct}%</span>
                          </div>
                        </div>
                        <Progress value={pct} className="h-1.5" />
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Analytics;