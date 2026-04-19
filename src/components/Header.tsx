// import React, { useEffect, useState } from 'react';
// import { Bell, LogOut, User, Settings } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import {
//   DropdownMenu, DropdownMenuContent, DropdownMenuItem,
//   DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import { Avatar, AvatarFallback } from '@/components/ui/avatar';
// import { Badge } from '@/components/ui/badge';
// import { TataLogo } from './TataLogo';
// import { useAuth } from '@/contexts/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import { format } from 'date-fns';

// export const Header: React.FC = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const isAdmin = user?.role === 'admin';
//   const [notifications, setNotifications] = useState<any[]>([]);

//   useEffect(() => {
//     const fetchNotifications = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const url = isAdmin
//           ? 'http://localhost:8081/api/bookings/all'
//           : `http://localhost:8081/api/bookings/my?userId=${user?.id}`;
//         const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
//         if (!res.ok) return;
//         const data = await res.json();
//         setNotifications(Array.isArray(data) ? data.slice(0, 5) : []);
//       } catch { /* silent */ }
//     };
//     if (user?.id) fetchNotifications();
//   }, [user?.id, isAdmin]);

//   const getInitials = (name: string) =>
//     name.split(' ').map(n => n[0]).join('').toUpperCase();

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
//       <div className="flex h-16 items-center justify-between px-6">
//         <TataLogo size="md" />
//         <div className="flex items-center gap-4">
//           {/* Notifications */}
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="ghost" size="icon" className="relative">
//                 <Bell className="h-5 w-5" />
//                 {notifications.length > 0 && (
//                   <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
//                     {notifications.length}
//                   </span>
//                 )}
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-80 bg-popover">
//               <DropdownMenuLabel>Recent Bookings</DropdownMenuLabel>
//               <DropdownMenuSeparator />
//               {notifications.length === 0 ? (
//                 <div className="p-4 text-sm text-center text-muted-foreground">No recent bookings</div>
//               ) : notifications.map((b: any) => (
//                 <DropdownMenuItem key={b.id} className="flex flex-col items-start gap-1 p-3">
//                   <div className="flex items-center justify-between w-full">
//                     <span className="font-medium text-sm">{b.classroomName || `Room #${b.classroomId}`}</span>
//                     <Badge variant={b.status === 'BOOKED' ? 'default' : 'destructive'} className="text-[10px] h-4">
//                       {b.status}
//                     </Badge>
//                   </div>
//                   <span className="text-xs text-muted-foreground">
//                     {b.date ? format(new Date(b.date), 'MMM d, yyyy') : ''} · {b.startTime?.substring(0, 5)} - {b.endTime?.substring(0, 5)}
//                   </span>
//                 </DropdownMenuItem>
//               ))}
//               <DropdownMenuSeparator />
//               <DropdownMenuItem className="text-center text-sm text-primary justify-center"
//                 onClick={() => navigate(isAdmin ? '/all-bookings' : '/my-bookings')}>
//                 View all bookings
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>

//           {/* User Menu */}
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="ghost" className="flex items-center gap-3 px-3">
//                 <Avatar className="h-8 w-8">
//                   <AvatarFallback className="bg-primary text-primary-foreground text-sm">
//                     {user ? getInitials(user.name) : 'U'}
//                   </AvatarFallback>
//                 </Avatar>
//                 <div className="hidden md:flex flex-col items-start">
//                   <span className="text-sm font-medium">{user?.name}</span>
//                   <Badge variant={isAdmin ? 'default' : 'secondary'} className="text-[10px] h-4">
//                     {isAdmin ? 'Administrator' : 'Staff'}
//                   </Badge>
//                 </div>
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-56 bg-popover">
//               <DropdownMenuLabel>
//                 <div>
//                   <p className="font-medium">{user?.name}</p>
//                   <p className="text-xs text-muted-foreground font-normal truncate">{user?.email}</p>
//                 </div>
//               </DropdownMenuLabel>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem onClick={() => navigate('/profile')}>
//                 <User className="mr-2 h-4 w-4" /> Profile & Password
//               </DropdownMenuItem>
//               {isAdmin && (
//                 <DropdownMenuItem onClick={() => navigate('/settings')}>
//                   <Settings className="mr-2 h-4 w-4" /> System Settings
//                 </DropdownMenuItem>
//               )}
//               <DropdownMenuSeparator />
//               <DropdownMenuItem onClick={logout} className="text-destructive">
//                 <LogOut className="mr-2 h-4 w-4" /> Logout
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

import React, { useEffect, useState } from 'react';
import { Bell, LogOut, User, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem('token');
        const url = isAdmin ? 'http://localhost:8081/api/bookings/all' : `http://localhost:8081/api/bookings/my?userId=${user?.id}`;
        const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) return;
        const data = await res.json();
        setNotifications(Array.isArray(data) ? data.slice(0, 5) : []);
      } catch { }
    };
    if (user?.id) fetchNotifications();
  }, [user?.id, isAdmin]);

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          <div>
            <p className="font-bold text-sm text-foreground">TATA MOTORS</p>
            <p className="text-xs text-muted-foreground">LAB BOOKING SYSTEM</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">{notifications.length}</span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 bg-popover">
              <DropdownMenuLabel>Recent Bookings</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.length === 0 ? (
                <div className="p-4 text-sm text-center text-muted-foreground">No recent bookings</div>
              ) : notifications.map((b: any) => (
                <DropdownMenuItem key={b.id} className="flex flex-col items-start gap-1 p-3">
                  <div className="flex items-center justify-between w-full">
                    <span className="font-medium text-sm">{b.classroomName || `Room #${b.classroomId}`}</span>
                    <Badge variant={b.status === 'BOOKED' ? 'default' : 'destructive'} className="text-[10px] h-4">{b.status}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">{b.date ? format(new Date(b.date), 'MMM d, yyyy') : ''} · {b.startTime?.substring(0, 5)} - {b.endTime?.substring(0, 5)}</span>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-center text-sm text-primary justify-center" onClick={() => navigate(isAdmin ? '/all-bookings' : '/my-bookings')}>View all bookings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-3 px-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground text-sm">{user ? getInitials(user.name) : 'U'}</AvatarFallback>
                </Avatar>
                <div className="hidden md:flex flex-col items-start">
                  <span className="text-sm font-medium">{user?.name}</span>
                  <Badge variant={isAdmin ? 'default' : 'secondary'} className="text-[10px] h-4">{isAdmin ? 'Administrator' : 'Staff'}</Badge>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-popover">
              <DropdownMenuLabel>
                <div><p className="font-medium">{user?.name}</p><p className="text-xs text-muted-foreground font-normal truncate">{user?.email}</p></div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/profile')}><User className="mr-2 h-4 w-4" />Profile & Password</DropdownMenuItem>
              {isAdmin && <DropdownMenuItem onClick={() => navigate('/settings')}><Settings className="mr-2 h-4 w-4" />System Settings</DropdownMenuItem>}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-destructive"><LogOut className="mr-2 h-4 w-4" />Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;