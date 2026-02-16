import { addDays, isWithinInterval, parse, startOfDay } from 'date-fns';

export interface TenderData {
  id: string; refNo: string; tenderType: string; client: string; tenderName: string; rfpReceivedDate: string | null;
  lead: string; value: number; avenirStatus: string; tenderResult: string; tenderStatusRemark: string; remarksReason: string;
  isSubmissionNear: boolean; year: string; rawDateReceived: string; groupClassification: string;
}

const API_KEY = 'AIzaSyCrcexNBXPTaclKhCzkONVwCngRij837j0';
const SPREADSHEET_ID = '1DrnoJDytUd3_2uL5C3yyHT4yX4kleonTXaxiLgPCYK4';
const SHEET_NAME = 'MASTER TENDER LIST AVENIR';

const norm = (s = '') => s.trim().toUpperCase();
const status = (t: TenderData) => norm(t.avenirStatus || t.tenderResult);

function parseDate(raw: string, year?: string) {
  const y = Number(year) || new Date().getFullYear();
  const d = raw?.trim(); if (!d) return null;
  const fmts = ['d-MMM','d MMM','MMM d','d/MM','dd/MM'];
  for (const f of fmts) {
    const parsed = parse(`${d} ${y}`, `${f} yyyy`, new Date());
    if (!Number.isNaN(parsed.getTime())) return parsed.toISOString();
  }
  return null;
}

export async function fetchGoogleSheetsData(): Promise<TenderData[]> {
  try {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${encodeURIComponent(SHEET_NAME)}?key=${API_KEY}`;
    const res = await fetch(url); const json = await res.json();
    const rows: string[][] = json.values ?? [];
    if (rows.length < 4) return generateMockData();
    const headers = rows[2].map((h) => norm(h));
    const idx = (keys: string[]) => headers.findIndex((h) => keys.some((k) => h.includes(k)));
    const m = {
      refNo: idx(['TENDER NO','REF NO']), tenderType: idx(['TENDER TYPE','TYPE']), client: idx(['CLIENT']),
      tenderName: idx(['TENDER NAME','DESCRIPTION']), year: idx(['YEAR']), dateReceived: idx(['DATE TENDER RECD','DATE RECEIVED']),
      lead: idx(['LEAD','INTERNAL LEAD']), value: idx(['TENDER VALUE','VALUE']), avenirStatus: idx(['AVENIR STATUS']),
      tenderResult: idx(['TENDER RESULT']), tenderStatusRemark: idx(['TENDER STATUS']), remarksReason: idx(['REMARKS','REASON']),
      group: idx(['GDS','GES','GROUP']),
    };
    const parsed = rows.slice(3).map((r, i) => {
      const avenirStatus = r[m.avenirStatus] ?? ''; let tenderResult = r[m.tenderResult] ?? '';
      if (norm(avenirStatus) === norm(tenderResult)) tenderResult = '';
      const dateIso = parseDate(r[m.dateReceived] ?? '', r[m.year]);
      const near = !!dateIso && isWithinInterval(startOfDay(new Date()), { start: startOfDay(new Date(dateIso)), end: startOfDay(addDays(new Date(dateIso), 7)) });
      return { id: `${i + 1}`, refNo: r[m.refNo] ?? '', tenderType: r[m.tenderType] ?? '', client: r[m.client] ?? '', tenderName: r[m.tenderName] ?? '', rfpReceivedDate: dateIso, lead: r[m.lead] ?? '', value: Number((r[m.value] ?? '0').replace(/[,$]/g, '')) || 0, avenirStatus, tenderResult, tenderStatusRemark: r[m.tenderStatusRemark] ?? '', remarksReason: r[m.remarksReason] ?? '', isSubmissionNear: near, year: r[m.year] ?? '', rawDateReceived: r[m.dateReceived] ?? '', groupClassification: r[m.group] ?? 'GES' };
    }).filter((r) => r.refNo || r.tenderName);
    return parsed.length ? parsed : generateMockData();
  } catch {
    return generateMockData();
  }
}

export function calculateKPIStats(tenders: TenderData[]) {
  const inSet = (s: string, arr: string[]) => arr.includes(norm(s));
  const awarded = tenders.filter((t) => inSet(status(t), ['AWARDED']));
  const lost = tenders.filter((t) => inSet(status(t), ['LOST']));
  const regretted = tenders.filter((t) => inSet(status(t), ['REGRETTED']));
  const working = tenders.filter((t) => inSet(status(t), ['WORKING', 'ONGOING']));
  const toStart = tenders.filter((t) => inSet(status(t), ['TO START', 'PRE-BID']));
  const ongoing = tenders.filter((t) => norm(t.tenderResult) === 'ONGOING');
  const active = tenders.filter((t) => inSet(status(t), ['WORKING','ONGOING','SUBMITTED','AWARDED']));
  return {
    totalActive: active.length,totalPipelineValue: awarded.reduce((a,b)=>a+b.value,0),awardedCount: awarded.length,awardedValue: awarded.reduce((a,b)=>a+b.value,0),
    lostCount: lost.length,lostValue: lost.reduce((a,b)=>a+b.value,0),regrettedCount: regretted.length,regrettedValue: regretted.reduce((a,b)=>a+b.value,0),
    workingCount: working.length,workingValue: working.reduce((a,b)=>a+b.value,0),toStartCount: toStart.length,toStartValue: toStart.reduce((a,b)=>a+b.value,0),ongoingCount: ongoing.length,ongoingValue: ongoing.reduce((a,b)=>a+b.value,0),submissionNearCount: tenders.filter((t)=>t.isSubmissionNear).length,
  };
}

export const buildFunnelData = (t: TenderData[]) => ['TO START','WORKING','SUBMITTED','AWARDED'].map((stage, i, arr) => {
  const stageRows = t.filter((x) => status(x) === stage);
  const prev = i === 0 ? stageRows.length : t.filter((x) => status(x) === arr[i-1]).length;
  return { stage, count: stageRows.length, value: stageRows.reduce((a,b)=>a+b.value,0), conversionRate: prev ? Number(((stageRows.length/prev)*100).toFixed(1)) : 100 };
});

export const clientLeaderboard = (t: TenderData[]) => Object.values(t.reduce((a, c) => { a[c.client] = a[c.client] || { name: c.client, count: 0, value: 0 }; a[c.client].count += 1; a[c.client].value += c.value; return a; }, {} as Record<string,{name:string;count:number;value:number}>)).sort((a,b)=>b.value-a.value).slice(0,10);
export const submissionNearTenders = (t:TenderData[]) => t.filter((x)=>x.isSubmissionNear).sort((a,b)=>new Date(a.rfpReceivedDate||0).getTime()-new Date(b.rfpReceivedDate||0).getTime()).slice(0,8);

export interface Opportunity { id:string; tenderNo:string; tenderName:string; clientName:string; status:string; group:string; internalLead:string; value:number; dateTenderReceived:string|null; }
export const convertToOpportunityFormat = (t:TenderData[]): Opportunity[] => t.map((x)=>({id:x.id,tenderNo:x.refNo,tenderName:x.tenderName,clientName:x.client,status:x.avenirStatus||x.tenderResult,group:x.groupClassification,internalLead:x.lead,value:x.value,dateTenderReceived:x.rfpReceivedDate}));

function generateMockData(): TenderData[] {
  const statuses = ['WORKING','SUBMITTED','AWARDED','TO START','HOLD/CLOSED','REGRETTED'];
  const groups = ['GES','GDS','GTN','GTS']; const clients=['ADNOC','GALFAR','ENPPI','PDO','ARAMCO']; const leads=['Vishnu','Ashwin','Aseeb','Gayathri','Shalini','Khalid']; const types=['EOI','Tender','RFQ','RFP'];
  return Array.from({ length: 40 }).map((_, i) => {
    const d = addDays(new Date(), -i);
    const s = statuses[i % statuses.length];
    return { id: `${i+1}`, refNo: `TND-${1000+i}`, tenderType: types[i%types.length], client: clients[i%clients.length], tenderName: `Opportunity ${i+1}`, rfpReceivedDate: d.toISOString(), lead: leads[i%leads.length], value: (i+1)*100000, avenirStatus: s, tenderResult: '', tenderStatusRemark: 'Mock status', remarksReason: 'Fallback mode', isSubmissionNear: i<8, year: `${d.getFullYear()}`, rawDateReceived: '', groupClassification: groups[i%groups.length] };
  });
}
