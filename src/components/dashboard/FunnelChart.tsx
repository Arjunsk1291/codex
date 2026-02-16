import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCurrency } from '@/contexts/CurrencyContext';

export function FunnelChart({ data, onStageClick }: { data: { stage: string; count: number; value: number; conversionRate: number }[]; onStageClick?: (stage: string) => void }) {
  const max = Math.max(...data.map((d) => d.count), 1);
  const { formatCurrency } = useCurrency();
  const colorByStage: Record<string, string> = { 'TO START':'bg-info', WORKING:'bg-warning', SUBMITTED:'bg-pending', AWARDED:'bg-success' };
  return <Card><CardHeader className="pb-2"><CardTitle className="text-lg">Pipeline Funnel</CardTitle></CardHeader><CardContent className="space-y-3">{data.map((d, i)=><button key={d.stage} onClick={()=>onStageClick?.(d.stage)} className="w-full text-left group"><div className="flex justify-between mb-1"><span className="font-medium text-sm group-hover:text-primary">{d.stage}</span><span className="text-xs text-muted-foreground">{d.count} • {formatCurrency(d.value)} {i>0 && `• ${d.conversionRate}%`}</span></div><div className="h-8 rounded-lg bg-muted overflow-hidden ring-1 ring-transparent group-hover:ring-primary/40"><div className={`${colorByStage[d.stage]||'bg-primary'} h-full flex items-center justify-end pr-2 text-white text-xs font-semibold transition-all`} style={{width:`${Math.max((d.count/max)*100, 6)}%`}}>{d.count}</div></div></button>)}</CardContent></Card>;
}
