import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type UserRole = 'master' | 'admin' | 'proposal_head' | 'svp' | 'basic';
export interface User { id: string; email: string; displayName: string; role: UserRole; assignedGroup?: string; password: string; }
const baseUsers: User[] = [
  { id:'1', email:'master@example.com', password:'master123', displayName:'Master User', role:'master' },
  { id:'2', email:'proposalhead@example.com', password:'ph123', displayName:'Proposal Head', role:'proposal_head' },
  { id:'3', email:'svp-ges@example.com', password:'svp123', displayName:'SVP GES', role:'svp', assignedGroup:'GES' },
  { id:'4', email:'svp-gds@example.com', password:'svp123', displayName:'SVP GDS', role:'svp', assignedGroup:'GDS' },
  { id:'5', email:'admin@example.com', password:'admin123', displayName:'Admin', role:'admin' },
  { id:'6', email:'user@example.com', password:'user123', displayName:'Basic User', role:'basic' },
];
interface Ctx { user: User | null; isAuthenticated:boolean; isMaster:boolean; isAdmin:boolean; isProposalHead:boolean; isSVP:boolean;
  login:(e:string,p:string)=>Promise<{success:boolean; error?:string}>; logout:()=>void; getAllUsers:()=>User[]; updateUserRole:(id:string, role:UserRole, assignedGroup?:string)=>void; }
const Auth = createContext<Ctx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => JSON.parse(localStorage.getItem('auth_user') || 'null'));
  const getAllUsers = () => {
    const overrides = JSON.parse(localStorage.getItem('user_roles') || '{}') as Record<string, Partial<User>>;
    return baseUsers.map((u) => ({ ...u, ...(overrides[u.id] ?? {}) }));
  };
  const login: Ctx['login'] = async (email, password) => { await new Promise((r)=>setTimeout(r,500)); const match = getAllUsers().find((u)=>u.email===email && u.password===password); if (!match) return { success:false, error:'Invalid credentials' }; setUser(match); localStorage.setItem('auth_user', JSON.stringify(match)); return { success:true }; };
  const logout = () => { setUser(null); localStorage.removeItem('auth_user'); };
  const updateUserRole: Ctx['updateUserRole'] = (id, role, assignedGroup) => { const o = JSON.parse(localStorage.getItem('user_roles') || '{}'); o[id] = { role, assignedGroup }; localStorage.setItem('user_roles', JSON.stringify(o)); };
  const value = useMemo(() => ({ user, isAuthenticated: !!user, isMaster: user?.role==='master', isAdmin: user?.role==='admin'||user?.role==='master', isProposalHead: user?.role==='proposal_head'||user?.role==='master', isSVP: user?.role==='svp'||user?.role==='master', login, logout, getAllUsers, updateUserRole }), [user]);
  return <Auth.Provider value={value}>{children}</Auth.Provider>;
}
export const useAuth = () => { const c = useContext(Auth); if (!c) throw new Error('Auth missing'); return c; };
