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

  async function send({ rows, phoneColumn }) {
    stop = false;
    const total = rows.length;
    await wait(0);
    emit("send:start", { total });
    for (let index = 0; index < total && !stop; index++) {
      await wait(700);
      const phone = String(rows[index][phoneColumn] || "");
      // numbers ending in 00 fail, so the demo has something to retry
      if (/00$/.test(phone)) emit("send:result", { index, phone, status: "failed", reason: "Not on WhatsApp", total });
      else emit("send:result", { index, phone, status: "sent", total });
      if (index < total - 1 && !stop) {
        emit("send:waiting", { delay: 1 });
        await wait(900); // shortened: nobody should sit through real delays in a demo
      }
    }
    emit("send:done", { total });
  }

  const routes = {
    "/api/wa/connect": async () => {
      for (const percent of [0, 40, 80]) { setStatus("initializing", { percent }); await wait(350); }
      setStatus("connected", { phone: "91 00000 00000, a made-up number" });
      return { ok: true };
    },
    "/api/wa/disconnect": async () => (setStatus("disconnected"), { ok: true }),
    "/api/wa/status": async () => ({ status }),
    "/api/csv/parse": async (o) => parseCsv(await o.body.get("file").text()),
    "/api/upload/pdf": async (o) => ({ filename: "demo.pdf", originalName: o.body.get("file").name }),
    "/api/send": async (o) => (send(JSON.parse(o.body)), { ok: true, id: Date.now() }),
    "/api/send/stop": async () => ((stop = true), { ok: true }),
  };
  window.fetch = async (url, options) => {
    if (!routes[url]) throw new Error(`Not available in the demo: ${url}`);
    return new Response(JSON.stringify(await routes[url](options)), { headers: { "Content-Type": "application/json" } });
  };

  addEventListener("DOMContentLoaded", () => {
    const note = document.createElement("div");
    note.textContent = "Demo: sending is simulated in your browser. No WhatsApp account is connected and no message is sent.";
    note.style.cssText = "background:#ffe08a;color:#10261d;padding:10px 20px;font-size:14px;font-weight:700";
    document.body.prepend(note);
    emit("send:state", { id: null, active: false, results: [] });
    if (s.rows.length) return;
    const people = [["Asha Rao", "4417", "Indiranagar"], ["Kabir Sethi", "4418", "Koramangala"], ["Meera Nair", "4421", "Indiranagar"], ["Rohan Das", "4425", "HSR Layout"],
      ["Farah Khan", "4426", "Koramangala"], ["Dev Patel", "4430", "Indiranagar"], ["Ishita Roy", "4431", "HSR Layout"], ["Arjun Menon", "4433", "Koramangala"]];
    const rows = people.map(([name, order, store], i) => ({ name, phone: `90000000${["11", "12", "13", "00", "15", "16", "17", "18"][i]}`, order, store }));
    rows.push({ name: "Neel Shah", phone: "98200", order: "4436", store: "HSR Layout" });
    document.getElementById("msg").value = s.msg = "Hi {{name}}, your order *#{{order}}* is ready.\nPick it up from our {{store}} store any time before 8 pm.";
    addRows(rows, ["name", "phone", "order", "store"]);
  });
})();
