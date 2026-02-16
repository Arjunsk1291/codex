import { Shield } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useData } from '@/contexts/DataContext';
import { useCurrency } from '@/contexts/CurrencyContext';
import { Switch } from '@/components/ui/switch';

export function AdminPage() {
  const { isMaster, user } = useAuth();
  const { clearAllData, isDataCleared } = useData();
  const { currency, setCurrency } = useCurrency();
  if (!isMaster) return <Card><CardContent className="p-6">Access Denied</CardContent></Card>;
  return <div className="space-y-4"><div className="flex justify-between"><h2 className="text-2xl font-semibold flex items-center gap-2"><Shield className="text-primary"/>Master Control Panel</h2><div>{user?.displayName} ({user?.role})</div></div><div className="flex items-center gap-2">USD/AED <Switch checked={currency==='AED'} onCheckedChange={(v)=>setCurrency(v?'AED':'USD')} /></div><Tabs defaultValue="sheets"><TabsList>{['sheets','mapping','sharepoint','data','access','roles','logs','errors','health','actions','settings'].map((t)=><TabsTrigger key={t} value={t}>{t}</TabsTrigger>)}</TabsList><TabsContent value="sheets"><Card><CardHeader><CardTitle>Connected to Google Sheets</CardTitle></CardHeader><CardContent>Sync and mapping controls.</CardContent></Card></TabsContent><TabsContent value="data"><Card><CardHeader><CardTitle>Data Management</CardTitle></CardHeader><CardContent><button className="underline" onClick={clearAllData}>Clear All Data</button>{isDataCleared && <p className="text-warning">Data cleared.</p>}</CardContent></Card></TabsContent><TabsContent value="roles"><Card><CardHeader><CardTitle>User Roles Management</CardTitle></CardHeader><CardContent>Master can change roles from Access tab.</CardContent></Card></TabsContent><TabsContent value="logs"><Card><CardContent className="p-4">Approval logs available in local storage.</CardContent></Card></TabsContent></Tabs></div>;
}
