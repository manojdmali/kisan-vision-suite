import { useEffect, useMemo, useRef, useState } from "react";
import { Send, TrendingUp, TrendingDown, Wallet, Sparkles } from "lucide-react";

type Entry = {
  id: string;
  type: "expense" | "revenue";
  amount: number;
  note: string;
  category: string;
  ts: number;
};

type Msg = { id: string; role: "user" | "asha"; text: string };

const STORAGE = "famrut.expenses.v1";
const CHAT_STORAGE = "famrut.expenses.chat.v1";

const CATEGORIES: Record<string, string[]> = {
  expense: ["seed", "seeds", "fertilizer", "urea", "dap", "pesticide", "labour", "labor", "diesel", "fuel", "rent", "water", "electricity", "transport", "machinery"],
  revenue: ["sold", "sale", "harvest", "mandi", "buyer", "wheat", "rice", "paddy", "tomato", "onion", "potato", "subsidy", "scheme"],
};

function parseEntry(text: string): Entry | null {
  const lower = text.toLowerCase();
  const amtMatch = lower.match(/(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d+)?)\s*(k|thousand|lakh|lac|cr|crore)?/i);
  if (!amtMatch) return null;
  let amount = parseFloat(amtMatch[1].replace(/,/g, ""));
  const unit = amtMatch[2]?.toLowerCase();
  if (unit === "k" || unit === "thousand") amount *= 1_000;
  else if (unit === "lakh" || unit === "lac") amount *= 1_00_000;
  else if (unit === "cr" || unit === "crore") amount *= 1_00_00_000;
  if (!amount || amount <= 0) return null;

  const isRevenue =
    /\b(sold|sale|earn|earned|income|revenue|received|got|harvest|mandi)\b/.test(lower) ||
    CATEGORIES.revenue.some((k) => lower.includes(k));
  const isExpense =
    /\b(spent|paid|bought|purchase|expense|cost)\b/.test(lower) ||
    CATEGORIES.expense.some((k) => lower.includes(k));

  const type: "expense" | "revenue" = isRevenue && !isExpense ? "revenue" : "expense";
  const pool = CATEGORIES[type];
  const category = pool.find((k) => lower.includes(k)) ?? (type === "revenue" ? "sale" : "other");

  return {
    id: crypto.randomUUID(),
    type,
    amount,
    note: text.trim(),
    category,
    ts: Date.now(),
  };
}

function inr(n: number) {
  return "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

export function ExpenseChat() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const e = localStorage.getItem(STORAGE);
      if (e) setEntries(JSON.parse(e));
      const c = localStorage.getItem(CHAT_STORAGE);
      if (c) setMessages(JSON.parse(c));
      else
        setMessages([
          {
            id: "w",
            role: "asha",
            text: "Namaste! I'm Asha. Tell me your farm expenses or sales in plain language. Example: 'Spent ₹4500 on urea' or 'Sold wheat for 32k'.",
          },
        ]);
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify(entries));
  }, [entries]);
  useEffect(() => {
    localStorage.setItem(CHAT_STORAGE, JSON.stringify(messages));
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const stats = useMemo(() => {
    const revenue = entries.filter((e) => e.type === "revenue").reduce((s, e) => s + e.amount, 0);
    const expense = entries.filter((e) => e.type === "expense").reduce((s, e) => s + e.amount, 0);
    const net = revenue - expense;
    const margin = revenue > 0 ? (net / revenue) * 100 : 0;
    const byCat: Record<string, number> = {};
    entries.forEach((e) => {
      const key = (e.type === "expense" ? "− " : "+ ") + e.category;
      byCat[key] = (byCat[key] ?? 0) + e.amount;
    });
    return { revenue, expense, net, margin, byCat };
  }, [entries]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    const userMsg: Msg = { id: crypto.randomUUID(), role: "user", text };
    const parsed = parseEntry(text);
    let reply: Msg;
    if (parsed) {
      setEntries((prev) => [parsed, ...prev]);
      const verb = parsed.type === "revenue" ? "Revenue logged" : "Expense logged";
      const nextNet = stats.net + (parsed.type === "revenue" ? parsed.amount : -parsed.amount);
      reply = {
        id: crypto.randomUUID(),
        role: "asha",
        text: `${verb}: ${inr(parsed.amount)} · ${parsed.category}. Net P&L now ${inr(nextNet)} ${
          nextNet >= 0 ? "(profit)" : "(loss)"
        }.`,
      };
    } else {
      reply = {
        id: crypto.randomUUID(),
        role: "asha",
        text: "I couldn't find an amount. Try: 'Paid 1200 for diesel' or 'Sold tomatoes 18000'.",
      };
    }
    setMessages((m) => [...m, userMsg, reply]);
  };

  const profit = stats.net >= 0;
  const maxBar = Math.max(stats.revenue, stats.expense, 1);

  return (
    <section className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-muted/40">
        <div className="flex items-center gap-2">
          <Wallet className="size-4 text-agri" />
          <h3 className="text-sm font-bold tracking-tight">Expense Ledger · Asha Chat</h3>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
          {entries.length} entries
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Chat side */}
        <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-border min-h-[420px]">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[420px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "asha" && (
                  <div className="size-7 rounded-full bg-agri/15 text-agri grid place-items-center mr-2 shrink-0">
                    <Sparkles className="size-3.5" />
                  </div>
                )}
                <div
                  className={`text-sm leading-snug px-3 py-2 rounded-2xl max-w-[80%] ${
                    m.role === "user"
                      ? "bg-agri text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="border-t border-border p-3 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. Paid ₹4500 for urea"
              className="flex-1 bg-background border border-input rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-agri/40"
            />
            <button
              type="submit"
              className="bg-agri text-primary-foreground rounded-md px-3 grid place-items-center hover:bg-agri/90 transition"
              aria-label="Send"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>

        {/* P&L side */}
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-md border border-border p-3">
              <div className="flex items-center gap-1 text-[10px] font-mono uppercase text-muted-foreground">
                <TrendingUp className="size-3 text-agri" /> Revenue
              </div>
              <p className="text-lg font-extrabold text-agri mt-1">{inr(stats.revenue)}</p>
            </div>
            <div className="rounded-md border border-border p-3">
              <div className="flex items-center gap-1 text-[10px] font-mono uppercase text-muted-foreground">
                <TrendingDown className="size-3 text-destructive" /> Expense
              </div>
              <p className="text-lg font-extrabold text-destructive mt-1">{inr(stats.expense)}</p>
            </div>
            <div
              className={`rounded-md border p-3 ${
                profit ? "border-agri/40 bg-agri/5" : "border-destructive/40 bg-destructive/5"
              }`}
            >
              <div className="text-[10px] font-mono uppercase text-muted-foreground">
                Net P&L
              </div>
              <p className={`text-lg font-extrabold mt-1 ${profit ? "text-agri" : "text-destructive"}`}>
                {inr(stats.net)}
              </p>
              <p className="text-[10px] text-muted-foreground">
                Margin {stats.margin.toFixed(1)}%
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              Revenue vs Expense
            </p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-16 text-[11px] font-mono text-muted-foreground">Revenue</span>
                <div className="flex-1 h-2.5 bg-muted rounded">
                  <div
                    className="h-full bg-agri rounded transition-all"
                    style={{ width: `${(stats.revenue / maxBar) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-16 text-[11px] font-mono text-muted-foreground">Expense</span>
                <div className="flex-1 h-2.5 bg-muted rounded">
                  <div
                    className="h-full bg-destructive rounded transition-all"
                    style={{ width: `${(stats.expense / maxBar) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                Recent Entries
              </p>
              {entries.length > 0 && (
                <button
                  onClick={() => {
                    setEntries([]);
                  }}
                  className="text-[10px] text-muted-foreground hover:text-destructive font-mono uppercase"
                >
                  Reset
                </button>
              )}
            </div>
            <div className="max-h-40 overflow-y-auto rounded-md border border-border divide-y divide-border">
              {entries.length === 0 && (
                <p className="text-xs text-muted-foreground p-3 text-center">
                  No entries yet. Chat with Asha to log your first one.
                </p>
              )}
              {entries.slice(0, 20).map((e) => (
                <div key={e.id} className="flex items-center justify-between px-3 py-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`size-1.5 rounded-full shrink-0 ${
                        e.type === "revenue" ? "bg-agri" : "bg-destructive"
                      }`}
                    />
                    <span className="truncate text-foreground">{e.note}</span>
                  </div>
                  <span
                    className={`font-mono font-bold shrink-0 ml-2 ${
                      e.type === "revenue" ? "text-agri" : "text-destructive"
                    }`}
                  >
                    {e.type === "revenue" ? "+" : "−"}
                    {inr(e.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}