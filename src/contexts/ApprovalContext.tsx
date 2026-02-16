import { createContext, useContext, useState, type ReactNode } from 'react';

type ApprovalState = { proposalHeadApproved:boolean; proposalHeadBy?:string; proposalHeadAt?:string; svpApproved:boolean; svpBy?:string; svpAt?:string };
type ApprovalLog = { id:string; opportunityId:string; action:'proposal_head_approved'|'svp_approved'|'reverted'; performedBy:string; performedByRole:string; timestamp:string; group?:string };
const C = createContext<any>(null);
const AKEY='tender_approvals_v2'; const LKEY='approval_logs';
export function ApprovalProvider({ children }: { children: ReactNode }) {
  const [approvals, setApprovals] = useState<Record<string, ApprovalState>>(()=>JSON.parse(localStorage.getItem(AKEY)||'{}'));
  const [logs, setLogs] = useState<ApprovalLog[]>(()=>JSON.parse(localStorage.getItem(LKEY)||'[]'));
  const save = (a:any,l:any)=>{ localStorage.setItem(AKEY,JSON.stringify(a)); localStorage.setItem(LKEY,JSON.stringify(l)); };
  const push = (entry:ApprovalLog)=>{ const nl=[entry,...logs]; setLogs(nl); return nl; };
  const approveAsProposalHead = (id:string, by:string)=>{ const next={...approvals,[id]:{...(approvals[id]||{svpApproved:false,proposalHeadApproved:false}),proposalHeadApproved:true,proposalHeadBy:by,proposalHeadAt:new Date().toISOString()}}; const nl=push({id:crypto.randomUUID(),opportunityId:id,action:'proposal_head_approved',performedBy:by,performedByRole:'proposal_head',timestamp:new Date().toISOString()}); setApprovals(next); save(next,nl); };
  const approveAsSVP = (id:string, by:string, group:string)=>{ if(!approvals[id]?.proposalHeadApproved) return; const next={...approvals,[id]:{...approvals[id],svpApproved:true,svpBy:by,svpAt:new Date().toISOString()}}; const nl=push({id:crypto.randomUUID(),opportunityId:id,action:'svp_approved',performedBy:by,performedByRole:'svp',timestamp:new Date().toISOString(),group}); setApprovals(next); save(next,nl); };
  const revertApproval=(id:string,by:string,role:string)=>{ const next={...approvals}; delete next[id]; const nl=push({id:crypto.randomUUID(),opportunityId:id,action:'reverted',performedBy:by,performedByRole:role,timestamp:new Date().toISOString()}); setApprovals(next); save(next,nl); };
  const getApprovalStatus=(id:string)=> approvals[id]?.svpApproved?'fully_approved':approvals[id]?.proposalHeadApproved?'proposal_head_approved':'pending';
  const refreshApprovals=()=>{ setApprovals(JSON.parse(localStorage.getItem(AKEY)||'{}')); setLogs(JSON.parse(localStorage.getItem(LKEY)||'[]')); };
  return <C.Provider value={{ approvals, logs, approveAsProposalHead, approveAsSVP, revertApproval, getApprovalStatus, refreshApprovals }}>{children}</C.Provider>;
}
export const useApprovals=()=>{const c=useContext(C); if(!c) throw new Error('Approval missing'); return c;};
