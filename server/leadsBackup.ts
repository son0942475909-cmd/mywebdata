import fs from 'node:fs';
import path from 'node:path';

export interface BackupLeadRecord {
  id: string;
  fullName: string;
  phone: string;
  source: string;
  interest: string;
  assignee: string;
  createdAt: string;
}

export interface LeadSubmissionInput {
  id?: string;
  fullName?: unknown;
  phone?: unknown;
  interest?: unknown;
  source?: unknown;
  assignee?: unknown;
  honeypot?: unknown;
}

export interface LeadSubmissionResult {
  ok: boolean;
  status: 200 | 400 | 429;
  silentDrop?: boolean;
  error?: string;
  lead?: BackupLeadRecord;
}

const PHONE_REGEX = /^[0-9+\s().-]{9,20}$/;
const ALLOWED_SOURCES = new Set([
  'Web dự án',
  'Facebook',
  'Zalo',
  'Hotline',
  'Giới thiệu',
  'Sự kiện',
  'Đối tác',
]);

const MAX_STORED_LEADS = 500;
const LEAD_WINDOW_MS = 10 * 60_000;
const MAX_LEADS_PER_WINDOW = 5;
const MAX_TRACKED_LEAD_IPS = 2_000;

export class PublicLeadVault {
  private readonly leads: BackupLeadRecord[] = [];
  private readonly ipTimestamps = new Map<string, number[]>();
  private readonly logDir: string | null;
  private readonly nowFn: () => number;
  private seq = 0;

  constructor(options: { logDir?: string; nowFn?: () => number } = {}) {
    const cleanDir = (options.logDir ?? '').trim();
    this.logDir = cleanDir ? path.resolve(cleanDir) : null;
    this.nowFn = options.nowFn ?? (() => Date.now());
  }

  private sweepIpMap(now: number): void {
    if (this.ipTimestamps.size < MAX_TRACKED_LEAD_IPS) return;
    for (const [ip, list] of this.ipTimestamps.entries()) {
      const active = list.filter((ts) => now - ts <= LEAD_WINDOW_MS);
      if (active.length === 0) this.ipTimestamps.delete(ip);
      else this.ipTimestamps.set(ip, active);
    }
    while (this.ipTimestamps.size >= MAX_TRACKED_LEAD_IPS) {
      const oldest = this.ipTimestamps.keys().next().value;
      if (!oldest) break;
      this.ipTimestamps.delete(oldest);
    }
  }

  public submit(ip: string, input: LeadSubmissionInput): LeadSubmissionResult {
    const honeypot = typeof input.honeypot === 'string' ? input.honeypot.trim() : '';
    if (honeypot.length > 0) {
      return { ok: true, status: 200, silentDrop: true };
    }

    const fullName = typeof input.fullName === 'string' ? input.fullName.trim() : '';
    const phone = typeof input.phone === 'string' ? input.phone.trim() : '';
    const interest = typeof input.interest === 'string' ? input.interest.trim() : '';

    if (fullName.length < 2 || fullName.length > 100) {
      return {
        ok: false,
        status: 400,
        error: 'Vui lòng nhập họ và tên từ 2 đến 100 ký tự.',
      };
    }

    const digitCount = phone.replace(/\D/g, '').length;
    if (!PHONE_REGEX.test(phone) || digitCount < 9 || digitCount > 15) {
      return {
        ok: false,
        status: 400,
        error: 'Số điện thoại không hợp lệ (cần từ 9–15 chữ số).',
      };
    }

    if (interest.length < 1 || interest.length > 160) {
      return {
        ok: false,
        status: 400,
        error: 'Vui lòng chọn hoặc nhập dòng sản phẩm quan tâm.',
      };
    }

    const now = this.nowFn();
    this.sweepIpMap(now);
    const cleanIp = ip || 'unknown';
    const recent = (this.ipTimestamps.get(cleanIp) ?? []).filter((ts) => now - ts <= LEAD_WINDOW_MS);
    if (recent.length >= MAX_LEADS_PER_WINDOW) {
      this.ipTimestamps.set(cleanIp, recent);
      return {
        ok: false,
        status: 429,
        error:
          'Thiết bị này đã gửi tối đa số yêu cầu tư vấn trong 10 phút qua. Vui lòng thử lại sau ít phút hoặc gọi hotline.',
      };
    }
    recent.push(now);
    this.ipTimestamps.set(cleanIp, recent);

    const rawId = typeof input.id === 'string' ? input.id.trim() : '';
    const safeId =
      rawId && /^[a-zA-Z0-9_-]{3,128}$/.test(rawId)
        ? rawId
        : `lead-srv-${now}-${(this.seq += 1)}`;

    const rawSource = typeof input.source === 'string' ? input.source.trim() : '';
    const source = ALLOWED_SOURCES.has(rawSource) ? rawSource : 'Web dự án';

    const rawAssignee = typeof input.assignee === 'string' ? input.assignee.trim() : '';
    const assignee = rawAssignee ? rawAssignee.slice(0, 80) : 'Chưa giao';

    const record: BackupLeadRecord = {
      id: safeId,
      fullName,
      phone,
      source,
      interest,
      assignee,
      createdAt: new Date(now).toISOString(),
    };

    const existingIdx = this.leads.findIndex((item) => item.id === safeId);
    if (existingIdx >= 0) {
      this.leads[existingIdx] = record;
    } else {
      this.leads.unshift(record);
      if (this.leads.length > MAX_STORED_LEADS) {
        this.leads.length = MAX_STORED_LEADS;
      }
    }

    if (this.logDir) {
      try {
        fs.mkdirSync(this.logDir, { recursive: true });
        const target = path.resolve(this.logDir, 'leads-backup.jsonl');
        if (target.startsWith(this.logDir + path.sep)) {
          fs.appendFileSync(target, `${JSON.stringify(record)}\n`, 'utf-8');
        }
      } catch {
        // never fail lead capture on optional disk log error
      }
    }

    return { ok: true, status: 200, lead: record };
  }

  public listRecent(limitCount = 100): BackupLeadRecord[] {
    return this.leads.slice(0, Math.max(1, Math.min(MAX_STORED_LEADS, limitCount)));
  }
}
