// import React, { useState } from 'react';
// import { User, Lock, Save, Loader2 } from 'lucide-react';
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Separator } from '@/components/ui/separator';
// import { Avatar, AvatarFallback } from '@/components/ui/avatar';
// import { Badge } from '@/components/ui/badge';
// import { Layout } from '@/components/Layout';
// import { useAuth } from '@/contexts/AuthContext';
// import { useToast } from '@/hooks/use-toast';

// const Profile: React.FC = () => {
//   const { user, logout } = useAuth();
//   const { toast } = useToast();
//   const [name, setName] = useState(user?.name || '');
//   const [email, setEmail] = useState(user?.email || '');
//   const [currentPassword, setCurrentPassword] = useState('');
//   const [newPassword, setNewPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [savingProfile, setSavingProfile] = useState(false);
//   const [savingPassword, setSavingPassword] = useState(false);

//   const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase();

//   const handleSaveProfile = async () => {
//     if (!name || !email) { toast({ title: 'Error', description: 'Name and email are required.', variant: 'destructive' }); return; }
//     setSavingProfile(true);
//     try {
//       const token = localStorage.getItem('token');
//       const res = await fetch(`http://localhost:8081/api/users/${user?.id}/profile`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
//         body: JSON.stringify({ name, email }),
//       });
//       if (!res.ok) throw new Error('Failed');
//       const stored = localStorage.getItem('user');
//       if (stored) {
//         const parsed = JSON.parse(stored);
//         parsed.name = name; parsed.email = email;
//         localStorage.setItem('user', JSON.stringify(parsed));
//       }
//       toast({ title: 'Profile Updated', description: 'Your name and email have been saved.' });
//     } catch {
//       toast({ title: 'Error', description: 'Could not update profile.', variant: 'destructive' });
//     } finally { setSavingProfile(false); }
//   };

//   const handleChangePassword = async () => {
//     if (!currentPassword || !newPassword || !confirmPassword) {
//       toast({ title: 'Error', description: 'Please fill all password fields.', variant: 'destructive' }); return;
//     }
//     if (newPassword !== confirmPassword) {
//       toast({ title: 'Error', description: 'New passwords do not match.', variant: 'destructive' }); return;
//     }
//     setSavingPassword(true);
//     try {
//       const token = localStorage.getItem('token');
//       const res = await fetch(`http://localhost:8081/api/users/${user?.id}/password`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
//         body: JSON.stringify({ currentPassword, newPassword }),
//       });
//       if (!res.ok) { const err = await res.text(); throw new Error(err || 'Failed'); }
//       toast({ title: 'Password Changed', description: 'Please log in again.' });
//       setCurrentPassword(''); setNewPassword(''); setConfirmPassword('');
//       setTimeout(() => logout(), 2000);
//     } catch (e: any) {
//       toast({ title: 'Error', description: e.message || 'Could not change password.', variant: 'destructive' });
//     } finally { setSavingPassword(false); }
//   };

//   return (
//     <Layout>
//       <div className="space-y-6 animate-fade-in max-w-2xl">
//         <div><h1 className="text-2xl font-bold">My Profile</h1><p className="text-muted-foreground mt-1">Manage your personal information and password</p></div>

//         <Card>
//           <CardContent className="p-6">
//             <div className="flex items-center gap-5">
//               <Avatar className="h-20 w-20">
//                 <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
//                   {user ? getInitials(user.name) : 'U'}
//                 </AvatarFallback>
//               </Avatar>
//               <div>
//                 <h2 className="text-xl font-semibold">{user?.name}</h2>
//                 <p className="text-muted-foreground text-sm">{user?.email}</p>
//                 <Badge variant={user?.role === 'admin' ? 'default' : 'secondary'} className="mt-2">
//                   {user?.role === 'admin' ? 'Administrator' : 'Staff Member'}
//                 </Badge>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader><CardTitle className="flex items-center gap-2"><User className="h-5 w-5" /> Personal Information</CardTitle><CardDescription>Update your name and email</CardDescription></CardHeader>
//           <CardContent className="space-y-4">
//             <div className="space-y-2"><Label>Full Name</Label><Input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" /></div>
//             <div className="space-y-2"><Label>Email Address</Label><Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" /></div>
//             <Button onClick={handleSaveProfile} disabled={savingProfile} className="btn-gradient">
//               {savingProfile ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Saving...</> : <><Save className="h-4 w-4 mr-2" />Save Changes</>}
//             </Button>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader><CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" /> Change Password</CardTitle><CardDescription>Enter current password then choose a new one</CardDescription></CardHeader>
//           <CardContent className="space-y-4">
//             <div className="space-y-2"><Label>Current Password</Label><Input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="Enter current password" /></div>
//             <Separator />
//             <div className="space-y-2"><Label>New Password</Label><Input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Enter new password" /></div>
//             <div className="space-y-2"><Label>Confirm New Password</Label><Input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Re-enter new password" /></div>
//             <Button onClick={handleChangePassword} disabled={savingPassword} variant="outline">
//               {savingPassword ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Updating...</> : <><Lock className="h-4 w-4 mr-2" />Change Password</>}
//             </Button>
//             <p className="text-xs text-muted-foreground">You will be logged out after changing your password.</p>
//           </CardContent>
//         </Card>
//       </div>
//     </Layout>
//   );
// };

// export default Profile;


import React, { useState } from 'react';
import { User, Lock, Save, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Layout } from '@/components/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase();

  const handleSaveProfile = async () => {
    if (!name || !email) { toast({ title: 'Error', description: 'Name and email required.', variant: 'destructive' }); return; }
    setSavingProfile(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:8081/api/users/${user?.id}/profile`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error('Failed');
      const stored = localStorage.getItem('user');
      if (stored) { const p = JSON.parse(stored); p.name = name; p.email = email; localStorage.setItem('user', JSON.stringify(p)); }
      toast({ title: 'Profile Updated', description: 'Your name and email have been saved.' });
    } catch { toast({ title: 'Error', description: 'Could not update profile.', variant: 'destructive' }); }
    finally { setSavingProfile(false); }
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) { toast({ title: 'Error', description: 'Please fill all password fields.', variant: 'destructive' }); return; }
    if (newPassword !== confirmPassword) { toast({ title: 'Error', description: 'New passwords do not match.', variant: 'destructive' }); return; }
    setSavingPassword(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:8081/api/users/${user?.id}/password`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (!res.ok) { const err = await res.text(); throw new Error(err || 'Failed'); }
      toast({ title: 'Password Changed', description: 'You will be logged out.' });
      setCurrentPassword(''); setNewPassword(''); setConfirmPassword('');
      setTimeout(() => logout(), 2000);
    } catch (e: any) { toast({ title: 'Error', description: e.message || 'Could not change password.', variant: 'destructive' }); }
    finally { setSavingPassword(false); }
  };

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in max-w-2xl">
        <div><h1 className="text-2xl font-bold">My Profile</h1><p className="text-muted-foreground mt-1">Manage your personal information and password</p></div>
        <Card><CardContent className="p-6">
          <div className="flex items-center gap-5">
            <Avatar className="h-20 w-20"><AvatarFallback className="bg-primary text-primary-foreground text-2xl">{user ? getInitials(user.name) : 'U'}</AvatarFallback></Avatar>
            <div>
              <h2 className="text-xl font-semibold">{user?.name}</h2>
              <p className="text-muted-foreground text-sm">{user?.email}</p>
              <Badge variant={user?.role === 'admin' ? 'default' : 'secondary'} className="mt-2">{user?.role === 'admin' ? 'Administrator' : 'Staff Member'}</Badge>
            </div>
          </div>
        </CardContent></Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><User className="h-5 w-5" />Personal Information</CardTitle><CardDescription>Update your name and email</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label>Full Name</Label><Input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" /></div>
            <div className="space-y-2"><Label>Email Address</Label><Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" /></div>
            <Button onClick={handleSaveProfile} disabled={savingProfile} className="btn-gradient">
              {savingProfile ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Saving...</> : <><Save className="h-4 w-4 mr-2" />Save Changes</>}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" />Change Password</CardTitle><CardDescription>Enter current password then choose a new one</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label>Current Password</Label><Input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="Enter current password" /></div>
            <Separator />
            <div className="space-y-2"><Label>New Password</Label><Input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Enter new password" /></div>
            <div className="space-y-2"><Label>Confirm New Password</Label><Input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Re-enter new password" /></div>
            <Button onClick={handleChangePassword} disabled={savingPassword} variant="outline">
              {savingPassword ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Updating...</> : <><Lock className="h-4 w-4 mr-2" />Change Password</>}
            </Button>
            <p className="text-xs text-muted-foreground">You will be logged out after changing your password.</p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Profile;