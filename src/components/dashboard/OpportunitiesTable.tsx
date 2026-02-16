import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useApprovals } from '@/contexts/ApprovalContext';
import { useAuth } from '@/contexts/AuthContext';

export function OpportunitiesTable({ data, statusFilter }: { data: any[]; statusFilter?: string }) {
  const [q, setQ] = useState('');
  const { approveAsProposalHead, approveAsSVP, getApprovalStatus, revertApproval } = useApprovals();
  const { user, isProposalHead, isSVP, isMaster } = useAuth();
  const rows = useMemo(() => data.filter((d) => (!statusFilter || (d.avenirStatus || d.tenderResult).toUpperCase().includes(statusFilter.toUpperCase())) && [d.refNo,d.client,d.tenderName].join(' ').toLowerCase().includes(q.toLowerCase())).slice(0,50), [data, statusFilter, q]);
  return <Card><CardHeader><CardTitle>Tenders Table</CardTitle><Input placeholder="Search" value={q} onChange={(e)=>setQ(e.target.value)} /></CardHeader><CardContent className="overflow-auto max-h-[400px]"><table className="w-full text-sm"><thead className="sticky top-0 bg-card"><tr><th>Ref</th><th>Client</th><th>Lead</th><th>Status</th><th>Approval</th></tr></thead><tbody>{rows.map((r)=>{ const st=getApprovalStatus(r.id); const svpAllowed=isSVP && (user?.assignedGroup===r.groupClassification || user?.role==='master'); return <tr key={r.id} className="border-b"><td>{r.refNo}</td><td>{r.client}</td><td>{r.lead}</td><td><Badge>{r.avenirStatus||r.tenderResult}</Badge></td><td className="py-2">{st==='pending' && (isProposalHead ? <Button onClick={()=>approveAsProposalHead(r.id,user?.displayName||'')} className="h-7">PH Approve</Button> : <Badge>Pending PH</Badge>)}{st==='proposal_head_approved' && <div className="flex gap-1"> <Badge>PH ✓</Badge> {svpAllowed ? <Button onClick={()=>approveAsSVP(r.id,user?.displayName||'',user?.assignedGroup||'')} className="h-7">SVP Approve</Button> : <Badge>Awaiting SVP</Badge>} </div>}{st==='fully_approved' && <Badge className="bg-success text-white">Fully Approved</Badge>}{isMaster && st!=='pending' && <button className="ml-2 underline text-xs" onClick={()=>revertApproval(r.id,user?.displayName||'',user?.role||'master')}>Revert</button>}</td></tr>; })}</tbody></table></CardContent></Card>;
}
