export function Switch({ checked, onCheckedChange }: { checked: boolean; onCheckedChange: (v: boolean) => void }) {
  return <button onClick={() => onCheckedChange(!checked)} className={`h-6 w-11 rounded-full p-1 ${checked ? 'bg-primary' : 'bg-muted'}`}><span className={`block h-4 w-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-5' : ''}`} /></button>;
}
