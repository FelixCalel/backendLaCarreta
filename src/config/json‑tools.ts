import JSON5 from 'json5';
import { ListaMaterialesRow } from '../domain/interfaces/iServices/iItems';

export function escapeInnerQuotes(bad: string): string {
    let out = '', inStr = false;

    for (let i = 0; i < bad.length; i++) {
        const ch = bad[i];
        const next = bad[i + 1];

        if (ch === '"') {
            if (!inStr) {
                inStr = true; out += ch; continue;
            }

            if (next === ',' || next === '}' || next === ']' || next === ':') {
                inStr = false; out += ch; continue;
            }

            out += '\\"'; continue;
        }
        out += ch;
    }
    return out;
}



export function safeParseListaMateriales(raw: string) {
    try { return JSON.parse(raw); } catch { }
    try { return JSON5.parse(raw); } catch { }

    const cleaned = escapeInnerQuotes(raw);
    return JSON.parse(cleaned);
}

export function asSqlList(wh: string | string[]) {
    const arr = Array.isArray(wh) ? wh : wh.split(',').map(s => s.trim());
    // “‘CA-0300','CA-0100'”
    return arr.map(c => `'${c}'`).join(',');
}