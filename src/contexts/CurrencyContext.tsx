import { createContext, useContext, useState, type ReactNode } from 'react';
import aedSymbolUrl from '@/assets/aed-symbol.svg';

type Currency = 'USD' | 'AED';
const C = createContext<{currency:Currency;setCurrency:(c:Currency)=>void;formatCurrency:(v:number)=>string;convertValue:(v:number)=>number;aedSymbolUrl:string;}|null>(null);
export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(() => (localStorage.getItem('currency') as Currency) || 'USD');
  const setCurrency = (c: Currency) => { setCurrencyState(c); localStorage.setItem('currency', c); };
  const convertValue = (v:number) => currency === 'AED' ? v*3.67 : v;
  const formatCurrency = (v:number) => `${currency==='AED'?'AED ':'$'}${convertValue(v).toLocaleString(undefined,{maximumFractionDigits:0})}`;
  return <C.Provider value={{ currency, setCurrency, formatCurrency, convertValue, aedSymbolUrl }}>{children}</C.Provider>;
}
export const useCurrency = () => { const c=useContext(C); if(!c) throw new Error('Currency missing'); return c; };
