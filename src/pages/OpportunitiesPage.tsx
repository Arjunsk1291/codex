import { OpportunitiesTable } from '@/components/dashboard/OpportunitiesTable';
import { useData } from '@/contexts/DataContext';
import { useParams } from 'react-router-dom';
export function OpportunitiesPage() { const { status } = useParams(); const d = useData(); return <div><h2 className="text-xl font-semibold mb-3">{status ? `Status: ${status}` : 'All Tenders'}</h2><OpportunitiesTable data={d.tenders} statusFilter={status?.replace('-', ' ')} /></div>; }
