import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, LogIn, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

export function LoginPage() {
  const [email, setEmail] = useState(''); const [password,setPassword]=useState(''); const [err,setErr]=useState(''); const nav=useNavigate(); const { login }=useAuth();
  return <div className="min-h-screen grid place-items-center p-6"><Card className="w-full max-w-3xl"><CardHeader><CardTitle className="flex items-center gap-2"><Lock className="text-primary"/>Welcome Back</CardTitle><p className="text-sm text-muted-foreground">Sign in to access the Opportunity Dashboard</p></CardHeader><CardContent className="grid md:grid-cols-2 gap-4"><div className="space-y-3"><label className="text-sm">Email</label><div className="relative"><User className="absolute left-2 top-2.5 h-4 w-4"/><Input className="pl-8" value={email} onChange={(e)=>setEmail(e.target.value)} /></div><label className="text-sm">Password</label><div className="relative"><Lock className="absolute left-2 top-2.5 h-4 w-4"/><Input type="password" className="pl-8" value={password} onChange={(e)=>setPassword(e.target.value)} /></div>{err && <p className="text-destructive text-sm">{err}</p>}<Button onClick={async()=>{ const res=await login(email,password); if(res.success) nav('/'); else setErr(res.error||'Login failed'); }}><LogIn className="h-4 w-4"/>Sign In</Button></div><div className="space-y-3 text-sm"><div className="glass-card p-3"><p className="font-semibold">Demo Credentials</p><p>master@example.com / master123</p><p>proposalhead@example.com / ph123</p><p>svp-ges@example.com / svp123</p><p>svp-gds@example.com / svp123</p><p>admin@example.com / admin123</p><p>user@example.com / user123</p></div><div className="glass-card p-3"><p className="font-semibold">Two-Step Approval Roles</p><p>Proposal Head performs first approval, then SVP (matching group) finalizes.</p></div></div></CardContent></Card></div>;
}
