// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Building2, User, ShieldCheck, Eye, EyeOff, Loader2 } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { TataLogo } from '@/components/TataLogo';
// import { useAuth } from '@/contexts/AuthContext';
// import { useToast } from '@/hooks/use-toast';
// import { UserRole } from '@/types';

// const Login: React.FC = () => {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const { toast } = useToast();

//   // Login state
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [activeRole, setActiveRole] = useState<UserRole>('user');

//   // Signup state
//   const [signupName, setSignupName] = useState('');
//   const [signupEmail, setSignupEmail] = useState('');
//   const [signupPassword, setSignupPassword] = useState('');
//   const [signupRole, setSignupRole] = useState<'USER' | 'ADMIN'>('USER');
//   const [showSignupPassword, setShowSignupPassword] = useState(false);
//   const [isSignupLoading, setIsSignupLoading] = useState(false);

//   // Which form tab: 'login' or 'signup'
//   const [formTab, setFormTab] = useState<'login' | 'signup'>('login');

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!email || !password) {
//       toast({ title: 'Error', description: 'Please enter email and password.', variant: 'destructive' });
//       return;
//     }
//     setIsLoading(true);
//     try {
//       await login(email, password, activeRole);
//       toast({ title: 'Welcome!', description: 'Logged in successfully.' });
//       navigate('/dashboard');
//     } catch (error: any) {
//       toast({
//         title: 'Login Failed',
//         description: error.message || 'Invalid credentials. Please try again.',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!signupName || !signupEmail || !signupPassword) {
//       toast({ title: 'Error', description: 'Please fill all fields.', variant: 'destructive' });
//       return;
//     }
//     setIsSignupLoading(true);
//     try {
//       const response = await fetch('http://localhost:8081/auth/signup', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           name: signupName,
//           email: signupEmail,
//           password: signupPassword,
//           role: signupRole, // send "USER" or "ADMIN" to backend
//         }),
//       });

//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(errorText || 'Signup failed');
//       }

//       toast({
//         title: 'Account Created!',
//         description: `Registered as ${signupRole}. You can now log in.`,
//       });

//       // Switch to login tab and prefill email
//       setEmail(signupEmail);
//       setActiveRole(signupRole === 'ADMIN' ? 'admin' : 'user');
//       setFormTab('login');

//       // Clear signup form
//       setSignupName('');
//       setSignupEmail('');
//       setSignupPassword('');
//       setSignupRole('USER');

//     } catch (error: any) {
//       toast({
//         title: 'Signup Failed',
//         description: error.message || 'Could not create account. Try again.',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsSignupLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex">
//       {/* Left Branding Panel */}
//       <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-primary/95 to-primary/80 relative overflow-hidden">
//         <div className="relative z-10 flex flex-col justify-center items-center w-full p-12 text-white">
//           <div className="mb-8">
//             <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-6 mx-auto">
//               <Building2 className="h-12 w-12 text-white" />
//             </div>
//             <h1 className="text-4xl font-bold text-center mb-4">Lab Booking System</h1>
//             <p className="text-lg text-white/80 text-center max-w-md">
//               Streamline your lab and classroom reservations with our efficient booking platform
//             </p>
//           </div>
//           <div className="grid grid-cols-2 gap-6 mt-12 text-center">
//             <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
//               <p className="text-3xl font-bold">6+</p>
//               <p className="text-sm text-white/70">Labs & Rooms</p>
//             </div>
//             <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
//               <p className="text-3xl font-bold">24/7</p>
//               <p className="text-sm text-white/70">Online Booking</p>
//             </div>
//             <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
//               <p className="text-3xl font-bold">100+</p>
//               <p className="text-sm text-white/70">Daily Users</p>
//             </div>
//             <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
//               <p className="text-3xl font-bold">99%</p>
//               <p className="text-sm text-white/70">Uptime</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Right Form Panel */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
//         <div className="w-full max-w-md space-y-6">
//           <div className="hidden lg:block mb-4">
//             <TataLogo size="lg" />
//           </div>

//           <Tabs value={formTab} onValueChange={(v) => setFormTab(v as 'login' | 'signup')}>
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="login">Sign In</TabsTrigger>
//               <TabsTrigger value="signup">Register</TabsTrigger>
//             </TabsList>

//             {/* \u2500\u2500 LOGIN FORM \u2500\u2500 */}
//             <TabsContent value="login">
//               <Card className="border-0 shadow-elevated">
//                 <CardHeader className="pb-2">
//                   <Tabs value={activeRole} onValueChange={(v) => setActiveRole(v as UserRole)}>
//                     <TabsList className="grid w-full grid-cols-2">
//                       <TabsTrigger value="user" className="flex items-center gap-2">
//                         <User className="h-4 w-4" /> Staff
//                       </TabsTrigger>
//                       <TabsTrigger value="admin" className="flex items-center gap-2">
//                         <ShieldCheck className="h-4 w-4" /> Admin
//                       </TabsTrigger>
//                     </TabsList>
//                   </Tabs>
//                 </CardHeader>
//                 <CardContent>
//                   <form onSubmit={handleLogin} className="space-y-4">
//                     <div className="space-y-2">
//                       <Label>Email Address</Label>
//                       <Input
//                         type="email"
//                         placeholder="you@tatamotors.com"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         className="h-11"
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <Label>Password</Label>
//                       <div className="relative">
//                         <Input
//                           type={showPassword ? 'text' : 'password'}
//                           placeholder="Enter your password"
//                           value={password}
//                           onChange={(e) => setPassword(e.target.value)}
//                           className="h-11 pr-10"
//                         />
//                         <button type="button" onClick={() => setShowPassword(!showPassword)}
//                           className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
//                           {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//                         </button>
//                       </div>
//                     </div>
//                     <Button type="submit" className="w-full h-11 btn-gradient" disabled={isLoading}>
//                       {isLoading
//                         ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Signing in...</>
//                         : `Sign in as ${activeRole === 'admin' ? 'Administrator' : 'Staff'}`}
//                     </Button>
//                     <p className="text-center text-sm text-muted-foreground">
//                       No account?{' '}
//                       <button type="button" onClick={() => setFormTab('signup')}
//                         className="text-primary hover:underline">Register here</button>
//                     </p>
//                   </form>
//                 </CardContent>
//               </Card>
//             </TabsContent>

//             {/* \u2500\u2500 SIGNUP FORM \u2500\u2500 */}
//             <TabsContent value="signup">
//               <Card className="border-0 shadow-elevated">
//                 <CardHeader className="pb-2">
//                   {/* Role picker for signup */}
//                   <Tabs value={signupRole} onValueChange={(v) => setSignupRole(v as 'USER' | 'ADMIN')}>
//                     <TabsList className="grid w-full grid-cols-2">
//                       <TabsTrigger value="USER" className="flex items-center gap-2">
//                         <User className="h-4 w-4" /> Register as Staff
//                       </TabsTrigger>
//                       <TabsTrigger value="ADMIN" className="flex items-center gap-2">
//                         <ShieldCheck className="h-4 w-4" /> Register as Admin
//                       </TabsTrigger>
//                     </TabsList>
//                   </Tabs>
//                 </CardHeader>
//                 <CardContent>
//                   <form onSubmit={handleSignup} className="space-y-4">
//                     <div className="space-y-2">
//                       <Label>Full Name</Label>
//                       <Input
//                         type="text"
//                         placeholder="Your full name"
//                         value={signupName}
//                         onChange={(e) => setSignupName(e.target.value)}
//                         className="h-11"
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <Label>Email Address</Label>
//                       <Input
//                         type="email"
//                         placeholder="you@tatamotors.com"
//                         value={signupEmail}
//                         onChange={(e) => setSignupEmail(e.target.value)}
//                         className="h-11"
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <Label>Password</Label>
//                       <div className="relative">
//                         <Input
//                           type={showSignupPassword ? 'text' : 'password'}
//                           placeholder="Choose a password"
//                           value={signupPassword}
//                           onChange={(e) => setSignupPassword(e.target.value)}
//                           className="h-11 pr-10"
//                         />
//                         <button type="button" onClick={() => setShowSignupPassword(!showSignupPassword)}
//                           className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
//                           {showSignupPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//                         </button>
//                       </div>
//                     </div>
//                     <Button type="submit" className="w-full h-11 btn-gradient" disabled={isSignupLoading}>
//                       {isSignupLoading
//                         ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Creating account...</>
//                         : `Create ${signupRole === 'ADMIN' ? 'Admin' : 'Staff'} Account`}
//                     </Button>
//                     <p className="text-center text-sm text-muted-foreground">
//                       Already have an account?{' '}
//                       <button type="button" onClick={() => setFormTab('login')}
//                         className="text-primary hover:underline">Sign in</button>
//                     </p>
//                   </form>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>

//           <p className="text-center text-sm text-muted-foreground">
//             Need help? Contact{' '}
//             <a href="mailto:support@tatamotors.com" className="text-primary hover:underline">IT Support</a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, User, ShieldCheck, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TataLogo } from '@/components/TataLogo';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import type { UserRole } from '@/types';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();

  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeRole, setActiveRole] = useState<UserRole>('user');

  // Signup state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupRole, setSignupRole] = useState<'USER' | 'ADMIN'>('USER');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [isSignupLoading, setIsSignupLoading] = useState(false);

  // Which form tab: 'login' or 'signup'
  const [formTab, setFormTab] = useState<'login' | 'signup'>('login');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: 'Error', description: 'Please enter email and password.', variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    try {
      await login(email, password, activeRole);
      toast({ title: 'Welcome!', description: 'Logged in successfully.' });
      navigate('/dashboard');
    } catch (error: any) {
      toast({
        title: 'Login Failed',
        description: error.message || 'Invalid credentials. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupName || !signupEmail || !signupPassword) {
      toast({ title: 'Error', description: 'Please fill all fields.', variant: 'destructive' });
      return;
    }
    setIsSignupLoading(true);
    try {
      const response = await fetch('http://localhost:8081/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: signupName,
          email: signupEmail,
          password: signupPassword,
          role: signupRole, // send "USER" or "ADMIN" to backend
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Signup failed');
      }

      toast({
        title: 'Account Created!',
        description: `Registered as ${signupRole}. You can now log in.`,
      });

      // Switch to login tab and prefill email
      setEmail(signupEmail);
      setActiveRole(signupRole === 'ADMIN' ? 'admin' : 'user');
      setFormTab('login');

      // Clear signup form
      setSignupName('');
      setSignupEmail('');
      setSignupPassword('');
      setSignupRole('USER');

    } catch (error: any) {
      toast({
        title: 'Signup Failed',
        description: error.message || 'Could not create account. Try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSignupLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-primary/95 to-primary/80 relative overflow-hidden">
        <div className="relative z-10 flex flex-col justify-center items-center w-full p-12 text-white">
          <div className="mb-8">
            <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-6 mx-auto">
              <Building2 className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-center mb-4">Lab Booking System</h1>
            <p className="text-lg text-white/80 text-center max-w-md">
              Streamline your lab and classroom reservations with our efficient booking platform
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 mt-12 text-center">
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
              <p className="text-3xl font-bold">6+</p>
              <p className="text-sm text-white/70">Labs & Rooms</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
              <p className="text-3xl font-bold">24/7</p>
              <p className="text-sm text-white/70">Online Booking</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
              <p className="text-3xl font-bold">100+</p>
              <p className="text-sm text-white/70">Daily Users</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm">
              <p className="text-3xl font-bold">99%</p>
              <p className="text-sm text-white/70">Uptime</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-6">
          <div className="hidden lg:block mb-4">
            <TataLogo size="lg" />
          </div>

          <Tabs value={formTab} onValueChange={(v) => setFormTab(v as 'login' | 'signup')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Register</TabsTrigger>
            </TabsList>

            {/* \u2500\u2500 LOGIN FORM \u2500\u2500 */}
            <TabsContent value="login">
              <Card className="border-0 shadow-elevated">
                <CardHeader className="pb-2">
                  <Tabs value={activeRole} onValueChange={(v) => setActiveRole(v as UserRole)}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="user" className="flex items-center gap-2">
                        <User className="h-4 w-4" /> Staff
                      </TabsTrigger>
                      <TabsTrigger value="admin" className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4" /> Admin
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input
                        type="email"
                        placeholder="you@tatamotors.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Password</Label>
                      <div className="relative">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-11 pr-10"
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <Button type="submit" className="w-full h-11 btn-gradient" disabled={isLoading}>
                      {isLoading
                        ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Signing in...</>
                        : `Sign in as ${activeRole === 'admin' ? 'Administrator' : 'Staff'}`}
                    </Button>
                    <p className="text-center text-sm text-muted-foreground">
                      No account?{' '}
                      <button type="button" onClick={() => setFormTab('signup')}
                        className="text-primary hover:underline">Register here</button>
                    </p>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* \u2500\u2500 SIGNUP FORM \u2500\u2500 */}
            <TabsContent value="signup">
              <Card className="border-0 shadow-elevated">
                <CardHeader className="pb-2">
                  {/* Role picker for signup */}
                  <Tabs value={signupRole} onValueChange={(v) => setSignupRole(v as 'USER' | 'ADMIN')}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="USER" className="flex items-center gap-2">
                        <User className="h-4 w-4" /> Register as Staff
                      </TabsTrigger>
                      <TabsTrigger value="ADMIN" className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4" /> Register as Admin
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input
                        type="text"
                        placeholder="Your full name"
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input
                        type="email"
                        placeholder="you@tatamotors.com"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Password</Label>
                      <div className="relative">
                        <Input
                          type={showSignupPassword ? 'text' : 'password'}
                          placeholder="Choose a password"
                          value={signupPassword}
                          onChange={(e) => setSignupPassword(e.target.value)}
                          className="h-11 pr-10"
                        />
                        <button type="button" onClick={() => setShowSignupPassword(!showSignupPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          {showSignupPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <Button type="submit" className="w-full h-11 btn-gradient" disabled={isSignupLoading}>
                      {isSignupLoading
                        ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Creating account...</>
                        : `Create ${signupRole === 'ADMIN' ? 'Admin' : 'Staff'} Account`}
                    </Button>
                    <p className="text-center text-sm text-muted-foreground">
                      Already have an account?{' '}
                      <button type="button" onClick={() => setFormTab('login')}
                        className="text-primary hover:underline">Sign in</button>
                    </p>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <p className="text-center text-sm text-muted-foreground">
            Need help? Contact{' '}
            <a href="mailto:support@tatamotors.com" className="text-primary hover:underline">IT Support</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;