import { Activity, AlertTriangle, Clock, FileCheck, PlayCircle, Target, Trophy, XCircle, ThumbsDown } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useCurrency } from '@/contexts/CurrencyContext';
import aedSymbol from '@/assets/aed-symbol.svg';

interface KPICardsProps { stats: any; onKPIClick?: (kpiType: 'active' | 'awarded' | 'lost' | 'regretted' | 'working' | 'tostart' | 'ongoing' | 'submission') => void; }

export function KPICards({ stats, onKPIClick }: KPICardsProps) {
  const { currency, convertValue } = useCurrency();
  const fmt = (v:number)=>{ const n=convertValue(v); if(n>=1_000_000) return `${(n/1_000_000).toFixed(1)}M`; if(n>=1_000) return `${(n/1_000).toFixed(0)}K`; return `${n.toFixed(0)}`; };
  const Money = ({ v }: { v: number }) => <span className="inline-flex items-center gap-1">{currency==='AED'?<img src={aedSymbol} className="h-4 w-4 dark:invert" alt="AED"/>:'$'}{fmt(v)}</span>;

  const kpis = [
    { label:'Active Tenders', count: stats.totalActive, Icon:Target, tone:'primary', type:'active' as const },
    { label:'Total Active Value', value: stats.totalPipelineValue, Icon:Target, tone:'info', type:'active' as const },
    { label:'Awarded', count: stats.awardedCount, value: stats.awardedValue, Icon:Trophy, tone:'success', type:'awarded' as const },
    { label:'Lost', count: stats.lostCount, value: stats.lostValue, Icon:XCircle, tone:'destructive', type:'lost' as const },
    { label:'Regretted', count: stats.regrettedCount, value: stats.regrettedValue, Icon:ThumbsDown, tone:'muted-foreground', type:'regretted' as const },
    { label:'Working', count: stats.workingCount, value: stats.workingValue, Icon:Activity, tone:'warning', type:'working' as const },
    { label:'To Start', count: stats.toStartCount, value: stats.toStartValue, Icon:PlayCircle, tone:'info', type:'tostart' as const },
    { label:'Ongoing', count: stats.ongoingCount, value: stats.ongoingValue, Icon:FileCheck, tone:'pending', type:'ongoing' as const },
    { label:'Submission Near', count: stats.submissionNearCount, Icon:Clock, tone:'destructive', type:'submission' as const },
  ];

  return <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-9 gap-3">{kpis.map((k, i)=><Card key={k.label} onClick={()=>onKPIClick?.(k.type)} className={`kpi-card p-3 bg-gradient-to-b from-card to-muted/20 border animate-fade-in ${onKPIClick?'cursor-pointer hover:shadow-lg hover:ring-2 hover:ring-primary/30':''}`} style={{animationDelay:`${i*45}ms`}}>
    <div className="flex flex-col gap-2">
      <div className={`h-8 w-8 rounded-full flex items-center justify-center bg-${k.tone}/15`}><k.Icon className={`h-4 w-4 text-${k.tone}`} /></div>
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{k.label}</p>
      <div className="font-bold text-base text-foreground">{k.value!==undefined?<div className="flex flex-col"><span>{k.count ?? 0}</span><span className="text-xs text-muted-foreground"><Money v={k.value} /></span></div>:k.count}</div>
    </div>
  </Card>)}</div>;
}
