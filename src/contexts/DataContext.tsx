import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { buildFunnelData, calculateKPIStats, clientLeaderboard, convertToOpportunityFormat, fetchGoogleSheetsData, submissionNearTenders, type TenderData } from '@/services/dataCollection';

const C = createContext<any>(null);
export function DataProvider({ children }: { children: ReactNode }) {
  const [tenders, setTenders] = useState<TenderData[]>([]); const [isLoading,setLoading]=useState(true); const [error,setError]=useState<string|undefined>(); const [isDataCleared,setCleared]=useState(false);
  const load = async()=>{ setLoading(true); setError(undefined); try{ const d=await fetchGoogleSheetsData(); setTenders(d);}catch{ setError('Failed to load'); } finally{ setLoading(false);} };
  useEffect(()=>{ void load(); },[]);
  const clearAllData=()=>{ setTenders([]); setCleared(true); localStorage.removeItem('approvals'); localStorage.removeItem('syncLogs'); };
  return <C.Provider value={{ tenders, opportunities: convertToOpportunityFormat(tenders), kpiStats: calculateKPIStats(tenders), funnelData: buildFunnelData(tenders), clientData: clientLeaderboard(tenders), submissionNearTenders: submissionNearTenders(tenders), isLoading, error, refreshData: load, clearAllData, isDataCleared }}>{children}</C.Provider>;
}
export const useData=()=>{const c=useContext(C); if(!c) throw new Error('Data missing'); return c;};
