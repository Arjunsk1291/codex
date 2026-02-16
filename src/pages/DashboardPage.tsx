import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useData } from '@/contexts/DataContext';
import { KPICards } from '@/components/dashboard/KPICards';
import { OpportunitiesTable } from '@/components/dashboard/OpportunitiesTable';
import { FunnelChart } from '@/components/dashboard/FunnelChart';
import { AtRiskWidget } from '@/components/dashboard/AtRiskWidget';
import { ClientLeaderboard } from '@/components/dashboard/ClientLeaderboard';
import * as XLSX from 'xlsx';
import { useApprovals } from '@/contexts/ApprovalContext';
import { useCurrency } from '@/contexts/CurrencyContext';

export function DashboardPage() {
  const d = useData(); const { getApprovalStatus } = useApprovals(); const { convertValue, currency } = useCurrency();
  const exportExcel = () => { const rows=d.tenders.map((t:any)=>({ 'Ref No':t.refNo, 'Tender Name':t.tenderName, Client:t.client, Type:t.tenderType, Lead:t.lead, Value:convertValue(t.value), 'RFP Received':t.rfpReceivedDate, 'AVENIR STATUS':t.avenirStatus, 'TENDER RESULT':t.tenderResult, 'Submission Near':t.isSubmissionNear?'Yes':'No', 'Approval Status':getApprovalStatus(t.id), 'Tender Status Remark':t.tenderStatusRemark, 'Remarks/Reason':t.remarksReason })); const ws=XLSX.utils.json_to_sheet(rows); const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,'Tenders'); XLSX.writeFile(wb,`tenders-${new Date().toISOString().slice(0,10)}-${currency}.xlsx`); };
  if (d.isLoading) return <p>Loading...</p>; if (d.error) return <p className="text-destructive">{d.error}</p>;
  return <div className="space-y-4"><div className="flex justify-between items-center"><div><h2 className="text-2xl font-semibold">Dashboard</h2><p className="text-sm text-muted-foreground">{d.tenders.length} tenders tracked</p></div><div className="flex gap-2"><Button onClick={()=>d.refreshData()}><RefreshCw className="h-4 w-4"/>Refresh Data</Button><Button onClick={exportExcel}>Export Excel</Button></div></div><KPICards stats={d.kpiStats} /><OpportunitiesTable data={d.tenders} /><div className="grid lg:grid-cols-3 gap-4"><FunnelChart data={d.funnelData} onStageClick={(stage)=>window.location.href=`/status/${stage.toLowerCase().replace(/\s+/g,'-')}`} /><AtRiskWidget data={d.submissionNearTenders} /><ClientLeaderboard data={d.clientData} /></div></div>;
}
