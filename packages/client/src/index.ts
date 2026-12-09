/**
 * Zero-dependency typed client for the mail-service API.
 * Uses global fetch — no AWS SDK reaches the consuming app's bundle.
 */

export interface TemplateData {
  "password-reset": { resetUrl: string; name?: string };
  "verify-email": { verifyUrl: string; name?: string };
  welcome: { name?: string; actionUrl?: string };
  mention: {
    actorName: string;
    contextTitle: string;
    excerpt?: string;
    url: string;
  };
  "activity-digest": {
    period: string;
    items: Array<{ title: string; detail?: string; url?: string }>;
    actionUrl?: string;
  };
  "magic-sign-in": { signInUrl: string; name?: string; expiresIn?: string };
  "household-invite": {
    inviterName: string;
    householdName: string;
    acceptUrl: string;
    /** The consent panel: what accepting would start sharing. Required. */
    shares: string[];
    recipientName?: string;
    expiresIn?: string;
  };
  "group-invite": {
    inviterName: string;
    groupName: string;
    acceptUrl: string;
    recipientName?: string;
    expiresIn?: string;
  };

  /**
   * FamilyPantree's own designs, served as the design handoff's HTML verbatim.
   * Every field is required — a missing one is a 400, not a half-rendered email.
   */
  "familypantree-password-reset": {
    resetUrl: string;
    loginUrl: string;
    siteDomain: string;
    postalAddress: string;
    preferencesUrl: string;
    reportUrl: string;
  };
  "saddleout-magic-sign-in": { signInUrl: string; expiresIn?: string };
  "saddleout-route-update": { eyebrow: string; headline: string; body: string; buttonLabel: string; buttonUrl: string };
  "saddleout-route-ready": { eyebrow: string; headline: string; body: string; buttonLabel: string; buttonUrl: string; imageUrl: string };
  "saddleout-beta-access": { name: string; devices: string; pageUrl: string };
  "saddleout-new-signup": { eyebrow: string; headline: string; details: string; totals: string; adminUrl: string };
  "familypantree-magic-sign-in": {
    signInUrl: string;
    siteDomain: string;
    postalAddress: string;
    preferencesUrl: string;
  };
  "familypantree-household-invite": {
    inviterFirstName: string;
    inviterEmail: string;
    householdName: string;
    /** Display phrases, not numerals: "9 people", "1 person". */
    memberCount: string;
    storeCount: string;
    stapleCount: string;
    joinUrl: string;
    inviteCode: string;
    expiresInDays: string;
    postalAddress: string;
    reportUrl: string;
  };
  /** banter.camp's sign-in link, its own design served verbatim. */
  "banter-signin": {
    /** The address the link was requested for, shown back to the reader. */
    identifier: string;
    signInUrl: string;
  };
  /** banter.camp's 8pm digest. A notification: unsubscribeUrl is required. */
  "banter-recap": { items: string[]; viewUrl: string };
  /**
   * Money Mountain's daily budget report. A notification: unsubscribeUrl is
   * required. Amounts are numbers in whole dollars; the template formats them.
   */
  "financial-health-daily": {
    /** "Tue Sep 15" */
    reportDate: string;
    dayOfMonth: number;
    daysInMonth: number;
    /** The monthly limit with committed costs stripped out. */
    budget: number;
    /** Discretionary spend month-to-date. */
    spent: number;
    /** budget / days in the month. */
    baselinePerDay: number;
    yesterday: Array<{
      merchant: string;
      amount: number;
      category: string;
      pending?: boolean;
      needed?: boolean;
      uncategorized?: boolean;
      fixUrl?: string;
      /** Whose charge it is. Omit or "Joint" for shared spending. */
      owner?: string;
    /** Set when the charge is older than the day reported — it arrived late. */
    on?: string;
    }>;
    categories: Array<{ name: string; spent: number; typical: number; needed?: boolean }>;
    upcoming: Array<{ label: string; total: number; setAside: number; due: string; accrual?: string }>;
    committedEvents?: Array<{ text: string }>;
    /**
     * Spending deliberately carved out of the budget — reported under its own
     * name with a running total, and not counted against the monthly limit.
     */
    exceptional?: {
      monthTotal: number;
      lines: Array<{
        label: string;
        month: number;
        running: number;
        note?: string;
        expectedTotal?: number;
        count?: number;
        expectedCount?: number;
        through?: string;
      }>;
      yesterday: Array<{ merchant: string; amount: number; label: string }>;
      funding?: {
        note: string;
        progress?: { label: string; current: number; target: number };
        action?: string;
        overflow?: string;
      };
    };
    savedLastMonth?: {
      month: string;
      lines: Array<{ label: string; amount: number }>;
      total: number;
      projection?: string;
      progress?: string;
    };
    subscriptions: {
      count: number;
      monthlyTotal: number;
      chargedCount: number;
      chargedTotal: number;
      charged: Array<{ merchant: string; amount: number; date?: string; priceFrom?: number }>;
      stillToCharge?: { names: string[]; total: number };
    };
    /**
     * Set for a per-person copy, in which case budget/spent above are already
     * that person's half. `share` is what yesterday cost this reader.
     */
    person?: { name: string; share: number };
    /** The household total behind a personal hero. */
    household?: { budget: number; spent: number };
    /**
     * Three pots, a plan check and the fun fund — the three-pot layout. Shapes
     * mirror emails/financial-health/daily-pots.tsx `PotsBlock`; every figure is
     * the app's, the template only places it.
     */
    pots?: {
      reader: string | null;
      monthBudget: number;
      jars: Array<{ key: string; label: string; mine: boolean; budget: number; spent: number; left: number; paceTarget: number; diff: number; verdict: "on pace" | "a bit ahead" | "ahead"; ownSpent?: number; absorbed?: number; passedOn?: number }>;
      shared: { budget: number; spent: number; left: number; paceTarget: number; diff: number; perDayToLast: number; runDry: string | null; oneOffs: number; oneOffNote: string | null; whoSpent: Array<{ name: string; amount: number }> };
      fund: { year: number; seed: number; startLabel: string; balance: number; settledBalance: number; added: number; takenOut: number; months: Array<{ label: string; delta: number | null; projected: boolean }>; note: string };
      planCheck: {
        year: number;
        month: number;
        savings: { verdict: "on track" | "behind" | "no data"; cells: Array<{ label: string; state: "hit" | "miss" | "now" | "pre" | "future" | "none"; delta: number | null; value?: number | null }>; savedToDate: number; targetToDate: number; earnedToDate?: number; target: number; span?: string | null; gaps?: string[] } | null;
        spending: { verdict: "in balance" | "out of balance" | "no data"; cells: Array<{ label: string; state: "hit" | "miss" | "now" | "pre" | "future" | "none"; delta: number | null }>; averageUnder: number; sinceLabel: string };
      };
      charges: Array<{ group: string; total: number; rows: Array<{ merchant: string; amount: number; tag: string; note: string; pending?: boolean; askUrl?: string }> }>;
      privacyNote: string | null;
    };
    /** Everything that left the account this month, budget or no budget. */
    monthToDate?: { total: number; committed: number; discretionary: number; setAside: number };
    dailyLine?: string;
    committed: { total: number; lines: Array<{ label: string; amount: number }> };
    /** "Sep 15, 4:28am" */
    syncedAt: string;
    appUrl: string;
  };
  /**
   * Money Mountain's monthly recap. A notification: unsubscribeUrl is required.
   * The app composes `headline`, `summary` and `lines`; the template places
   * them and computes nothing about the money.
   */
  "financial-health-monthly": {
    /** "2026-09" */
    month: string;
    /** "September 2026" */
    monthLabel: string;
    /** "$2,909 under budget" */
    headline: string;
    summary: string;
    tone: "good" | "warn" | "neutral";
    lines: string[];
    spend: number;
    budget: number | null;
    /** Negative when the month came in under. */
    overBudget: number | null;
    saved: number | null;
    savingsRatePct: number | null;
    afterTaxIncome: number | null;
    netWorth: number | null;
    netWorthChange: number | null;
    movers: Array<{ name: string; spent: number; typical: number; delta: number }>;
    carveOuts: Array<{ label: string; amount: number; count: number }>;
    business: { revenue: number; expenses: number; net: number } | null;
    /** `date` is "2026-09-12". */
    biggest: Array<{ name: string; amount: number; date: string }>;
    viewUrl: string;
  };
  "familypantree-group-invite": {
    inviterFirstName: string;
    groupName: string;
    memberCount: string;
    recipeCount: string;
    joinUrl: string;
    groupCode: string;
    postalAddress: string;
    reportUrl: string;
  };
}

export type TemplateName = keyof TemplateData;

/**
 * Notification templates are caused by someone else's action and legally and
 * practically need an opt-out, so `unsubscribeUrl` is required for them at the
 * type level — the server also enforces it with a 400.
 */
/**
 * Templates whose category is `notification` on the server.
 *
 * A runtime array rather than a bare union so the service can assert this
 * matches its own registry — a template that is a notification server-side but
 * transactional here compiles fine and then 400s at send time, which is how
 * this list silently fell behind once already.
 */
export const NOTIFICATION_TEMPLATES = [
  "mention",
  "activity-digest",
  "household-invite",
  "group-invite",
  "familypantree-household-invite",
  "familypantree-group-invite",
  "banter-recap",
  "financial-health-daily",
  "saddleout-new-signup",
  "financial-health-monthly",
] as const;

export type NotificationTemplate = (typeof NOTIFICATION_TEMPLATES)[number];
export type TransactionalTemplate = Exclude<TemplateName, NotificationTemplate>;

export type SendRequest<T extends TemplateName> = {
  to: string | string[];
  template: T;
  data: TemplateData[T];
  idempotencyKey?: string;
} & (T extends NotificationTemplate
  ? { unsubscribeUrl: string }
  : { unsubscribeUrl?: never });

export interface SendResult {
  id?: string;
  status: "sent" | "suppressed";
  suppressed?: number;
}

export type MailErrorCode =
  | "validation_error"
  | "unauthorized"
  | "template_not_allowed"
  | "rate_limited"
  | "provider_error"
  | "internal_error"
  | "network_error"
  | "timeout";

export class MailError extends Error {
  constructor(
    readonly code: MailErrorCode,
    message: string,
    readonly status?: number,
    readonly details?: unknown,
    readonly retryAfter?: number,
  ) {
    super(message);
    this.name = "MailError";
  }

  get isRateLimited(): boolean {
    return this.code === "rate_limited";
  }

  get isInvalidRequest(): boolean {
    return this.code === "validation_error" || this.code === "template_not_allowed";
  }

  get isRetryable(): boolean {
    return (
      this.code === "network_error" ||
      this.code === "timeout" ||
      this.code === "provider_error" ||
      this.code === "internal_error"
    );
  }
}

export interface MailClientOptions {
  apiKey: string;
  baseUrl: string;
  /** Request timeout in ms. Default 10000. */
  timeoutMs?: number;
  /** Retries after the first attempt, on network error or 5xx. Default 1. */
  retries?: number;
  fetch?: typeof globalThis.fetch;
}

export interface MailClient {
  send<T extends TemplateName>(req: SendRequest<T>): Promise<SendResult>;
}

interface ApiErrorBody {
  error?: { code?: string; message?: string; details?: unknown };
}

export function createMailClient(options: MailClientOptions): MailClient {
  const {
    apiKey,
    baseUrl,
    timeoutMs = 10_000,
    retries = 1,
    fetch: fetchImpl = globalThis.fetch,
  } = options;

  if (!apiKey) throw new Error("createMailClient: apiKey is required");
  if (!baseUrl) throw new Error("createMailClient: baseUrl is required");

  const url = `${baseUrl.replace(/\/+$/, "")}/api/send`;

  async function attempt<T extends TemplateName>(
    req: SendRequest<T>,
  ): Promise<SendResult> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let res: Response;
    try {
      res = await fetchImpl(url, {
        method: "POST",
        headers: {
          authorization: `Bearer ${apiKey}`,
          "content-type": "application/json",
        },
        body: JSON.stringify(req),
        signal: controller.signal,
      });
    } catch (err) {
      const timedOut = (err as Error).name === "AbortError";
      throw new MailError(
        timedOut ? "timeout" : "network_error",
        timedOut ? `Request timed out after ${timeoutMs}ms` : (err as Error).message,
      );
    } finally {
      clearTimeout(timer);
    }

    if (res.ok) return (await res.json()) as SendResult;

    let body: ApiErrorBody = {};
    try {
      body = (await res.json()) as ApiErrorBody;
    } catch {
      /* non-JSON error body */
    }
    const retryAfterHeader = res.headers.get("retry-after");
    throw new MailError(
      (body.error?.code as MailErrorCode) ?? "internal_error",
      body.error?.message ?? `Request failed with status ${res.status}`,
      res.status,
      body.error?.details,
      retryAfterHeader ? Number(retryAfterHeader) : undefined,
    );
  }

  return {
    async send<T extends TemplateName>(req: SendRequest<T>): Promise<SendResult> {
      let lastError: MailError | undefined;
      for (let i = 0; i <= retries; i++) {
        try {
          return await attempt(req);
        } catch (err) {
          const mailError =
            err instanceof MailError
              ? err
              : new MailError("network_error", (err as Error).message);
          // Retry network errors and 5xx only — never a 4xx.
          const retryable =
            mailError.code === "network_error" ||
            mailError.code === "timeout" ||
            (mailError.status !== undefined && mailError.status >= 500);
          if (!retryable || i === retries) throw mailError;
          lastError = mailError;
        }
      }
      throw lastError ?? new MailError("internal_error", "send failed");
    },
  };
}
