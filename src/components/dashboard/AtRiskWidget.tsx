import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Clock } from 'lucide-react';

export function AtRiskWidget({ data, onSelectOpportunity }: { data: any[]; onSelectOpportunity?: (o:any)=>void }) {
  return <Card><CardHeader className="pb-2"><CardTitle className="text-lg flex items-center gap-2"><Clock className="h-5 w-5 text-pending" />Submission Within a Week</CardTitle></CardHeader><CardContent className="space-y-2 max-h-[280px] overflow-auto scrollbar-thin">{data.length===0?<p className="text-sm text-muted-foreground text-center py-4">No tenders due within 7 days</p>:data.map((item)=>{ const days=item.rfpReceivedDate?Math.max(0,Math.ceil((new Date(item.rfpReceivedDate).getTime()+7*86400000-Date.now())/86400000)):0; const urgent=days<=2; return <div key={item.id} onClick={()=>onSelectOpportunity?.(item)} className={`flex justify-between items-center p-2 rounded-lg ${urgent?'bg-destructive/10':'bg-muted/50'} ${onSelectOpportunity?'cursor-pointer':''}`}><div><p className="text-sm font-medium">{item.client}</p><p className="text-xs text-muted-foreground">{item.lead} • {item.refNo}</p></div>{urgent?<Badge className="bg-destructive text-white"><AlertTriangle className="h-3 w-3 mr-1" />{days}d</Badge>:<Badge>{days}d</Badge>}</div>;})}</CardContent></Card>;
}
