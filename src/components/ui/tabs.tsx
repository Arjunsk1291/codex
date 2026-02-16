import { createContext, useContext, useState, type ReactNode } from 'react';
const Ctx = createContext<{v:string;set:(s:string)=>void}>({v:'',set:()=>{}});
export function Tabs({ defaultValue, children }: { defaultValue: string; children: ReactNode }) { const [v,set]=useState(defaultValue); return <Ctx.Provider value={{v,set}}>{children}</Ctx.Provider>; }
export function TabsList({ children }: { children: ReactNode }) { return <div className="flex gap-2 overflow-auto">{children}</div>; }
export function TabsTrigger({ value, children }: { value: string; children: ReactNode }) { const c=useContext(Ctx); return <button className={`px-3 py-1 rounded ${c.v===value?'bg-primary text-white':'bg-muted'}`} onClick={()=>c.set(value)}>{children}</button>; }
export function TabsContent({ value, children }: { value:string; children: ReactNode }) { const c=useContext(Ctx); return c.v===value ? <div className="mt-4">{children}</div>:null; }
