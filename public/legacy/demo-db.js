/* Demo database.
   This copy of the app has no server. This file answers the same calls the Supabase client would
   (from, select, insert, update, delete, upsert, filters) and keeps the rows in the visitor's own browser.
   All rows are invented. They are dated up to today, and are made afresh at the start of each month.
   To start over: localStorage.removeItem('billing_demo_v1') */
(() => {
    const KEY = 'billing_demo_v1';
    const UNIQUE = { bills: 'bill_number', inventory: 'item_name' };
    const pad = n => String(n).padStart(2, '0');
    const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const thisMonth = () => iso(new Date()).slice(0, 7);
    const uid = () => 'demo-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
    let memory = null; // used only if the browser blocks storage

    function sampleData() {
        let s = 20260401; // fixed start, so every visitor sees the same kind of data
        const rand = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
        const between = (a, b) => a + Math.floor(rand() * (b - a + 1));
        const pick = list => list[between(0, list.length - 1)];
        const today = new Date(), bills = [], payments = [], dates = [];

        for (let back = 6; back >= 0; back--) {
            const first = new Date(today.getFullYear(), today.getMonth() - back, 1);
            const last = back ? new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate() : today.getDate();
            for (let i = 0, n = between(8, 13); i < n; i++) dates.push(new Date(first.getFullYear(), first.getMonth(), between(1, last), 11));
        }
        dates.sort((a, b) => a - b);

        dates.forEach((date, i) => {
            const number = 101 + i, buyer = pick(BUYERS_DATABASE), items = [], used = new Set();
            for (let k = 0, n = between(1, 5); k < n; k++) {
                const p = pick(PRODUCTS_DATABASE); if (used.has(p.name)) continue; used.add(p.name);
                const rate = buyer.custom_prices[p.name] || p.price;
                const qty = rate < 10 ? between(5, 20) * 100 : rate < 100 ? between(2, 10) * 10 : between(2, 20);
                items.push({ desc: p.name, hsn: p.hsn, qty, unit: 'nos.', rate, gst: p.gst, amount: qty * rate, cost_price: p.cost_price });
            }
            const subtotal = items.reduce((t, x) => t + x.amount, 0), half = items.reduce((t, x) => t + x.amount * x.gst / 200, 0);
            const fy = date.getMonth() >= 3 ? date.getFullYear() : date.getFullYear() - 1;
            const total = Math.round(subtotal + 2 * half);
            bills.push({
                id: 'demo-bill-' + number, bill_number: number, invoice_no: `${number}/${pad(fy % 100)}-${pad((fy + 1) % 100)}`,
                buyer_name: buyer.name, buyer_address: buyer.address, buyer_gstin: buyer.gst || null, items,
                subtotal: +subtotal.toFixed(2), cgst: +half.toFixed(2), sgst: +half.toFixed(2), total,
                pdf_url: null, created_at: new Date(+date + i * 1000).toISOString(), invoice_date: iso(date), dc_no: null, ref_no: null, ref_date: null,
            });
            const age = (today - date) / 864e5;
            if (rand() < (age > 60 ? .92 : age > 25 ? .55 : .15)) {
                const paid = new Date(Math.min(+date + between(1, 30) * 864e5, +today));
                payments.push({ id: 'demo-pay-' + number, buyer_name: buyer.name, amount_received: rand() < .12 ? Math.round(total / 200) * 100 || total : total, date_received: iso(paid), notes: `Bill #${number}`, created_at: paid.toISOString() });
            }
        });
        // One balance carried over from before the app, as the Payments page allows
        bills.push({
            id: 'demo-bill-old', bill_number: -1, invoice_no: null, buyer_name: BUYERS_DATABASE[0].name, buyer_address: null, buyer_gstin: null, items: [],
            subtotal: 4500, cgst: 0, sgst: 0, total: 4500, pdf_url: null, created_at: new Date(+dates[0] - 864e5).toISOString(), invoice_date: null, dc_no: null, ref_no: null, ref_date: null,
        });
        const inventory = PRODUCTS_DATABASE.map(p => ({ item_name: p.name, quantity: between(0, 80), hsn: p.hsn, updated_at: today.toISOString() }));
        return { month: thisMonth(), bills, payments, inventory };
    }

    function load() {
        let db = memory;
        try { db = JSON.parse(localStorage.getItem(KEY)) || memory; } catch (_) { }
        if (!db || db.month !== thisMonth()) { db = sampleData(); store(db); }
        return db;
    }
    function store(db) { memory = db; try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (_) { } }

    const same = (a, b) => (a !== null && typeof a === 'object' ? JSON.stringify(a) : String(a)) === String(b);
    const less = (a, b) => typeof a === 'number' && typeof b === 'number' ? a - b : String(a) < String(b) ? -1 : String(a) > String(b) ? 1 : 0;

    class Query {
        constructor(table) { this.table = table; this.action = 'select'; this.tests = []; this.sorts = []; }
        select() { this.wantsRows = true; return this; }
        insert(rows) { this.action = 'insert'; this.rows = [].concat(rows); return this; }
        update(change) { this.action = 'update'; this.change = change; return this; }
        upsert(rows, { onConflict = 'id' } = {}) { this.action = 'upsert'; this.rows = [].concat(rows); this.conflict = onConflict; return this; }
        delete() { this.action = 'delete'; return this; }
        eq(col, v) { this.tests.push(r => same(r[col], v)); return this; }
        gt(col, v) { this.tests.push(r => r[col] > v); return this; }
        lt(col, v) { this.tests.push(r => r[col] < v); return this; }
        in(col, list) { this.tests.push(r => list.includes(r[col])); return this; }
        not(col, op, v) {
            if (op !== 'eq') throw new Error(`The demo database does not support not.${op}`);
            this.tests.push(r => !same(r[col], v)); return this;
        }
        order(col, { ascending = true } = {}) { this.sorts.push([col, ascending ? 1 : -1]); return this; }
        limit(n) { this.max = n; return this; }
        single() { this.one = true; return this; }
        then(done, failed) { return Promise.resolve().then(() => this.run()).then(done, failed); }

        run() {
            const db = load(), rows = db[this.table] || (db[this.table] = []), hit = r => this.tests.every(t => t(r));
            const fail = (code, message) => ({ data: null, error: { code, message } });
            const taken = (v, self) => { const k = UNIQUE[this.table]; return k && v[k] !== undefined && rows.some(r => r !== self && r[k] === v[k]); };
            const fresh = r => ({ id: uid(), created_at: new Date().toISOString(), ...r });
            let out;
            if (this.action === 'select') out = rows.filter(hit);
            else if (this.action === 'insert') {
                if (this.rows.some(r => taken(r))) return fail('23505', 'duplicate key value violates unique constraint');
                rows.push(...(out = this.rows.map(fresh)));
            } else if (this.action === 'update') {
                out = rows.filter(hit);
                if (out.some(r => taken(this.change, r))) return fail('23505', 'duplicate key value violates unique constraint');
                out.forEach(r => Object.assign(r, this.change));
            } else if (this.action === 'upsert') {
                out = this.rows.map(r => { const old = rows.find(x => x[this.conflict] === r[this.conflict]); if (old) return Object.assign(old, r); const n = fresh(r); rows.push(n); return n; });
            } else { out = rows.filter(hit); db[this.table] = rows.filter(r => !hit(r)); }
            if (this.action !== 'select') { store(db); if (!this.wantsRows) return { data: null, error: null }; }

            out = JSON.parse(JSON.stringify(out));
            if (this.sorts.length) out.sort((a, b) => {
                for (const [col, way] of this.sorts) {
                    const x = a[col], y = b[col], d = x == null || y == null ? (x == null) - (y == null) : less(x, y); // empty values sort highest, as in Postgres
                    if (d) return d * way;
                }
                return 0;
            });
            if (this.max !== undefined) out = out.slice(0, this.max);
            if (this.one) return out.length === 1 ? { data: out[0], error: null } : fail('PGRST116', 'Expected exactly one row');
            return { data: out, error: null };
        }
    }

    const quiet = { on: () => quiet, subscribe: () => quiet }; // no live updates in the demo
    const client = { from: table => new Query(table), channel: () => quiet };
    window.getSupabaseClient = () => client;
})();
