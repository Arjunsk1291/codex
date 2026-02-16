export function Progress({ value }: { value: number }) {
  return <div className="h-2 w-full rounded bg-muted"><div className="h-2 rounded bg-primary" style={{ width: `${Math.max(0, Math.min(value, 100))}%` }} /></div>;
}
