import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Building2 } from 'lucide-react';
import { useCurrency } from '@/contexts/CurrencyContext';

export function ClientLeaderboard({ data, onClientClick }: { data: { name: string; count: number; value: number }[]; onClientClick?: (name:string)=>void }) {
  const { formatCurrency } = useCurrency();
  const top = data.slice(0,8); const max=Math.max(...top.map((x)=>x.value),1);
  return <Card><CardHeader className="pb-2"><CardTitle className="text-lg flex items-center gap-2"><Building2 className="h-5 w-5 text-primary"/>Top Clients by Value</CardTitle></CardHeader><CardContent className="space-y-3">{top.map((c,i)=><div key={c.name} onClick={()=>onClientClick?.(c.name)} className={`space-y-1 p-2 -mx-2 rounded ${onClientClick?'cursor-pointer hover:bg-muted':''}`}><div className="flex justify-between"><div className="text-sm"><span className="text-xs mr-2 text-muted-foreground">#{i+1}</span>{c.name}</div><div className="text-xs"><span className="mr-2 text-muted-foreground">{c.count}</span><span className="font-semibold">{formatCurrency(c.value)}</span></div></div><Progress value={(c.value/max)*100} /></div>)}</CardContent></Card>;
}
