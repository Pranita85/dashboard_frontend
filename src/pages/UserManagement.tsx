// import React, { useState, useEffect } from 'react';
// import { Search, Plus, MoreVertical, Mail, Phone, Shield, User, Trash2 } from 'lucide-react';
// import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback } from '@/components/ui/avatar';
// import {
//   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// } from '@/components/ui/table';
// import {
//   DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle,
//   DialogDescription, DialogFooter,
// } from '@/components/ui/dialog';
// import { Label } from '@/components/ui/label';
// import {
//   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// } from '@/components/ui/select';
// import { Layout } from '@/components/Layout';
// import { useToast } from '@/hooks/use-toast';

// interface UserAPI {
//   id: number;
//   name: string;
//   email: string;
//   role: string;
//   department?: string;
//   phone?: string;
// }

// const UserManagement: React.FC = () => {
//   const [users, setUsers] = useState<UserAPI[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
//   const [newUser, setNewUser] = useState({ name: '', email: '', department: '', phone: '', role: 'USER' });
//   const { toast } = useToast();

//   const fetchUsers = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const res = await fetch('http://localhost:8081/api/users', {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!res.ok) throw new Error('Failed');
//       setUsers(await res.json());
//     } catch {
//       toast({ title: 'Error', description: 'Could not load users.', variant: 'destructive' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { fetchUsers(); }, []);

//   const filteredUsers = users.filter(u =>
//     u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     u.department?.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const getInitials = (name: string) =>
//     name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?';

//   const handleAddUser = async () => {
//     if (!newUser.name || !newUser.email) {
//       toast({ title: 'Error', description: 'Name and email are required.', variant: 'destructive' });
//       return;
//     }
//     try {
//       const token = localStorage.getItem('token');
//       const res = await fetch('http://localhost:8081/api/users', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
//         body: JSON.stringify(newUser),
//       });
//       if (!res.ok) throw new Error('Failed');
//       toast({ title: 'User Added', description: `${newUser.name} has been added.` });
//       setIsAddDialogOpen(false);
//       setNewUser({ name: '', email: '', department: '', phone: '', role: 'USER' });
//       fetchUsers();
//     } catch {
//       toast({ title: 'Error', description: 'Could not add user.', variant: 'destructive' });
//     }
//   };

//   const handleDeleteUser = async (id: number) => {
//     try {
//       const token = localStorage.getItem('token');
//       await fetch(`http://localhost:8081/api/users/${id}`, {
//         method: 'DELETE',
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setUsers(prev => prev.filter(u => u.id !== id));
//       toast({ title: 'User Deleted', description: 'User removed from system.' });
//     } catch {
//       toast({ title: 'Error', description: 'Could not delete user.', variant: 'destructive' });
//     }
//   };

//   return (
//     <Layout>
//       <div className="space-y-6 animate-fade-in">
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//           <div>
//             <h1 className="text-2xl font-bold text-foreground">User Management</h1>
//             <p className="text-muted-foreground mt-1">Manage staff accounts and permissions</p>
//           </div>
//           <Button onClick={() => setIsAddDialogOpen(true)} className="btn-gradient">
//             <Plus className="h-4 w-4 mr-2" /> Add User
//           </Button>
//         </div>

//         {/* Stats */}
//         <div className="grid gap-4 md:grid-cols-3">
//           <Card><CardContent className="p-4 flex items-center gap-4">
//             <div className="p-3 rounded-lg bg-primary/10"><User className="h-6 w-6 text-primary" /></div>
//             <div>
//               <p className="text-2xl font-bold">{users.filter(u => u.role !== 'ADMIN').length}</p>
//               <p className="text-sm text-muted-foreground">Staff Members</p>
//             </div>
//           </CardContent></Card>
//           <Card><CardContent className="p-4 flex items-center gap-4">
//             <div className="p-3 rounded-lg bg-warning/10"><Shield className="h-6 w-6 text-warning" /></div>
//             <div>
//               <p className="text-2xl font-bold">{users.filter(u => u.role === 'ADMIN').length}</p>
//               <p className="text-sm text-muted-foreground">Administrators</p>
//             </div>
//           </CardContent></Card>
//           <Card><CardContent className="p-4 flex items-center gap-4">
//             <div className="p-3 rounded-lg bg-success/10"><User className="h-6 w-6 text-success" /></div>
//             <div>
//               <p className="text-2xl font-bold">{users.length}</p>
//               <p className="text-sm text-muted-foreground">Total Users</p>
//             </div>
//           </CardContent></Card>
//         </div>

//         {/* Search */}
//         <Card><CardContent className="p-4">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input placeholder="Search by name, email, or department..."
//               value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
//           </div>
//         </CardContent></Card>

//         {/* Table */}
//         <Card><CardContent className="p-0">
//           {loading ? (
//             <div className="text-center py-12 text-muted-foreground">Loading users...</div>
//           ) : (
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>User</TableHead>
//                   <TableHead>Contact</TableHead>
//                   <TableHead>Department</TableHead>
//                   <TableHead>Role</TableHead>
//                   <TableHead className="text-right">Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {filteredUsers.map(user => (
//                   <TableRow key={user.id}>
//                     <TableCell>
//                       <div className="flex items-center gap-3">
//                         <Avatar className="h-10 w-10">
//                           <AvatarFallback className="bg-primary/10 text-primary">
//                             {getInitials(user.name)}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div>
//                           <p className="font-medium">{user.name}</p>
//                           <p className="text-sm text-muted-foreground">{user.email}</p>
//                         </div>
//                       </div>
//                     </TableCell>
//                     <TableCell>
//                       <div className="flex items-center gap-2 text-sm text-muted-foreground">
//                         <Phone className="h-3 w-3" />
//                         {user.phone || 'Not provided'}
//                       </div>
//                     </TableCell>
//                     <TableCell>{user.department || '\u2014'}</TableCell>
//                     <TableCell>
//                       <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
//                         {user.role === 'ADMIN' ? <><Shield className="h-3 w-3 mr-1" />Admin</> : 'Staff'}
//                       </Badge>
//                     </TableCell>
//                     <TableCell className="text-right">
//                       <DropdownMenu>
//                         <DropdownMenuTrigger asChild>
//                           <Button variant="ghost" size="icon" className="h-8 w-8">
//                             <MoreVertical className="h-4 w-4" />
//                           </Button>
//                         </DropdownMenuTrigger>
//                         <DropdownMenuContent align="end" className="bg-popover">
//                           <DropdownMenuItem className="text-destructive"
//                             onClick={() => handleDeleteUser(user.id)}>
//                             <Trash2 className="h-4 w-4 mr-2" /> Delete User
//                           </DropdownMenuItem>
//                         </DropdownMenuContent>
//                       </DropdownMenu>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           )}
//         </CardContent></Card>

//         {/* Add User Dialog */}
//         <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>Add New User</DialogTitle>
//               <DialogDescription>Create a new user account.</DialogDescription>
//             </DialogHeader>
//             <div className="space-y-4">
//               <div className="space-y-2">
//                 <Label>Full Name *</Label>
//                 <Input placeholder="Enter full name" value={newUser.name}
//                   onChange={(e) => setNewUser(p => ({ ...p, name: e.target.value }))} />
//               </div>
//               <div className="space-y-2">
//                 <Label>Email Address *</Label>
//                 <Input type="email" placeholder="user@tatamotors.com" value={newUser.email}
//                   onChange={(e) => setNewUser(p => ({ ...p, email: e.target.value }))} />
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label>Department</Label>
//                   <Input placeholder="e.g., Engineering" value={newUser.department}
//                     onChange={(e) => setNewUser(p => ({ ...p, department: e.target.value }))} />
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Phone</Label>
//                   <Input placeholder="+91 XXXXX XXXXX" value={newUser.phone}
//                     onChange={(e) => setNewUser(p => ({ ...p, phone: e.target.value }))} />
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <Label>Role</Label>
//                 <Select value={newUser.role} onValueChange={(v) => setNewUser(p => ({ ...p, role: v }))}>
//                   <SelectTrigger className="bg-background"><SelectValue /></SelectTrigger>
//                   <SelectContent className="bg-popover">
//                     <SelectItem value="USER">Staff</SelectItem>
//                     <SelectItem value="ADMIN">Administrator</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>
//             <DialogFooter>
//               <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
//               <Button onClick={handleAddUser} className="btn-gradient">Add User</Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>
//       </div>
//     </Layout>
//   );
// };

// export default UserManagement;

import React, { useState, useEffect } from 'react';
import { Search, Plus, MoreVertical, Mail, Phone, Shield, User, Trash2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Layout } from '@/components/Layout';
import { useToast } from '@/hooks/use-toast';

interface UserAPI {
  id: number;
  name: string;
  email: string;
  role: string;
  department?: string;
  phone?: string;
}

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<UserAPI[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', department: '', phone: '', role: 'USER' });
  const { toast } = useToast();

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:8081/api/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed');
      setUsers(await res.json());
    } catch {
      toast({ title: 'Error', description: 'Could not load users.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const filteredUsers = users.filter(u =>
    u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.department?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name: string) =>
    name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?';

  const handleAddUser = async () => {
    if (!newUser.name || !newUser.email) {
      toast({ title: 'Error', description: 'Name and email are required.', variant: 'destructive' });
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:8081/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(newUser),
      });
      if (!res.ok) throw new Error('Failed');
      toast({ title: 'User Added', description: `${newUser.name} has been added.` });
      setIsAddDialogOpen(false);
      setNewUser({ name: '', email: '', department: '', phone: '', role: 'USER' });
      fetchUsers();
    } catch {
      toast({ title: 'Error', description: 'Could not add user.', variant: 'destructive' });
    }
  };

  const handleDeleteUser = async (id: number) => {
    try {
      const token = localStorage.getItem('token');
      await fetch(`http://localhost:8081/api/users/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(prev => prev.filter(u => u.id !== id));
      toast({ title: 'User Deleted', description: 'User removed from system.' });
    } catch {
      toast({ title: 'Error', description: 'Could not delete user.', variant: 'destructive' });
    }
  };

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">User Management</h1>
            <p className="text-muted-foreground mt-1">Manage staff accounts and permissions</p>
          </div>
          <Button onClick={() => setIsAddDialogOpen(true)} className="btn-gradient">
            <Plus className="h-4 w-4 mr-2" /> Add User
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card><CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10"><User className="h-6 w-6 text-primary" /></div>
            <div>
              <p className="text-2xl font-bold">{users.filter(u => u.role !== 'ADMIN').length}</p>
              <p className="text-sm text-muted-foreground">Staff Members</p>
            </div>
          </CardContent></Card>
          <Card><CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-warning/10"><Shield className="h-6 w-6 text-warning" /></div>
            <div>
              <p className="text-2xl font-bold">{users.filter(u => u.role === 'ADMIN').length}</p>
              <p className="text-sm text-muted-foreground">Administrators</p>
            </div>
          </CardContent></Card>
          <Card><CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-success/10"><User className="h-6 w-6 text-success" /></div>
            <div>
              <p className="text-2xl font-bold">{users.length}</p>
              <p className="text-sm text-muted-foreground">Total Users</p>
            </div>
          </CardContent></Card>
        </div>

        {/* Search */}
        <Card><CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by name, email, or department..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
          </div>
        </CardContent></Card>

        {/* Table */}
        <Card><CardContent className="p-0">
          {loading ? (
            <div className="text-center py-12 text-muted-foreground">Loading users...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map(user => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {getInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        {user.phone || 'Not provided'}
                      </div>
                    </TableCell>
                    <TableCell>{user.department || '\u2014'}</TableCell>
                    <TableCell>
                      <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                        {user.role === 'ADMIN' ? <><Shield className="h-3 w-3 mr-1" />Admin</> : 'Staff'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-popover">
                          <DropdownMenuItem className="text-destructive"
                            onClick={() => handleDeleteUser(user.id)}>
                            <Trash2 className="h-4 w-4 mr-2" /> Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent></Card>

        {/* Add User Dialog */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
              <DialogDescription>Create a new user account.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input placeholder="Enter full name" value={newUser.name}
                  onChange={(e) => setNewUser(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Email Address *</Label>
                <Input type="email" placeholder="user@tatamotors.com" value={newUser.email}
                  onChange={(e) => setNewUser(p => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Input placeholder="e.g., Engineering" value={newUser.department}
                    onChange={(e) => setNewUser(p => ({ ...p, department: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input placeholder="+91 XXXXX XXXXX" value={newUser.phone}
                    onChange={(e) => setNewUser(p => ({ ...p, phone: e.target.value }))} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={newUser.role} onValueChange={(v) => setNewUser(p => ({ ...p, role: v }))}>
                  <SelectTrigger className="bg-background"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-popover">
                    <SelectItem value="USER">Staff</SelectItem>
                    <SelectItem value="ADMIN">Administrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleAddUser} className="btn-gradient">Add User</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
};

export default UserManagement;