// Reads the few numbers shown on the home tiles. It only reads: nothing here can save or change a record.
// The amount to collect follows the same rules as the Payments page.

type Bill = { bill_number: number; buyer_name: string | null; total: number | string | null; invoice_date: string | null };
type Payment = { buyer_name: string | null; amount_received: number | string | null };

export type HomeNumbers = { next: number; toCollect: number; monthBills: number; monthSales: number; gstBills: number };

type Result = { data: unknown[] | null; error: { message: string } | null };
interface Query extends PromiseLike<Result> {
  select(columns: string): Query;
  not(column: string, operator: string, value: string): Query;
}

declare global {
  interface Window { getSupabaseClient(): { from(table: string): Query } }
}

async function read<T>(query: Query): Promise<T[]> {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data || []) as T[];
}

const num = (v: number | string | null) => parseFloat(String(v ?? 0)) || 0;
const nameKey = (s: string | null) => (s || 'Unknown Buyer').replace(/\s+/g, ' ').trim();

function amountToCollect(bills: Bill[], payments: Payment[]) {
  const billed = new Map<string, number>();
  const received = new Map<string, number>();
  for (const b of bills) billed.set(nameKey(b.buyer_name), (billed.get(nameKey(b.buyer_name)) || 0) + num(b.total));
  for (const p of payments) {
    const raw = nameKey(p.buyer_name);
    const match = billed.has(raw) ? raw : [...billed.keys()].find((k) => k.toLowerCase() === raw.toLowerCase()) || raw;
    received.set(match, (received.get(match) || 0) + num(p.amount_received));
  }
  let total = 0;
  for (const [name, amount] of billed) total += Math.max(0, amount - (received.get(name) || 0));
  return total;
}

export async function loadHomeNumbers(today = new Date()): Promise<HomeNumbers> {
  const fields = 'bill_number,buyer_name,total,invoice_date';
  const db = window.getSupabaseClient();
  const [all, withItems, payments] = await Promise.all([
    read<Bill>(db.from('bills').select(fields)),
    read<Bill>(db.from('bills').select(fields).not('items', 'eq', '[]')),
    read<Payment>(db.from('payments').select('buyer_name,amount_received')),
  ]);
  const month = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  const inMonth = (b: Bill) => (b.invoice_date || '').startsWith(month);
  const mine = withItems.filter(inMonth);
  const highest = withItems.reduce((m, b) => Math.max(m, b.bill_number), 0);
  return {
    next: highest + 1,
    toCollect: amountToCollect(all, payments),
    monthBills: mine.length,
    monthSales: mine.reduce((s, b) => s + num(b.total), 0),
    gstBills: all.filter(inMonth).length,
  };
}
