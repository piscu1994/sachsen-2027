(function () {
  "use strict";

  var D = window.DATEN || { feiertage: [], ferien: [], hinweise: [] };
  var liste = document.getElementById("liste");
  var zaehler = document.getElementById("zaehler");
  var filterEls = Array.prototype.slice.call(document.querySelectorAll(".f"));

  var FILTER = ["alle", "feiertage", "ferien"];
  var LABEL = { alle: "Todo", feiertage: "Feriados", ferien: "Ferien" };
  var SPEICHER = "sachsen2027.filter";

  var aktuellerFilter = "alle";
  var ausgewaehlt = 0;
  var karten = [];

  var MONATE = ["ene", "feb", "mar", "abr", "may", "jun",
                "jul", "ago", "sep", "oct", "nov", "dic"];
  var TAGE = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  var MONATE_LANG = ["enero", "febrero", "marzo", "abril", "mayo", "junio",
                     "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  // --- fechas -------------------------------------------------------------
  function parse(s) {
    var p = s.split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function heute() {
    var n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function tagDiff(a, b) {
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }
  function kurz(d) {
    return d.getDate() + ". " + MONATE[d.getMonth()];
  }
  function lang(d) {
    return TAGE[d.getDay()] + ", " + d.getDate() + ". " + MONATE_LANG[d.getMonth()];
  }

  function restText(von, bis) {
    var h = heute();
    var a = parse(von);
    var b = parse(bis);
    if (tagDiff(a, h) >= 0 && tagDiff(h, b) >= 0) return { t: "ahora", jetzt: true };
    var d = tagDiff(h, a);
    if (d === 0) return { t: "hoy", jetzt: true };
    if (d === 1) return { t: "mañana", jetzt: false };
    if (d > 1) return { t: "en " + d + " días", jetzt: false };
    return { t: "pasado", jetzt: false };
  }

  function datumsText(von, bis) {
    var a = parse(von), b = parse(bis);
    if (von === bis) {
      return lang(a) + " " + a.getFullYear();
    }
    var s = kurz(a) + " – " + kurz(b) + " " + a.getFullYear();
    if (a.getFullYear() !== b.getFullYear()) {
      s = kurz(a) + " " + a.getFullYear() + " – " + kurz(b) + " " + b.getFullYear();
    }
    var n = tagDiff(a, b) + 1;
    return s + " · " + n + " días";
  }

  // --- lista --------------------------------------------------------------
  function eintraege() {
    var out = [];
    if (aktuellerFilter === "alle" || aktuellerFilter === "feiertage") {
      D.feiertage.forEach(function (x) {
        out.push({ typ: "feiertage", name: x.name, von: x.von, bis: x.bis,
                   art: x.art, hinweis: x.hinweis });
      });
    }
    if (aktuellerFilter === "alle" || aktuellerFilter === "ferien") {
      D.ferien.forEach(function (x) {
        out.push({ typ: "ferien", name: x.name, von: x.von, bis: x.bis,
                   art: "ferien", hinweis: x.hinweis });
      });
    }
    out.sort(function (a, b) {
      if (a.von !== b.von) return a.von < b.von ? -1 : 1;
      return a.typ === b.typ ? 0 : (a.typ === "feiertage" ? -1 : 1);
    });
    return out;
  }

  function karteBauen(e, idx) {
    var el = document.createElement("div");
    el.className = "karte " + (e.typ === "feiertage" ? "f" : "v");
    el.setAttribute("data-i", String(idx));

    var z1 = document.createElement("div");
    z1.className = "zeile1";

    var t = document.createElement("div");
    t.className = "ktitel";
    t.textContent = e.name;

    var r = restText(e.von, e.bis);
    var rest = document.createElement("div");
    rest.className = "krest" + (r.jetzt ? " jetzt" : "");
    rest.textContent = r.t;

    z1.appendChild(t);
    z1.appendChild(rest);
    el.appendChild(z1);

    var d = document.createElement("div");
    d.className = "kdatum";
    d.textContent = datumsText(e.von, e.bis);
    el.appendChild(d);

    if (e.art === "regional" || e.hinweis) {
      var h = document.createElement("div");
      h.className = "khint";
      h.textContent = e.hinweis || (e.art === "regional" ? "Solo en algunas localidades" : "");
      if (h.textContent) el.appendChild(h);
    }
    return el;
  }

  function zeichnen() {
    liste.innerHTML = "";
    karten = [];
    ausgewaehlt = 0;

    var alle = eintraege();

    if (!alle.length) {
      var l = document.createElement("div");
      l.className = "leer";
      l.textContent = "Sin entradas.";
      liste.appendChild(l);
      zaehler.textContent = "";
      return;
    }

    // Dos secciones: primero feriados, después vacaciones escolares.
    var gruppen = [];
    if (aktuellerFilter === "alle" || aktuellerFilter === "feiertage") {
      gruppen.push({ titel: "FERIADOS", typ: "feiertage" });
    }
    if (aktuellerFilter === "alle" || aktuellerFilter === "ferien") {
      gruppen.push({ titel: "SCHULFERIEN", typ: "ferien" });
    }

    var idx = 0;
    gruppen.forEach(function (g) {
      var gh = document.createElement("div");
      gh.className = "gruppe";
      gh.textContent = g.titel;
      liste.appendChild(gh);
      alle.forEach(function (e) {
        if (e.typ !== g.typ) return;
        var k = karteBauen(e, idx);
        liste.appendChild(k);
        karten.push(k);
        idx++;
      });
    });

    var nF = 0, nV = 0;
    alle.forEach(function (e) { if (e.typ === "feiertage") nF++; else nV++; });
    zaehler.textContent = nF + " feriados · " + nV + " ferien";

    liste.scrollTop = 0;
  }

  // --- navegación ---------------------------------------------------------
  function markieren(i) {
    if (!karten.length) return;
    if (i < 0) i = 0;
    if (i > karten.length - 1) i = karten.length - 1;
    ausgewaehlt = i;
    karten.forEach(function (k, j) {
      k.classList.toggle("sel", j === i);
    });
    var k = karten[i];
    var oben = k.offsetTop;
    var unten = oben + k.offsetHeight;
    var sichtOben = liste.scrollTop;
    var sichtUnten = sichtOben + liste.clientHeight;
    if (oben < sichtOben) liste.scrollTop = oben - 4;
    else if (unten > sichtUnten) liste.scrollTop = unten - liste.clientHeight + 4;
  }

  function bewegen(dy) {
    markieren(ausgewaehlt + dy);
  }

  function filterSetzen(f) {
    if (FILTER.indexOf(f) === -1) f = "alle";
    aktuellerFilter = f;
    filterEls.forEach(function (el) {
      el.classList.toggle("an", el.getAttribute("data-f") === f);
    });
    zeichnen();
    speichern(f);
  }

  function filterWeiter() {
    var i = FILTER.indexOf(aktuellerFilter);
    filterSetzen(FILTER[(i + 1) % FILTER.length]);
  }

  // --- almacenamiento (con respaldo en localStorage) ----------------------
  function speichern(f) {
    try {
      if (window.creationStorage && window.creationStorage.plain) {
        window.creationStorage.plain.setItem(SPEICHER, btoa(f));
      } else if (window.localStorage) {
        window.localStorage.setItem(SPEICHER, f);
      }
    } catch (e) { /* sin almacenamiento: no pasa nada */ }
  }

  function laden() {
    try {
      if (window.creationStorage && window.creationStorage.plain) {
        var p = window.creationStorage.plain.getItem(SPEICHER);
        if (p && typeof p.then === "function") {
          p.then(function (raw) {
            if (raw) filterSetzen(atob(raw));
          }).catch(function () { });
          return;
        }
        if (p) { filterSetzen(atob(p)); return; }
      }
      if (window.localStorage) {
        var v = window.localStorage.getItem(SPEICHER);
        if (v) { filterSetzen(v); return; }
      }
    } catch (e) { /* ignorar */ }
    filterSetzen("alle");
  }

  // --- eventos del dispositivo -------------------------------------------
  window.addEventListener("scrollDown", function () {
    markieren(ausgewaehlt + 1);
  });
  window.addEventListener("scrollUp", function () {
    markieren(ausgewaehlt - 1);
  });
  window.addEventListener("sideClick", function () {
    filterWeiter();
  });
  window.addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowDown") { markieren(ausgewaehlt + 1); ev.preventDefault(); }
    else if (ev.key === "ArrowUp") { markieren(ausgewaehlt - 1); ev.preventDefault(); }
    else if (ev.key === " " || ev.key === "Enter") { filterWeiter(); ev.preventDefault(); }
  });

  filterEls.forEach(function (el) {
    el.addEventListener("click", function () {
      filterSetzen(el.getAttribute("data-f"));
    });
  });

  // rueda / gesto en navegador de escritorio
  liste.addEventListener("wheel", function (ev) {
    ev.preventDefault();
    markieren(ausgewaehlt + (ev.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  // defensa: si los datos faltan, avisar en vez de quedar en blanco
  if (!D.feiertage.length && !D.ferien.length) {
    liste.innerHTML = '<div class="fehler">Datos no disponibles.</div>';
    zaehler.textContent = "";
    return;
  }

  laden();
  liste.scrollTop = 0;
  ausgewaehlt = 0;
  if (window.requestAnimationFrame) {
    window.requestAnimationFrame(function () {
      liste.scrollTop = 0;
      markieren(0);
    });
  } else {
    markieren(0);
  }
})();
