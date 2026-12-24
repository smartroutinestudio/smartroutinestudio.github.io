/**
 * Interactive demos (guided chatbots and automations). Static: no data leaves the browser.
 * Usage: <div id="demoRoot" data-demos="rist,barb,med"></div>
 */
(function () {
  "use strict";
  const D = [
    { id: "rist", ic: "🍝", n: "Chatbot ristorante", s: "Tavoli, menu, orari", type: "chat", name: "Trattoria Da Marta", sub: "Assistente IA · risponde 24/7", start: "r0", nodes: {
      r0: { m: () => "Ciao! Sono l'assistente di Da Marta. Come posso aiutarti?", o: [["Prenota un tavolo", "r1"], ["Menu del giorno", "r5"], ["Orari e dove siamo", "r6"]] },
      r1: { m: () => "Per quante persone?", k: "p", o: [["2", "r2"], ["4", "r2"], ["6+", "r2"]] },
      r2: { m: () => "Che giorno?", k: "g", o: [["Stasera", "r3"], ["Domani", "r3"], ["Sabato", "r3"]] },
      r3: { m: () => "E a che ora?", k: "h", o: [["20:00", "r4"], ["20:30", "r4"], ["21:00", "r4"]] },
      r4: { m: s => `Fatto! Tavolo per ${s.p} · ${s.g} alle ${s.h}.`, ok: "La prenotazione arriva sul calendario del ristorante e al cliente parte la conferma su WhatsApp, con promemoria prima della cena.", o: [["Ricomincia", "r0"]] },
      r5: { m: () => "Oggi: tortelli di zucca, brasato con polenta, tiramisù. Menu completo 22 €. Allergie? Chiedimi pure.", o: [["Prenota un tavolo", "r1"], ["Indietro", "r0"]] },
      r6: { m: () => "Aperti dal martedì alla domenica, 19:00–23:00. Siamo in centro a Pavia, parcheggio a 100 m.", o: [["Prenota un tavolo", "r1"], ["Indietro", "r0"]] } } },
    { id: "barb", ic: "💈", n: "Chatbot barbiere", s: "Appuntamenti, prezzi, disdette", type: "chat", name: "Barber Club Pavia", sub: "Assistente IA · risponde 24/7", start: "b0", nodes: {
      b0: { m: () => "Ehi! Vuoi fissare un taglio?", o: [["Prenota", "b1"], ["Prezzi", "b5"], ["Disdire o spostare", "b6"]] },
      b1: { m: () => "Cosa ti serve?", k: "s", o: [["Taglio · 18 €", "b2"], ["Barba · 10 €", "b2"], ["Taglio + barba · 25 €", "b2"]] },
      b2: { m: () => "Con chi preferisci?", k: "c", o: [["Marco", "b3"], ["Luca", "b3"], ["Il primo libero", "b3"]] },
      b3: { m: s => `Orari liberi oggi con ${s.c === "Il primo libero" ? "il primo disponibile" : s.c}:`, k: "h", o: [["16:30", "b4"], ["17:15", "b4"], ["18:00", "b4"]] },
      b4: { m: s => `Prenotato: ${s.s.split(" ·")[0]} alle ${s.h}.`, ok: "Appuntamento in agenda, conferma al cliente e promemoria automatico. Se il cliente disdice, lo slot torna libero da solo.", o: [["Ricomincia", "b0"]] },
      b5: { m: () => "Taglio 18 €, barba 10 €, taglio + barba 25 €. Pagamento in negozio.", o: [["Prenota", "b1"], ["Indietro", "b0"]] },
      b6: { m: () => "Nessun problema: scegli un nuovo orario libero, senza telefonare.", ok: "Lo slot lasciato libero torna subito disponibile per altri clienti.", o: [["Indietro", "b0"]] } } },
    { id: "med", ic: "🩺", n: "Chatbot studio medico", s: "Visite, richieste, promemoria", type: "chat", name: "Studio Medico Rossi", sub: "Segreteria virtuale", start: "m0", nodes: {
      m0: { m: () => "Buongiorno, sono la segreteria virtuale dello studio. Posso aiutarla con una prenotazione.", o: [["Prenota una visita", "m1"], ["Ricetta o certificato", "m5"], ["Orari dello studio", "m6"]] },
      m1: { m: () => "Che tipo di visita?", k: "v", o: [["Visita di controllo", "m2"], ["Prima visita", "m2"], ["Certificato", "m2"]] },
      m2: { m: () => "Preferisce la mattina o il pomeriggio?", k: "f", o: [["Mattina", "m3"], ["Pomeriggio", "m3"]] },
      m3: { m: s => `Disponibilità (${s.f.toLowerCase()}):`, k: "h", o: [["Mar 10:00", "m4"], ["Mer 11:30", "m4"], ["Gio 15:00", "m4"]] },
      m4: { m: s => `Prenotato: ${s.v.toLowerCase()}, ${s.h}.`, ok: "Conferma via SMS o WhatsApp, promemoria il giorno prima. Il bot non dà mai consigli medici: per urgenze invita a chiamare il 112 o lo studio.", o: [["Ricomincia", "m0"]] },
      m5: { m: () => "Lasci qui la richiesta: il medico la legge e risponde entro la giornata.", ok: "La richiesta arriva in una coda ordinata, senza telefonate né messaggi persi.", o: [["Indietro", "m0"]] },
      m6: { m: () => "Lun–Ven 9:00–13:00 e 15:00–18:00. Sabato su appuntamento.", o: [["Prenota una visita", "m1"], ["Indietro", "m0"]] } } },
    { id: "sal", ic: "💇", n: "Prenotazioni salone", s: "Calendario sincronizzato", type: "chat", name: "Studio Aurora", sub: "Prenota in pochi secondi", start: "s0", nodes: {
      s0: { m: () => "Scegli il servizio:", k: "s", o: [["Taglio e piega", "s1"], ["Colore", "s1"], ["Trattamento", "s1"]] },
      s1: { m: () => "Scegli l'orario:", k: "h", o: [["09:30", "s2"], ["11:00", "s2"], ["15:00", "s2"], ["17:30", "s2"]] },
      s2: { m: s => `${s.s} alle ${s.h} confermato.`, ok: "Appuntamento sul Google Calendar del salone, conferma al cliente e promemoria automatico.", o: [["Ricomincia", "s0"]] } } },
    { id: "neg", ic: "🛍️", n: "Ordini dal negozio", s: "WhatsApp → foglio ordini", type: "pipe", name: "Panificio San Pietro", sub: "Automazione ordini", steps: [
      "Arriva un messaggio WhatsApp: “2 pagnotte e una focaccia per le 8”", "L'IA legge il testo e riconosce prodotti e orario", "Riga aggiunta al foglio ordini del giorno", "Risposta al cliente: “Ordine confermato, ritiro alle 8:00”", "Alle 6:00 il forno riceve l'elenco stampabile"] },
    { id: "com", ic: "📄", n: "Fatture → Excel", s: "PDF, CSV e dati sistemati", type: "pipe", name: "Studio Contabile", sub: "Pipeline di dati", steps: [
      "Le fatture PDF arrivano in una cartella o in email", "Estraiamo data, fornitore, imponibile e IVA", "Controlliamo doppioni e importi anomali", "Tutto in un unico Excel ordinato per mese", "Al commercialista arriva il riepilogo pronto"] }
  ];

  const root = document.getElementById("demoRoot");
  if (!root) return;
  const ids = (root.dataset.demos || "").split(",").map(s => s.trim()).filter(Boolean);
  const list = ids.length ? ids.map(i => D.find(d => d.id === i)).filter(Boolean) : D;
  let cur = list[0];

  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  const wrap = el("div", "demos" + (list.length < 2 ? " solo" : ""));
  const dlist = el("div", "dlist");
  const area = el("div", "stagearea");
  const phone = el("div", "phone");
  const title = el("div", "pt");
  const body = el("div");
  phone.append(title, body); area.appendChild(phone);
  if (list.length > 1) {
    list.forEach(d => {
      const b = el("button", "dbtn"); b.type = "button"; b.dataset.id = d.id;
      b.append(el("span", "ic", d.ic), document.createTextNode(d.n), el("small", null, d.s));
      b.addEventListener("click", () => { cur = d; render(); });
      dlist.appendChild(b);
    });
    wrap.appendChild(dlist);
  }
  wrap.appendChild(area);
  root.appendChild(wrap);

  function render() {
    wrap.querySelectorAll(".dbtn").forEach(b => b.classList.toggle("on", b.dataset.id === cur.id));
    title.textContent = cur.name; title.appendChild(el("small", null, cur.sub));
    body.replaceChildren();
    cur.type === "chat" ? chat() : pipe();
  }

  function chat() {
    const st = {}; let timer;
    const ch = el("div", "chat"); ch.setAttribute("aria-live", "polite");
    const qr = el("div", "qr");
    body.append(ch, qr);
    const add = (c, t) => { ch.appendChild(el("div", "m " + c, t)); ch.scrollTop = ch.scrollHeight; };
    function go(id) {
      const n = cur.nodes[id]; qr.replaceChildren();
      const demo = cur;
      timer = setTimeout(() => {
        if (demo !== cur) return;
        add("b", n.m(st)); if (n.ok) add("ok", "✓ " + n.ok);
        n.o.forEach(([l, to]) => {
          const b = el("button", null, l); b.type = "button";
          b.addEventListener("click", () => { if (n.k) st[n.k] = l; add("u", l); go(to); });
          qr.appendChild(b);
        });
      }, 350);
    }
    go(cur.start);
  }

  function pipe() {
    const pp = el("div", "pipe");
    cur.steps.forEach(s => pp.appendChild(el("div", "st", s)));
    const q = el("div", "qr"); const run = el("button", null, "▶ Avvia l'automazione"); run.type = "button";
    run.addEventListener("click", () => {
      const rows = pp.querySelectorAll(".st");
      rows.forEach(r => r.classList.remove("on"));
      rows.forEach((r, i) => setTimeout(() => r.classList.add("on"), i * 650));
    });
    q.appendChild(run); body.append(pp, q);
  }
  render();
})();
