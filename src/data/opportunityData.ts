export interface Opportunity { id:string; tenderNo:string; tenderName:string; clientName:string; status:string; group:string; internalLead:string; value:number; dateTenderReceived:string|null; dueDate?:string|null; submittedDate?:string|null; isImputed?:boolean; [k:string]:any }
export interface ImputationLog { id:string; field:string; reason:string; }
export interface DataCleaningLog { id:string; action:string; }
export const STATUS_MAPPING: Record<string,string> = { 'TO START':'TO START', WORKING:'WORKING', ONGOING:'WORKING', SUBMITTED:'SUBMITTED', AWARDED:'AWARDED', LOST:'LOST', REGRETTED:'LOST', 'HOLD/CLOSED':'ON HOLD', PREBID:'TO START', WON:'AWARDED', OPEN:'WORKING', CLOSED:'LOST' };
export const STAGE_ORDER = ['TO START','WORKING','SUBMITTED','AWARDED','LOST','ON HOLD'];
export const PROBABILITY_BY_STAGE: Record<string, number> = { 'TO START':0.2, WORKING:0.45, SUBMITTED:0.7, AWARDED:1, LOST:0, 'ON HOLD':0.1 };
export const LEAD_MAPPING: Record<string,string> = { Vishnu:'Vishnu', 'V.': 'Vishnu', Ashwin:'Ashwin', Aseeb:'Aseeb', Gayathri:'Gayathri', Shalini:'Shalini', Khalid:'Khalid', 'A.': 'Ashwin', 'G.': 'Gayathri' };
export const GROUP_CLASSIFICATIONS = ['GES','GDS','GTN','GTS'];
export const parseDateSafe = (v?:string|null) => v ? new Date(v) : null;
export function generateOpportunities(): Opportunity[] { return Array.from({length:55}).map((_,i)=>({ id:String(i+1), tenderNo:`T-${1000+i}`, tenderName:`Tender ${i+1}`, clientName:['ADNOC','PDO','ENPPI'][i%3], status:['TO START','WORKING','SUBMITTED','AWARDED','LOST'][i%5], group:GROUP_CLASSIFICATIONS[i%4], internalLead:Object.keys(LEAD_MAPPING)[i%6], value:(i+1)*50000, dateTenderReceived:new Date().toISOString(), isImputed:i%7===0 })); }
export const calculateSummaryStats = (o:Opportunity[]) => ({ total:o.length, won:o.filter(x=>x.status==='AWARDED').length, lost:o.filter(x=>x.status==='LOST').length, pipeline:o.reduce((a,b)=>a+b.value,0) });
export const getLeaderboardData = (o:Opportunity[]) => Object.entries(o.reduce((a,c)=>{a[c.internalLead]=(a[c.internalLead]||0)+c.value; return a;},{} as Record<string,number>)).map(([lead,value])=>({lead,value}));
export const getClientData = (o:Opportunity[]) => Object.entries(o.reduce((a,c)=>{a[c.clientName]=(a[c.clientName]||0)+c.value; return a;},{} as Record<string,number>)).map(([name,value])=>({name,value}));
export const calculateDataHealth = (o:Opportunity[]) => ({ score: Math.max(0, 100 - o.filter(x=>x.isImputed).length), imputed: o.filter(x=>x.isImputed).length });
