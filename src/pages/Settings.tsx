// import React, { useState, useEffect } from 'react';
// import { Bell, Clock, Building2, Save, Shield, Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Switch } from '@/components/ui/switch';
// import { Separator } from '@/components/ui/separator';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Layout } from '@/components/Layout';
// import { useToast } from '@/hooks/use-toast';

// interface Settings {
//   operatingStart: string; operatingEnd: string; maxBookingHours: number;
//   maxAdvanceDays: number; autoConfirm: boolean; requireApproval: boolean;
//   adminEmail: string; adminPhone: string; emailNotifications: boolean; bookingReminders: boolean;
// }

// const defaultSettings: Settings = {
//   operatingStart: '08:00', operatingEnd: '20:00', maxBookingHours: 3,
//   maxAdvanceDays: 30, autoConfirm: true, requireApproval: false,
//   adminEmail: 'admin@tatamotors.com', adminPhone: '', emailNotifications: true, bookingReminders: true,
// };

// const SettingsPage: React.FC = () => {
//   const [settings, setSettings] = useState<Settings>(defaultSettings);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [saved, setSaved] = useState(false);
//   const { toast } = useToast();

//   const token = localStorage.getItem('token');
//   const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

//   const isTimeInvalid = settings.operatingStart >= settings.operatingEnd;
//   const slotCount = () => {
//     if (isTimeInvalid) return 0;
//     const [sh, sm] = settings.operatingStart.split(':').map(Number);
//     const [eh, em] = settings.operatingEnd.split(':').map(Number);
//     return Math.floor((eh * 60 + em - sh * 60 - sm) / 60);
//   };

//   useEffect(() => {
//     const fetchSettings = async () => {
//       try {
//         const res = await fetch('http://localhost:8081/api/settings', { headers });
//         if (!res.ok) throw new Error('Failed');
//         const data = await res.json();
//         setSettings({
//           operatingStart: data.operatingStart || '08:00', operatingEnd: data.operatingEnd || '20:00',
//           maxBookingHours: data.maxBookingHours || 3, maxAdvanceDays: data.maxAdvanceDays || 30,
//           autoConfirm: data.autoConfirm ?? true, requireApproval: data.requireApproval ?? false,
//           adminEmail: data.adminEmail || '', adminPhone: data.adminPhone || '',
//           emailNotifications: data.emailNotifications ?? true, bookingReminders: data.bookingReminders ?? true,
//         });
//       } catch { toast({ title: 'Error', description: 'Could not load settings.', variant: 'destructive' }); }
//       finally { setLoading(false); }
//     };
//     fetchSettings();
//   }, []);

//   const handleSave = async () => {
//     if (isTimeInvalid) { toast({ title: 'Invalid Times', description: 'End time must be after start time.', variant: 'destructive' }); return; }
//     setSaving(true);
//     try {
//       const res = await fetch('http://localhost:8081/api/settings', { method: 'PUT', headers, body: JSON.stringify(settings) });
//       if (!res.ok) throw new Error('Failed');
//       setSaved(true); setTimeout(() => setSaved(false), 3000);
//       toast({ title: 'Settings Saved', description: 'All settings saved successfully.' });
//     } catch { toast({ title: 'Error', description: 'Could not save settings.', variant: 'destructive' }); }
//     finally { setSaving(false); }
//   };

//   const set = (key: keyof Settings, value: any) => setSettings(prev => ({ ...prev, [key]: value }));

//   if (loading) return <Layout><div className="text-center py-12 text-muted-foreground">Loading settings...</div></Layout>;

//   return (
//     <Layout>
//       <div className="space-y-6 animate-fade-in max-w-3xl">
//         <div className="flex items-center justify-between">
//           <div><h1 className="text-2xl font-bold">System Settings</h1><p className="text-muted-foreground mt-1">Configure booking rules and system preferences</p></div>
//           <Button onClick={handleSave} disabled={saving || isTimeInvalid} className="btn-gradient">
//             {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Saving...</> : saved ? <><CheckCircle className="h-4 w-4 mr-2" />Saved!</> : <><Save className="h-4 w-4 mr-2" />Save Settings</>}
//           </Button>
//         </div>

//         <Card>
//           <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5" /> Booking Rules</CardTitle><CardDescription>Control when and how labs can be booked</CardDescription></CardHeader>
//           <CardContent className="space-y-5">
//             <div className="grid gap-4 md:grid-cols-2">
//               <div className="space-y-2">
//                 <Label>Operating Start Time</Label>
//                 <Input type="time" value={settings.operatingStart} onChange={e => set('operatingStart', e.target.value)} className={isTimeInvalid ? 'border-destructive' : ''} />
//                 <p className="text-xs text-muted-foreground">Earliest booking start time</p>
//               </div>
//               <div className="space-y-2">
//                 <Label>Operating End Time</Label>
//                 <Input type="time" value={settings.operatingEnd} onChange={e => set('operatingEnd', e.target.value)} className={isTimeInvalid ? 'border-destructive' : ''} />
//                 <p className="text-xs text-muted-foreground">Latest booking end time</p>
//               </div>
//             </div>
//             {isTimeInvalid && (
//               <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
//                 <AlertTriangle className="h-4 w-4 shrink-0" />
//                 <span>End time must be after start time! Users will see no booking slots until fixed.</span>
//               </div>
//             )}
//             {!isTimeInvalid && (
//               <div className="flex items-center gap-2 p-3 bg-success/10 border border-success/30 rounded-lg text-success text-sm">
//                 <CheckCircle className="h-4 w-4 shrink-0" />
//                 <span>{slotCount()} hourly slots available ({settings.operatingStart} – {settings.operatingEnd})</span>
//               </div>
//             )}
//             <div className="grid gap-4 md:grid-cols-2">
//               <div className="space-y-2">
//                 <Label>Maximum Booking Duration</Label>
//                 <Select value={String(settings.maxBookingHours)} onValueChange={v => set('maxBookingHours', parseInt(v))}>
//                   <SelectTrigger className="bg-background"><SelectValue /></SelectTrigger>
//                   <SelectContent className="bg-popover">
//                     {[1,2,3,4,6,8].map(h => <SelectItem key={h} value={String(h)}>{h === 8 ? 'Full Day (8 Hours)' : `${h} Hour${h>1?'s':''}`}</SelectItem>)}
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="space-y-2">
//                 <Label>Max Advance Booking (days)</Label>
//                 <Select value={String(settings.maxAdvanceDays)} onValueChange={v => set('maxAdvanceDays', parseInt(v))}>
//                   <SelectTrigger className="bg-background"><SelectValue /></SelectTrigger>
//                   <SelectContent className="bg-popover">
//                     <SelectItem value="7">1 Week</SelectItem>
//                     <SelectItem value="14">2 Weeks</SelectItem>
//                     <SelectItem value="30">1 Month</SelectItem>
//                     <SelectItem value="60">2 Months</SelectItem>
//                     <SelectItem value="90">3 Months</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>
//             <Separator />
//             <div className="flex items-center justify-between">
//               <div className="space-y-1"><Label>Auto-confirm Bookings</Label><p className="text-sm text-muted-foreground">Bookings confirmed immediately without review</p></div>
//               <Switch checked={settings.autoConfirm} onCheckedChange={v => { set('autoConfirm', v); if (v) set('requireApproval', false); }} />
//             </div>
//             <div className="flex items-center justify-between">
//               <div className="space-y-1"><Label>Require Admin Approval</Label><p className="text-sm text-muted-foreground">Admin must approve each booking</p></div>
//               <Switch checked={settings.requireApproval} onCheckedChange={v => { set('requireApproval', v); if (v) set('autoConfirm', false); }} />
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader><CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5" /> Notification Settings</CardTitle></CardHeader>
//           <CardContent className="space-y-5">
//             <div className="flex items-center justify-between">
//               <div className="space-y-1"><Label>Email Notifications</Label><p className="text-sm text-muted-foreground">Send confirmation emails on bookings</p></div>
//               <Switch checked={settings.emailNotifications} onCheckedChange={v => set('emailNotifications', v)} />
//             </div>
//             <Separator />
//             <div className="flex items-center justify-between">
//               <div className="space-y-1"><Label>Booking Reminders</Label><p className="text-sm text-muted-foreground">Send reminder emails before bookings</p></div>
//               <Switch checked={settings.bookingReminders} onCheckedChange={v => set('bookingReminders', v)} />
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader><CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" /> Admin Contact</CardTitle></CardHeader>
//           <CardContent className="space-y-4">
//             <div className="grid gap-4 md:grid-cols-2">
//               <div className="space-y-2"><Label>Admin Email</Label><Input type="email" value={settings.adminEmail} onChange={e => set('adminEmail', e.target.value)} placeholder="admin@tatamotors.com" /></div>
//               <div className="space-y-2"><Label>Admin Phone</Label><Input type="tel" value={settings.adminPhone} onChange={e => set('adminPhone', e.target.value)} placeholder="+91 XXXXX XXXXX" /></div>
//             </div>
//           </CardContent>
//         </Card>

//         <div className="flex justify-end">
//           <Button onClick={handleSave} disabled={saving || isTimeInvalid} className="btn-gradient">
//             {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Saving...</> : saved ? <><CheckCircle className="h-4 w-4 mr-2" />Saved!</> : <><Save className="h-4 w-4 mr-2" />Save Settings</>}
//           </Button>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default SettingsPage;


import React, { useState, useEffect } from 'react';
import { Bell, Clock, Building2, Save, Shield, Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Layout } from '@/components/Layout';
import { useToast } from '@/hooks/use-toast';

interface Settings { operatingStart: string; operatingEnd: string; maxBookingHours: number; maxAdvanceDays: number; autoConfirm: boolean; requireApproval: boolean; adminEmail: string; adminPhone: string; emailNotifications: boolean; bookingReminders: boolean; }

const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<Settings>({ operatingStart: '08:00', operatingEnd: '20:00', maxBookingHours: 3, maxAdvanceDays: 30, autoConfirm: true, requireApproval: false, adminEmail: 'admin@tatamotors.com', adminPhone: '', emailNotifications: true, bookingReminders: true });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const { toast } = useToast();
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  const isTimeInvalid = settings.operatingStart >= settings.operatingEnd;
  const slotCount = () => { if (isTimeInvalid) return 0; const [sh, sm] = settings.operatingStart.split(':').map(Number); const [eh, em] = settings.operatingEnd.split(':').map(Number); return Math.floor((eh * 60 + em - sh * 60 - sm) / 60); };

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('http://localhost:8081/api/settings', { headers });
        if (!res.ok) throw new Error('Failed');
        const data = await res.json();
        setSettings({ operatingStart: data.operatingStart || '08:00', operatingEnd: data.operatingEnd || '20:00', maxBookingHours: data.maxBookingHours || 3, maxAdvanceDays: data.maxAdvanceDays || 30, autoConfirm: data.autoConfirm ?? true, requireApproval: data.requireApproval ?? false, adminEmail: data.adminEmail || '', adminPhone: data.adminPhone || '', emailNotifications: data.emailNotifications ?? true, bookingReminders: data.bookingReminders ?? true });
      } catch { toast({ title: 'Error', description: 'Could not load settings.', variant: 'destructive' }); }
      finally { setLoading(false); }
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    if (isTimeInvalid) { toast({ title: 'Invalid Times', description: 'End time must be after start time.', variant: 'destructive' }); return; }
    setSaving(true);
    try {
      const res = await fetch('http://localhost:8081/api/settings', { method: 'PUT', headers, body: JSON.stringify(settings) });
      if (!res.ok) throw new Error('Failed');
      setSaved(true); setTimeout(() => setSaved(false), 3000);
      toast({ title: 'Settings Saved' });
    } catch { toast({ title: 'Error', description: 'Could not save settings.', variant: 'destructive' }); }
    finally { setSaving(false); }
  };

  const set = (key: keyof Settings, value: any) => setSettings(prev => ({ ...prev, [key]: value }));
  if (loading) return <Layout><div className="text-center py-12 text-muted-foreground">Loading settings...</div></Layout>;

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div className="flex items-center justify-between">
          <div><h1 className="text-2xl font-bold">System Settings</h1><p className="text-muted-foreground mt-1">Configure booking rules and preferences</p></div>
          <Button onClick={handleSave} disabled={saving || isTimeInvalid} className="btn-gradient">
            {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Saving...</> : saved ? <><CheckCircle className="h-4 w-4 mr-2" />Saved!</> : <><Save className="h-4 w-4 mr-2" />Save Settings</>}
          </Button>
        </div>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5" />Booking Rules</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2"><Label>Operating Start Time</Label><Input type="time" value={settings.operatingStart} onChange={e => set('operatingStart', e.target.value)} className={isTimeInvalid ? 'border-destructive' : ''} /></div>
              <div className="space-y-2"><Label>Operating End Time</Label><Input type="time" value={settings.operatingEnd} onChange={e => set('operatingEnd', e.target.value)} className={isTimeInvalid ? 'border-destructive' : ''} /></div>
            </div>
            {isTimeInvalid && <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm"><AlertTriangle className="h-4 w-4 shrink-0" /><span>End time must be after start time! No booking slots will be available.</span></div>}
            {!isTimeInvalid && <div className="flex items-center gap-2 p-3 bg-success/10 border border-success/30 rounded-lg text-success text-sm"><CheckCircle className="h-4 w-4 shrink-0" /><span>{slotCount()} hourly slots available ({settings.operatingStart} – {settings.operatingEnd})</span></div>}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2"><Label>Max Booking Duration</Label>
                <Select value={String(settings.maxBookingHours)} onValueChange={v => set('maxBookingHours', parseInt(v))}><SelectTrigger className="bg-background"><SelectValue /></SelectTrigger><SelectContent className="bg-popover">{[1,2,3,4,6,8].map(h => <SelectItem key={h} value={String(h)}>{h === 8 ? 'Full Day (8 Hours)' : `${h} Hour${h>1?'s':''}`}</SelectItem>)}</SelectContent></Select>
              </div>
              <div className="space-y-2"><Label>Max Advance Booking (days)</Label>
                <Select value={String(settings.maxAdvanceDays)} onValueChange={v => set('maxAdvanceDays', parseInt(v))}><SelectTrigger className="bg-background"><SelectValue /></SelectTrigger><SelectContent className="bg-popover"><SelectItem value="7">1 Week</SelectItem><SelectItem value="14">2 Weeks</SelectItem><SelectItem value="30">1 Month</SelectItem><SelectItem value="60">2 Months</SelectItem><SelectItem value="90">3 Months</SelectItem></SelectContent></Select>
              </div>
            </div>
            <Separator />
            <div className="flex items-center justify-between"><div className="space-y-1"><Label>Auto-confirm Bookings</Label><p className="text-sm text-muted-foreground">Bookings confirmed immediately</p></div><Switch checked={settings.autoConfirm} onCheckedChange={v => { set('autoConfirm', v); if (v) set('requireApproval', false); }} /></div>
            <div className="flex items-center justify-between"><div className="space-y-1"><Label>Require Admin Approval</Label><p className="text-sm text-muted-foreground">Admin must approve each booking</p></div><Switch checked={settings.requireApproval} onCheckedChange={v => { set('requireApproval', v); if (v) set('autoConfirm', false); }} /></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5" />Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between"><div className="space-y-1"><Label>Email Notifications</Label><p className="text-sm text-muted-foreground">Send confirmation emails</p></div><Switch checked={settings.emailNotifications} onCheckedChange={v => set('emailNotifications', v)} /></div>
            <Separator />
            <div className="flex items-center justify-between"><div className="space-y-1"><Label>Booking Reminders</Label><p className="text-sm text-muted-foreground">Send reminder emails</p></div><Switch checked={settings.bookingReminders} onCheckedChange={v => set('bookingReminders', v)} /></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" />Admin Contact</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2"><Label>Admin Email</Label><Input type="email" value={settings.adminEmail} onChange={e => set('adminEmail', e.target.value)} /></div>
              <div className="space-y-2"><Label>Admin Phone</Label><Input type="tel" value={settings.adminPhone} onChange={e => set('adminPhone', e.target.value)} /></div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={saving || isTimeInvalid} className="btn-gradient">
            {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Saving...</> : saved ? <><CheckCircle className="h-4 w-4 mr-2" />Saved!</> : <><Save className="h-4 w-4 mr-2" />Save Settings</>}
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default SettingsPage;