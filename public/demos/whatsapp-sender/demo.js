// Browser-only stand-in for the server: same page, no WhatsApp session, nothing leaves the tab.
(() => {
  const handlers = {};
  const emit = (event, data) => (handlers[event] || []).forEach((f) => f(data));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  window.io = () => ({ on: (event, f) => (handlers[event] ||= []).push(f) });

  let status = "disconnected", stop = false;
  const setStatus = (s, extra) => emit("wa:status", { status: (status = s), ...extra });

  function parseCsv(text) {
    const rows = [[""]];
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i], row = rows[rows.length - 1];
      if (quoted) {
        if (ch !== '"') row[row.length - 1] += ch;
        else if (text[i + 1] === '"') { row[row.length - 1] += '"'; i++; }
        else quoted = false;
      } else if (ch === '"') quoted = true;
      else if (ch === ",") row.push("");
      else if (ch === "\n") rows.push([""]);
      else if (ch !== "\r") row[row.length - 1] += ch;
    }
    const [columns, ...body] = rows.filter((r) => r.some((c) => c.trim()));
    if (!columns) return { error: "The CSV file is empty" };
    return { columns, rows: body.map((r) => Object.fromEntries(columns.map((c, i) => [c, r[i] ?? ""]))), count: body.length };
  }

  async function send({ rows, phoneColumn, minDelay, maxDelay }) {
    stop = false;
    let sent = 0, failed = 0;
    const total = rows.length;
    await wait(0);
    emit("send:start", { total });
    for (let index = 0; index < total; index++) {
      if (stop) return emit("send:aborted", { sent, failed });
      await wait(500);
      const phone = rows[index][phoneColumn];
      const digits = String(phone || "").replace(/\D/g, "");
      if (!digits) emit("send:result", { index, phone, status: "skip", reason: "Empty phone", sent, failed: ++failed, total });
      else if (digits.length < 10) emit("send:result", { index, phone, status: "failed", reason: "Not on WhatsApp", sent, failed: ++failed, total });
      else emit("send:result", { index, phone, status: "sent", sent: ++sent, failed, total });
      if (index < total - 1) {
        emit("send:waiting", { delay: Math.round(minDelay + Math.random() * (maxDelay - minDelay)), next: index + 1 });
        await wait(700); // shortened: nobody should sit through real delays in a demo
      }
    }
    emit("send:done", { sent, failed, total });
  }

  const routes = {
    "/api/wa/connect": async () => {
      for (const percent of [0, 40, 80]) { setStatus("initializing", { percent }); await wait(350); }
      setStatus("connected", { phone: "91 00000 00000 (demo)" });
      return { ok: true };
    },
    "/api/wa/disconnect": async () => (setStatus("disconnected"), { ok: true }),
    "/api/wa/status": async () => ({ status }),
    "/api/csv/parse": async (o) => parseCsv(await o.body.get("file").text()),
    "/api/upload/pdf": async (o) => ({ filename: "demo.pdf", originalName: o.body.get("file").name }),
    "/api/send": async (o) => (send(JSON.parse(o.body)), { ok: true }),
    "/api/send/stop": async () => ((stop = true), { ok: true }),
  };
  window.fetch = async (url, options) => {
    if (!routes[url]) throw new Error(`Not available in the demo: ${url}`);
    return new Response(JSON.stringify(await routes[url](options)), { headers: { "Content-Type": "application/json" } });
  };

  addEventListener("DOMContentLoaded", () => {
    const note = document.createElement("div");
    note.textContent = "Demo: sending is simulated in your browser. No WhatsApp account is connected and no message is sent.";
    note.style.cssText = "background:#15143a;color:#fff;padding:12px 28px;font-size:14px;font-weight:600";
    document.body.prepend(note);
    switchTab("manual");
    document.getElementById("manual-input").value = "Asha, 9000000001\nKabir, 9000000002\nMeera, 9000000003\nRohan, 12345";
    parseManual();
    document.getElementById("msg-text").value = "Hi {{name}}, your order is ready for pickup.";
  });
})();
