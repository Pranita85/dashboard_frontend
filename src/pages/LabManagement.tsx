// // import React, { useState, useEffect } from 'react';
// // import { Plus, Edit, Trash2, IndianRupee, Users, Snowflake, Sun, Building2 } from 'lucide-react';
// // import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// // import { Button } from '@/components/ui/button';
// // import { Input } from '@/components/ui/input';
// // import { Label } from '@/components/ui/label';
// // import { Badge } from '@/components/ui/badge';
// // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
// // import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// // import { Layout } from '@/components/Layout';
// // import { useToast } from '@/hooks/use-toast';

// // interface Classroom { id: number; name: string; capacity: number; ac: boolean; pricePerHour: number; peakPricePerHour: number; status: string; department?: string; }
// // const emptyForm = { name: '', capacity: '', ac: 'false', pricePerHour: '', peakPricePerHour: '', department: 'General' };

// // const LabManagement: React.FC = () => {
// //   const [classrooms, setClassrooms] = useState<Classroom[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [dialogOpen, setDialogOpen] = useState(false);
// //   const [editingLab, setEditingLab] = useState<Classroom | null>(null);
// //   const [deleteId, setDeleteId] = useState<number | null>(null);
// //   const [form, setForm] = useState(emptyForm);
// //   const [saving, setSaving] = useState(false);
// //   const { toast } = useToast();

// //   const token = localStorage.getItem('token');
// //   const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

// //   const fetchClassrooms = async () => {
// //     try {
// //       const res = await fetch('http://localhost:8081/api/classrooms', { headers });
// //       const data = await res.json();
// //       setClassrooms(Array.isArray(data) ? data : []);
// //     } catch { toast({ title: 'Error', description: 'Could not load labs.', variant: 'destructive' }); }
// //     finally { setLoading(false); }
// //   };

// //   useEffect(() => { fetchClassrooms(); }, []);

// //   const openAdd = () => { setEditingLab(null); setForm(emptyForm); setDialogOpen(true); };
// //   const openEdit = (lab: Classroom) => {
// //     setEditingLab(lab);
// //     setForm({ name: lab.name, capacity: String(lab.capacity), ac: String(lab.ac), pricePerHour: String(lab.pricePerHour), peakPricePerHour: String(lab.peakPricePerHour), department: lab.department || 'General' });
// //     setDialogOpen(true);
// //   };

// //   const handleSave = async () => {
// //     if (!form.name || !form.capacity || !form.pricePerHour) { toast({ title: 'Error', description: 'Name, capacity and price required.', variant: 'destructive' }); return; }
// //     setSaving(true);
// //     const payload = { name: form.name, capacity: parseInt(form.capacity), ac: form.ac === 'true', pricePerHour: parseFloat(form.pricePerHour), peakPricePerHour: parseFloat(form.peakPricePerHour || '0'), department: form.department };
// //     try {
// //       const url = editingLab ? `http://localhost:8081/api/classrooms/${editingLab.id}` : 'http://localhost:8081/api/classrooms';
// //       const res = await fetch(url, { method: editingLab ? 'PUT' : 'POST', headers, body: JSON.stringify(payload) });
// //       if (!res.ok) throw new Error(await res.text());
// //       toast({ title: editingLab ? 'Lab Updated' : 'Lab Added', description: `${form.name} saved successfully.` });
// //       setDialogOpen(false);
// //       fetchClassrooms();
// //     } catch (e: any) { toast({ title: 'Error', description: e.message || 'Could not save.', variant: 'destructive' }); }
// //     finally { setSaving(false); }
// //   };

// //   const handleDelete = async () => {
// //     if (!deleteId) return;
// //     try {
// //       const res = await fetch(`http://localhost:8081/api/classrooms/${deleteId}`, { method: 'DELETE', headers });
// //       if (!res.ok) throw new Error(await res.text());
// //       toast({ title: 'Lab Deleted' });
// //       setClassrooms(prev => prev.filter(c => c.id !== deleteId));
// //     } catch (e: any) { toast({ title: 'Cannot Delete', description: e.message || 'Could not delete lab.', variant: 'destructive' }); }
// //     finally { setDeleteId(null); }
// //   };

// //   const avgRate = classrooms.length ? Math.round(classrooms.reduce((s, c) => s + c.pricePerHour, 0) / classrooms.length) : 0;

// //   return (
// //     <Layout>
// //       <div className="space-y-6 animate-fade-in">
// //         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
// //           <div><h1 className="text-2xl font-bold">Lab Management</h1><p className="text-muted-foreground mt-1">Add, edit, delete labs and manage pricing</p></div>
// //           <Button onClick={openAdd} className="btn-gradient"><Plus className="h-4 w-4 mr-2" /> Add New Lab</Button>
// //         </div>

// //         <div className="grid gap-4 md:grid-cols-3">
// //           <Card><CardContent className="p-5 flex items-center gap-4"><div className="p-3 rounded-lg bg-primary/10"><Building2 className="h-6 w-6 text-primary" /></div><div><p className="text-2xl font-bold">{classrooms.length}</p><p className="text-sm text-muted-foreground">Total Labs</p></div></CardContent></Card>
// //           <Card><CardContent className="p-5 flex items-center gap-4"><div className="p-3 rounded-lg bg-blue-500/10"><Snowflake className="h-6 w-6 text-blue-500" /></div><div><p className="text-2xl font-bold">{classrooms.filter(c=>c.ac).length}/{classrooms.length}</p><p className="text-sm text-muted-foreground">AC Labs</p></div></CardContent></Card>
// //           <Card><CardContent className="p-5 flex items-center gap-4"><div className="p-3 rounded-lg bg-success/10"><IndianRupee className="h-6 w-6 text-success" /></div><div><p className="text-2xl font-bold">₹{avgRate}</p><p className="text-sm text-muted-foreground">Avg. Hourly Rate</p></div></CardContent></Card>
// //         </div>

// //         <Card>
// //           <CardHeader><CardTitle>All Labs & Classrooms</CardTitle><CardDescription>Manage all lab details, capacity and pricing</CardDescription></CardHeader>
// //           <CardContent className="p-0">
// //             {loading ? <div className="text-center py-12 text-muted-foreground">Loading...</div> : (
// //               <Table>
// //                 <TableHeader><TableRow><TableHead>Lab Name</TableHead><TableHead>Department</TableHead><TableHead>Capacity</TableHead><TableHead>Type</TableHead><TableHead>Rate</TableHead><TableHead>Peak Rate</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
// //                 <TableBody>
// //                   {classrooms.map(lab => (
// //                     <TableRow key={lab.id}>
// //                       <TableCell><div className="flex items-center gap-2"><Building2 className="h-4 w-4 text-muted-foreground" /><span className="font-medium">{lab.name}</span></div></TableCell>
// //                       <TableCell><Badge variant="outline">{lab.department || 'General'}</Badge></TableCell>
// //                       <TableCell><div className="flex items-center gap-1"><Users className="h-3 w-3 text-muted-foreground" /><span>{lab.capacity} seats</span></div></TableCell>
// //                       <TableCell><Badge variant={lab.ac ? 'default' : 'secondary'}>{lab.ac ? <><Snowflake className="h-3 w-3 mr-1" />AC</> : <><Sun className="h-3 w-3 mr-1" />Non-AC</>}</Badge></TableCell>
// //                       <TableCell className="font-semibold text-primary">₹{lab.pricePerHour}/hr</TableCell>
// //                       <TableCell className="text-muted-foreground">{lab.peakPricePerHour > 0 ? `₹${lab.peakPricePerHour}/hr` : '—'}</TableCell>
// //                       <TableCell className="text-right">
// //                         <div className="flex items-center justify-end gap-2">
// //                           <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(lab)}><Edit className="h-4 w-4" /></Button>
// //                           <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(lab.id)}><Trash2 className="h-4 w-4" /></Button>
// //                         </div>
// //                       </TableCell>
// //                     </TableRow>
// //                   ))}
// //                 </TableBody>
// //               </Table>
// //             )}
// //           </CardContent>
// //         </Card>

// //         <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
// //           <DialogContent>
// //             <DialogHeader><DialogTitle>{editingLab ? 'Edit Lab' : 'Add New Lab'}</DialogTitle><DialogDescription>{editingLab ? 'Update lab details.' : 'Fill in details for new lab.'}</DialogDescription></DialogHeader>
// //             <div className="space-y-4">
// //               <div className="space-y-2"><Label>Lab Name *</Label><Input placeholder="e.g. Training Room A" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
// //               <div className="grid grid-cols-2 gap-4">
// //                 <div className="space-y-2"><Label>Capacity *</Label><Input type="number" placeholder="30" value={form.capacity} onChange={e => setForm(p => ({ ...p, capacity: e.target.value }))} /></div>
// //                 <div className="space-y-2"><Label>Type</Label>
// //                   <Select value={form.ac} onValueChange={v => setForm(p => ({ ...p, ac: v }))}><SelectTrigger className="bg-background"><SelectValue /></SelectTrigger><SelectContent className="bg-popover"><SelectItem value="true">AC</SelectItem><SelectItem value="false">Non-AC</SelectItem></SelectContent></Select>
// //                 </div>
// //               </div>
// //               <div className="grid grid-cols-2 gap-4">
// //                 <div className="space-y-2"><Label>Standard Rate (₹/hr) *</Label><Input type="number" placeholder="500" value={form.pricePerHour} onChange={e => setForm(p => ({ ...p, pricePerHour: e.target.value }))} /></div>
// //                 <div className="space-y-2"><Label>Peak Rate (₹/hr)</Label><Input type="number" placeholder="750" value={form.peakPricePerHour} onChange={e => setForm(p => ({ ...p, peakPricePerHour: e.target.value }))} /></div>
// //               </div>
// //               <div className="space-y-2"><Label>Department</Label>
// //                 <Select value={form.department} onValueChange={v => setForm(p => ({ ...p, department: v }))}><SelectTrigger className="bg-background"><SelectValue /></SelectTrigger><SelectContent className="bg-popover"><SelectItem value="SDC">SDC</SelectItem><SelectItem value="HR Building">HR Building</SelectItem><SelectItem value="General">General</SelectItem></SelectContent></Select>
// //               </div>
// //             </div>
// //             <DialogFooter>
// //               <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
// //               <Button onClick={handleSave} disabled={saving} className="btn-gradient">{saving ? 'Saving...' : editingLab ? 'Save Changes' : 'Add Lab'}</Button>
// //             </DialogFooter>
// //           </DialogContent>
// //         </Dialog>

// //         <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
// //           <AlertDialogContent>
// //             <AlertDialogHeader><AlertDialogTitle>Delete Lab</AlertDialogTitle><AlertDialogDescription>Are you sure? This will also delete all bookings for this lab. This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
// //             <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">Delete Lab</AlertDialogAction></AlertDialogFooter>
// //           </AlertDialogContent>
// //         </AlertDialog>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default LabManagement;

// import React, { useState, useEffect } from 'react';
// import { Plus, Edit, Trash2, IndianRupee, Users, Snowflake, Sun, Building2 } from 'lucide-react';
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Badge } from '@/components/ui/badge';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
// import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Layout } from '@/components/Layout';
// import { useToast } from '@/hooks/use-toast';

// interface Classroom { id: number; name: string; capacity: number; ac: boolean; pricePerHour: number; peakPricePerHour: number; status: string; department?: string; }
// const emptyForm = { name: '', capacity: '', ac: 'false', pricePerHour: '', peakPricePerHour: '', department: 'General' };

// const LabManagement: React.FC = () => {
//   const [classrooms, setClassrooms] = useState<Classroom[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [editingLab, setEditingLab] = useState<Classroom | null>(null);
//   const [deleteId, setDeleteId] = useState<number | null>(null);
//   const [form, setForm] = useState(emptyForm);
//   const [saving, setSaving] = useState(false);
//   const { toast } = useToast();
//   const token = localStorage.getItem('token');
//   const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

//   const fetchClassrooms = async () => {
//     try { const res = await fetch('http://localhost:8081/api/classrooms', { headers }); const data = await res.json(); setClassrooms(Array.isArray(data) ? data : []); }
//     catch { toast({ title: 'Error', description: 'Could not load labs.', variant: 'destructive' }); }
//     finally { setLoading(false); }
//   };

//   useEffect(() => { fetchClassrooms(); }, []);

//   const openAdd = () => { setEditingLab(null); setForm(emptyForm); setDialogOpen(true); };
//   const openEdit = (lab: Classroom) => { setEditingLab(lab); setForm({ name: lab.name, capacity: String(lab.capacity), ac: String(lab.ac), pricePerHour: String(lab.pricePerHour), peakPricePerHour: String(lab.peakPricePerHour), department: lab.department || 'General' }); setDialogOpen(true); };

//   const handleSave = async () => {
//     if (!form.name || !form.capacity || !form.pricePerHour) { toast({ title: 'Error', description: 'Name, capacity and price required.', variant: 'destructive' }); return; }
//     setSaving(true);
//     const payload = { name: form.name, capacity: parseInt(form.capacity), ac: form.ac === 'true', pricePerHour: parseFloat(form.pricePerHour), peakPricePerHour: parseFloat(form.peakPricePerHour || '0'), department: form.department };
//     try {
//       const url = editingLab ? `http://localhost:8081/api/classrooms/${editingLab.id}` : 'http://localhost:8081/api/classrooms';
//       const res = await fetch(url, { method: editingLab ? 'PUT' : 'POST', headers, body: JSON.stringify(payload) });
//       if (!res.ok) throw new Error(await res.text());
//       toast({ title: editingLab ? 'Lab Updated' : 'Lab Added' });
//       setDialogOpen(false); fetchClassrooms();
//     } catch (e: any) { toast({ title: 'Error', description: e.message || 'Could not save.', variant: 'destructive' }); }
//     finally { setSaving(false); }
//   };

//   const handleDelete = async () => {
//     if (!deleteId) return;
//     try {
//       const res = await fetch(`http://localhost:8081/api/classrooms/${deleteId}`, { method: 'DELETE', headers });
//       if (!res.ok) throw new Error(await res.text());
//       toast({ title: 'Lab Deleted' }); setClassrooms(prev => prev.filter(c => c.id !== deleteId));
//     } catch (e: any) { toast({ title: 'Cannot Delete', description: e.message || 'Could not delete lab.', variant: 'destructive' }); }
//     finally { setDeleteId(null); }
//   };

//   const avgRate = classrooms.length ? Math.round(classrooms.reduce((s, c) => s + c.pricePerHour, 0) / classrooms.length) : 0;

//   return (
//     <Layout>
//       <div className="space-y-6 animate-fade-in">
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//           <div><h1 className="text-2xl font-bold">Lab Management</h1><p className="text-muted-foreground mt-1">Add, edit, delete labs and manage pricing</p></div>
//           <Button onClick={openAdd} className="btn-gradient"><Plus className="h-4 w-4 mr-2" />Add New Lab</Button>
//         </div>

//         <div className="grid gap-4 md:grid-cols-3">
//           <Card><CardContent className="p-5 flex items-center gap-4"><div className="p-3 rounded-lg bg-primary/10"><Building2 className="h-6 w-6 text-primary" /></div><div><p className="text-2xl font-bold">{classrooms.length}</p><p className="text-sm text-muted-foreground">Total Labs</p></div></CardContent></Card>
//           <Card><CardContent className="p-5 flex items-center gap-4"><div className="p-3 rounded-lg bg-blue-500/10"><Snowflake className="h-6 w-6 text-blue-500" /></div><div><p className="text-2xl font-bold">{classrooms.filter(c=>c.ac).length}/{classrooms.length}</p><p className="text-sm text-muted-foreground">AC Labs</p></div></CardContent></Card>
//           <Card><CardContent className="p-5 flex items-center gap-4"><div className="p-3 rounded-lg bg-success/10"><IndianRupee className="h-6 w-6 text-success" /></div><div><p className="text-2xl font-bold">₹{avgRate}</p><p className="text-sm text-muted-foreground">Avg. Hourly Rate</p></div></CardContent></Card>
//         </div>

//         <Card>
//           <CardHeader><CardTitle>All Labs & Classrooms</CardTitle><CardDescription>Manage lab details, capacity and pricing</CardDescription></CardHeader>
//           <CardContent className="p-0">
//             {loading ? <div className="text-center py-12 text-muted-foreground">Loading...</div> : (
//               <Table>
//                 <TableHeader><TableRow><TableHead>Lab Name</TableHead><TableHead>Department</TableHead><TableHead>Capacity</TableHead><TableHead>Type</TableHead><TableHead>Rate</TableHead><TableHead>Peak Rate</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
//                 <TableBody>
//                   {classrooms.map(lab => (
//                     <TableRow key={lab.id}>
//                       <TableCell><div className="flex items-center gap-2"><Building2 className="h-4 w-4 text-muted-foreground" /><span className="font-medium">{lab.name}</span></div></TableCell>
//                       <TableCell><Badge variant="outline">{lab.department || 'General'}</Badge></TableCell>
//                       <TableCell><div className="flex items-center gap-1"><Users className="h-3 w-3 text-muted-foreground" />{lab.capacity} seats</div></TableCell>
//                       <TableCell><Badge variant={lab.ac ? 'default' : 'secondary'}>{lab.ac ? <><Snowflake className="h-3 w-3 mr-1" />AC</> : <><Sun className="h-3 w-3 mr-1" />Non-AC</>}</Badge></TableCell>
//                       <TableCell className="font-semibold text-primary">₹{lab.pricePerHour}/hr</TableCell>
//                       <TableCell className="text-muted-foreground">{lab.peakPricePerHour > 0 ? `₹${lab.peakPricePerHour}/hr` : '—'}</TableCell>
//                       <TableCell className="text-right">
//                         <div className="flex items-center justify-end gap-2">
//                           <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(lab)}><Edit className="h-4 w-4" /></Button>
//                           <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(lab.id)}><Trash2 className="h-4 w-4" /></Button>
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             )}
//           </CardContent>
//         </Card>

//         <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
//           <DialogContent>
//             <DialogHeader><DialogTitle>{editingLab ? 'Edit Lab' : 'Add New Lab'}</DialogTitle><DialogDescription>{editingLab ? 'Update lab details.' : 'Fill in details for new lab.'}</DialogDescription></DialogHeader>
//             <div className="space-y-4">
//               <div className="space-y-2"><Label>Lab Name *</Label><Input placeholder="e.g. Training Room A" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2"><Label>Capacity *</Label><Input type="number" placeholder="30" value={form.capacity} onChange={e => setForm(p => ({ ...p, capacity: e.target.value }))} /></div>
//                 <div className="space-y-2"><Label>Type</Label><Select value={form.ac} onValueChange={v => setForm(p => ({ ...p, ac: v }))}><SelectTrigger className="bg-background"><SelectValue /></SelectTrigger><SelectContent className="bg-popover"><SelectItem value="true">AC</SelectItem><SelectItem value="false">Non-AC</SelectItem></SelectContent></Select></div>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2"><Label>Standard Rate (₹/hr) *</Label><Input type="number" placeholder="500" value={form.pricePerHour} onChange={e => setForm(p => ({ ...p, pricePerHour: e.target.value }))} /></div>
//                 <div className="space-y-2"><Label>Peak Rate (₹/hr)</Label><Input type="number" placeholder="750" value={form.peakPricePerHour} onChange={e => setForm(p => ({ ...p, peakPricePerHour: e.target.value }))} /></div>
//               </div>
//               <div className="space-y-2"><Label>Department</Label><Select value={form.department} onValueChange={v => setForm(p => ({ ...p, department: v }))}><SelectTrigger className="bg-background"><SelectValue /></SelectTrigger><SelectContent className="bg-popover"><SelectItem value="SDC">SDC</SelectItem><SelectItem value="HR Building">HR Building</SelectItem><SelectItem value="General">General</SelectItem></SelectContent></Select></div>
//             </div>
//             <DialogFooter><Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button><Button onClick={handleSave} disabled={saving} className="btn-gradient">{saving ? 'Saving...' : editingLab ? 'Save Changes' : 'Add Lab'}</Button></DialogFooter>
//           </DialogContent>
//         </Dialog>

//         <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
//           <AlertDialogContent>
//             <AlertDialogHeader><AlertDialogTitle>Delete Lab</AlertDialogTitle><AlertDialogDescription>This will also delete all bookings for this lab. Cannot be undone.</AlertDialogDescription></AlertDialogHeader>
//             <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">Delete Lab</AlertDialogAction></AlertDialogFooter>
//           </AlertDialogContent>
//         </AlertDialog>
//       </div>
//     </Layout>
//   );
// };

// export default LabManagement;

import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, IndianRupee, Users, Snowflake, Sun, Building2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Layout } from '@/components/Layout';
import { useToast } from '@/hooks/use-toast';

interface Classroom {
  id: number; name: string; capacity: number; ac: boolean;
  pricePerHour: number; peakPricePerHour: number; status: string; department: string;
}

const emptyForm = { name: '', capacity: '', ac: 'false', pricePerHour: '', peakPricePerHour: '', department: 'SDC' };

const LabManagement: React.FC = () => {
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLab, setEditingLab] = useState<Classroom | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  const fetchClassrooms = async () => {
    try {
      const res = await fetch('http://localhost:8081/api/classrooms', { headers });
      const data = await res.json();
      setClassrooms(Array.isArray(data) ? data : []);
    } catch {
      toast({ title: 'Error', description: 'Could not load labs.', variant: 'destructive' });
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchClassrooms(); }, []);

  const openAdd = () => { setEditingLab(null); setForm(emptyForm); setDialogOpen(true); };
  const openEdit = (lab: Classroom) => {
    setEditingLab(lab);
    setForm({
      name: lab.name,
      capacity: String(lab.capacity),
      ac: String(lab.ac),
      pricePerHour: String(lab.pricePerHour),
      peakPricePerHour: String(lab.peakPricePerHour),
      department: lab.department || 'SDC',
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.capacity || !form.pricePerHour) {
      toast({ title: 'Error', description: 'Name, capacity and price required.', variant: 'destructive' }); return;
    }
    setSaving(true);
    // ✅ department is explicitly included in payload
    const payload = {
      name: form.name,
      capacity: parseInt(form.capacity),
      ac: form.ac === 'true',
      pricePerHour: parseFloat(form.pricePerHour),
      peakPricePerHour: parseFloat(form.peakPricePerHour || '0'),
      department: form.department,   // ← this is the key fix
    };
    try {
      const url = editingLab
        ? `http://localhost:8081/api/classrooms/${editingLab.id}`
        : 'http://localhost:8081/api/classrooms';
      const res = await fetch(url, { method: editingLab ? 'PUT' : 'POST', headers, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(await res.text());
      toast({ title: editingLab ? 'Lab Updated' : 'Lab Added', description: `${form.name} saved successfully.` });
      setDialogOpen(false);
      fetchClassrooms();
    } catch (e: any) {
      toast({ title: 'Error', description: e.message || 'Could not save.', variant: 'destructive' });
    } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`http://localhost:8081/api/classrooms/${deleteId}`, { method: 'DELETE', headers });
      if (!res.ok) throw new Error(await res.text());
      toast({ title: 'Lab Deleted' });
      setClassrooms(prev => prev.filter(c => c.id !== deleteId));
    } catch (e: any) {
      toast({ title: 'Cannot Delete', description: e.message, variant: 'destructive' });
    } finally { setDeleteId(null); }
  };

  const deptBadgeColor = (dept: string) => {
    if (dept === 'SDC') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (dept === 'HR Building') return 'bg-indigo-100 text-indigo-800 border-indigo-200';
    return 'bg-gray-100 text-gray-600 border-gray-200';
  };

  const avgRate = classrooms.length ? Math.round(classrooms.reduce((s, c) => s + c.pricePerHour, 0) / classrooms.length) : 0;
  const sdcCount = classrooms.filter(c => c.department === 'SDC').length;
  const hrCount = classrooms.filter(c => c.department === 'HR Building').length;

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Lab Management</h1>
            <p className="text-muted-foreground mt-1">Add, edit and delete labs across departments</p>
          </div>
          <Button onClick={openAdd} className="btn-gradient"><Plus className="h-4 w-4 mr-2" /> Add New Lab</Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card><CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10"><Building2 className="h-6 w-6 text-primary" /></div>
            <div><p className="text-2xl font-bold">{classrooms.length}</p><p className="text-sm text-muted-foreground">Total Labs</p></div>
          </CardContent></Card>
          <Card><CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-emerald-100"><Building2 className="h-6 w-6 text-emerald-600" /></div>
            <div><p className="text-2xl font-bold">{sdcCount}</p><p className="text-sm text-muted-foreground">SDC Labs</p></div>
          </CardContent></Card>
          <Card><CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-indigo-100"><Building2 className="h-6 w-6 text-indigo-600" /></div>
            <div><p className="text-2xl font-bold">{hrCount}</p><p className="text-sm text-muted-foreground">HR Building Labs</p></div>
          </CardContent></Card>
          <Card><CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-success/10"><IndianRupee className="h-6 w-6 text-success" /></div>
            <div><p className="text-2xl font-bold">₹{avgRate}</p><p className="text-sm text-muted-foreground">Avg. Rate/hr</p></div>
          </CardContent></Card>
        </div>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Labs & Classrooms</CardTitle>
            <CardDescription>Manage lab details, department, capacity and pricing</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? <div className="text-center py-12 text-muted-foreground">Loading...</div> : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lab Name</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Rate</TableHead>
                    <TableHead>Peak Rate</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {classrooms.map(lab => (
                    <TableRow key={lab.id}>
                      <TableCell><div className="flex items-center gap-2"><Building2 className="h-4 w-4 text-muted-foreground" /><span className="font-medium">{lab.name}</span></div></TableCell>
                      <TableCell>
                        <Badge className={`text-xs border ${deptBadgeColor(lab.department)}`}>
                          {lab.department || 'General'}
                        </Badge>
                      </TableCell>
                      <TableCell><div className="flex items-center gap-1"><Users className="h-3 w-3 text-muted-foreground" /><span>{lab.capacity} seats</span></div></TableCell>
                      <TableCell>
                        <Badge variant={lab.ac ? 'default' : 'secondary'}>
                          {lab.ac ? <><Snowflake className="h-3 w-3 mr-1" />AC</> : <><Sun className="h-3 w-3 mr-1" />Non-AC</>}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-semibold text-primary">₹{lab.pricePerHour}/hr</TableCell>
                      <TableCell className="text-muted-foreground">{lab.peakPricePerHour > 0 ? `₹${lab.peakPricePerHour}/hr` : '—'}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(lab)}><Edit className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(lab.id)}><Trash2 className="h-4 w-4" /></Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Add/Edit Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingLab ? 'Edit Lab' : 'Add New Lab'}</DialogTitle>
              <DialogDescription>{editingLab ? 'Update lab details.' : 'Fill in details for new lab.'}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2"><Label>Lab Name *</Label>
                <Input placeholder="e.g. Training Room A" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Capacity *</Label>
                  <Input type="number" placeholder="30" value={form.capacity} onChange={e => setForm(p => ({ ...p, capacity: e.target.value }))} />
                </div>
                <div className="space-y-2"><Label>Type</Label>
                  <Select value={form.ac} onValueChange={v => setForm(p => ({ ...p, ac: v }))}>
                    <SelectTrigger className="bg-background"><SelectValue /></SelectTrigger>
                    <SelectContent className="bg-popover">
                      <SelectItem value="true">AC</SelectItem>
                      <SelectItem value="false">Non-AC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Standard Rate (₹/hr) *</Label>
                  <Input type="number" placeholder="500" value={form.pricePerHour} onChange={e => setForm(p => ({ ...p, pricePerHour: e.target.value }))} />
                </div>
                <div className="space-y-2"><Label>Peak Rate (₹/hr)</Label>
                  <Input type="number" placeholder="750" value={form.peakPricePerHour} onChange={e => setForm(p => ({ ...p, peakPricePerHour: e.target.value }))} />
                </div>
              </div>
              {/* ✅ Department selector */}
              <div className="space-y-2"><Label>Department *</Label>
                <Select value={form.department} onValueChange={v => setForm(p => ({ ...p, department: v }))}>
                  <SelectTrigger className="bg-background"><SelectValue placeholder="Select department" /></SelectTrigger>
                  <SelectContent className="bg-popover">
                    <SelectItem value="SDC">SDC Department</SelectItem>
                    <SelectItem value="HR Building">HR Building</SelectItem>
                    <SelectItem value="General">General</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">Selected: <span className="font-medium">{form.department}</span></p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSave} disabled={saving} className="btn-gradient">
                {saving ? 'Saving...' : editingLab ? 'Save Changes' : 'Add Lab'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Lab</AlertDialogTitle>
              <AlertDialogDescription>This will also delete all bookings for this lab. Cannot be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">Delete Lab</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </Layout>
  );
};

export default LabManagement;