const API_CONFIG = {
      baseUrl: "https://YOUR-RENDER-SERVICE.onrender.com",
      verifyIdPath: "/api/verify-id",
      orderTopupPath: "/api/order-and-topup"
    };

    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) { try { tg.ready(); tg.expand(); } catch (e) {} }

    const IMAGES = {
      pubg: "d700358872ea04fd5639226cd072d148.jpg",
      uc: "b0f92b68b7b143701d69c4a64fc31088.jpg",
      prime: "dba54ef63784faf071be9f6ff540c3e6.jpg",
      mythic: "b0f92b68b7b143701d69c4a64fc31088.jpg",
      freefire: "35bb5af231507e04fa472687d360b560.jpg",
      codm: "1be7801dfa5923d71cd1a15ce2684999.jpg",
      tiktok: "5d63c857404bab94c94a3f5b719628f2.jpg",
      cbe: "c34c9dbe2c4399ae7b16e460bde00818.jpg",
      telebirr: "c20328f3256d20e28b13dc2429e53d23.jpg"
    };

    const PAYMENTS = [
      { id: "cbe", title: "CBE", account: "1000670104994", holder: "MELAKU MESAY", img: IMAGES.cbe },
      { id: "telebirr", title: "Telebirr", account: "0907981883", holder: "MASAMO", img: IMAGES.telebirr }
    ];

    const GAMES = [
      {
        id: "pubg", name: "PUBG Mobile", sub: "UC • Prime • Mythic", img: IMAGES.pubg, ph: "e.g. 5123456789",
        categories: {
          uc: [
            { name: "60 UC", price: 200, img: IMAGES.uc }, { name: "120 UC", price: 380, img: IMAGES.uc },
            { name: "180 UC", price: 550, img: IMAGES.uc }, { name: "325 UC", price: 930, img: IMAGES.uc },
            { name: "385 UC", price: 1100, img: IMAGES.uc }, { name: "660 UC", price: 1800, img: IMAGES.uc },
            { name: "720 UC", price: 2000, img: IMAGES.uc }, { name: "780 UC", price: 2150, img: IMAGES.uc },
            { name: "985 UC", price: 2750, img: IMAGES.uc }, { name: "1800 UC", price: 4450, img: IMAGES.uc },
            { name: "2125 UC", price: 5400, img: IMAGES.uc }, { name: "3850 UC", price: 9000, img: IMAGES.uc }
          ],
          prime: [
            { name: "Prime (1M)", price: 200, img: IMAGES.prime }, { name: "Prime (3M)", price: 650, img: IMAGES.prime },
            { name: "Prime Plus (1M)", price: 1800, img: IMAGES.prime }, { name: "Prime (12M)", price: 2250, img: IMAGES.prime },
            { name: "Prime Plus (6M)", price: 10800, img: IMAGES.prime }, { name: "Prime Plus (12M)", price: 21500, img: IMAGES.prime }
          ],
          mythic: [{ name: "Mythic Emblem Pack", price: 770, img: IMAGES.mythic }]
        }
      },
      {
        id: "freefire", name: "Free Fire", sub: "Diamonds", img: IMAGES.freefire, ph: "e.g. 1234567890",
        packages: [
          { name: "110 Diamonds", price: 250, img: IMAGES.freefire }, { name: "231 Diamonds", price: 500, img: IMAGES.freefire },
          { name: "583 Diamonds", price: 1000, img: IMAGES.freefire }, { name: "1188 Diamonds", price: 2000, img: IMAGES.freefire },
          { name: "2420 Diamonds", price: 3900, img: IMAGES.freefire }
        ]
      },
      {
        id: "codm", name: "COD Mobile", sub: "CP Top-Up", img: IMAGES.codm, ph: "e.g. 6741234567890",
        packages: [
          { name: "420 CP", price: 1000, img: IMAGES.codm }, { name: "880 CP", price: 2000, img: IMAGES.codm },
          { name: "2,400 CP", price: 5000, img: IMAGES.codm }, { name: "5,000 CP", price: 10000, img: IMAGES.codm },
          { name: "10,800 CP", price: 20000, img: IMAGES.codm }
        ]
      },
      {
        id: "tiktok", name: "TikTok Coins", sub: "Username", img: IMAGES.tiktok, ph: "e.g. @username",
        packages: [
          { name: "100 Coins", price: 300, img: IMAGES.tiktok }, { name: "200 Coins", price: 500, img: IMAGES.tiktok },
          { name: "250 Coins", price: 620, img: IMAGES.tiktok }, { name: "300 Coins", price: 750, img: IMAGES.tiktok },
          { name: "500 Coins", price: 1200, img: IMAGES.tiktok }, { name: "800 Coins", price: 1800, img: IMAGES.tiktok },
          { name: "1,000 Coins", price: 2250, img: IMAGES.tiktok }, { name: "1,500 Coins", price: 3400, img: IMAGES.tiktok },
          { name: "2,000 Coins", price: 4500, img: IMAGES.tiktok }, { name: "2,500 Coins", price: 5700, img: IMAGES.tiktok },
          { name: "3,000 Coins", price: 6900, img: IMAGES.tiktok }, { name: "4,000 Coins", price: 8950, img: IMAGES.tiktok }
        ]
      }
    ];

    let lang = "am", game = null, tab = "uc", pkg = null, pay = PAYMENTS[0], verified = false, nick = "";
    const el = id => document.getElementById(id);

    function toast(m) {
      const t = el("toast"); t.textContent = m; t.classList.add("show");
      clearTimeout(window.__t); window.__t = setTimeout(() => t.classList.remove("show"), 2000);
    }

    function copyAcc(acc, title) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(acc).catch(() => {});
      toast(`${title}: ${acc}`);
    }

    function renderGames() {
      el("gameGrid").innerHTML = GAMES.map(g => `
        <button class="game-card" type="button" onclick="openGame('${g.id}')">
          <div class="game-img-wrap">
            <img src="${g.img}" alt="${g.name}" onerror="this.style.display='none';" />
          </div>
          <div class="game-name">${g.name}</div>
          <div class="game-sub">${g.sub}</div>
          <span class="game-open">OPEN &gt;</span>
        </button>
      `).join("");
    }

    function pkgs() { return game.id === "pubg" ? game.categories[tab] : game.packages; }

    function renderPkgs() {
      el("pkgList").innerHTML = pkgs().map((p, i) => `
        <div class="pkg ${pkg && pkg.name === p.name ? "sel" : ""}" onclick="pickPkg(${i})">
          <div class="pkg-left">
            <img class="pkg-img" src="${p.img || game.img}" alt="${p.name}" onerror="this.style.display='none';" />
            <div><b>${p.name}</b></div>
          </div>
          <div class="price">${p.price ? p.price.toLocaleString() + " ETB" : "TBD"}</div>
        </div>
      `).join("");
    }

    function renderPays() {
      el("payList").innerHTML = PAYMENTS.map(x => `
        <div class="pay-card ${pay.id === x.id ? "sel" : ""}" onclick="pickPay('${x.id}')">
          <div class="pay-left">
            <img class="pay-img" src="${x.img}" alt="${x.title}" onerror="this.style.display='none';" />
            <div>
              <div style="font-size:13px;font-weight:800;">${x.title}</div>
              <div style="font-size:14px;color:var(--cyan);font-weight:700;">${x.account}</div>
              <div style="font-size:11px;color:var(--muted);">${x.holder}</div>
            </div>
          </div>
          <button class="btn btn-cyan" type="button" onclick="event.stopPropagation();copyAcc('${x.account}','${x.title}')">Copy</button>
        </div>
      `).join("");
    }

    function syncOrder() {
      const flow = el("flowContainer");
      const pkgList = el("pkgList");
      const idPanel = el("idPanel");
      const payPanel = el("payPanel");

      // Package -> ID Check -> Payment Method (ID Check is always placed above Payment Method)
      flow.appendChild(pkgList);
      flow.appendChild(idPanel);
      flow.appendChild(payPanel);

      const hasPkg = Boolean(pkg);
      el("p1").className = "pill " + (hasPkg ? "done" : "active");
      el("p2").className = "pill " + (verified ? "done" : (hasPkg ? "active" : ""));
      el("p3").className = "pill " + (verified ? "active" : "");
      idPanel.classList.toggle("hidden", !hasPkg);
      payPanel.classList.toggle("hidden", !(hasPkg && verified));
      el("submitBtn").disabled = !(game && pkg && verified && el("txInp").value.trim().length >= 4);
    }

    window.openGame = function(id) {
      game = GAMES.find(g => g.id === id); tab = "uc"; pkg = null; verified = false; nick = "";
      el("gameTitle").textContent = game.name;
      el("idInp").value = ""; el("idInp").placeholder = game.ph; el("txInp").value = "";
      el("verifyMsg").textContent = "Package ከመረጡ በኋላ ID አስገብተው Check ID ይጫኑ።";
      el("receipt").classList.remove("show");
      el("pubgTabs").classList.toggle("hidden", game.id !== "pubg");
      document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === "uc"));
      renderPkgs(); renderPays(); syncOrder();
      el("gamesSec").classList.add("hidden"); el("storeSec").classList.remove("hidden");
    };

    window.pickPkg = function(i) {
      pkg = pkgs()[i];
      verified = false; nick = "";
      el("idInp").value = ""; el("txInp").value = "";
      el("verifyMsg").textContent = `Selected: ${pkg.name} — አሁን ID አስገብተው Check ID ይጫኑ።`;
      el("receipt").classList.remove("show");
      renderPkgs(); syncOrder();
    };

    window.pickPay = function(id) { pay = PAYMENTS.find(x => x.id === id); renderPays(); syncOrder(); };

    el("pubgTabs").addEventListener("click", e => {
      const b = e.target.closest(".tab"); if (!b) return;
      tab = b.dataset.tab; pkg = null; verified = false; nick = "";
      el("idInp").value = ""; el("txInp").value = "";
      el("verifyMsg").textContent = "Package ከመረጡ በኋላ ID አስገብተው Check ID ይጫኑ።";
      document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === b));
      renderPkgs(); syncOrder();
    });

    el("backBtn").addEventListener("click", () => { el("storeSec").classList.add("hidden"); el("gamesSec").classList.remove("hidden"); });
    el("idInp").addEventListener("input", () => { verified = false; nick = ""; el("verifyMsg").textContent = "ID ተቀይሯል — እንደገና Check ID ይጫኑ።"; syncOrder(); });
    el("txInp").addEventListener("input", syncOrder);

    el("verifyBtn").addEventListener("click", async () => {
      if (!pkg) return toast("መጀመሪያ Package ይምረጡ");
      const pid = el("idInp").value.trim();
      if (pid.length < 3) return toast("Username / ID ያስገቡ");
      el("verifyMsg").textContent = "Checking ID...";
      try {
        if (!API_CONFIG.baseUrl.includes("YOUR-RENDER-SERVICE")) {
          const r = await fetch(API_CONFIG.baseUrl + API_CONFIG.verifyIdPath, {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ game: game.id, playerId: pid })
          });
          const d = await r.json();
          if (!d.valid) { verified = false; el("verifyMsg").textContent = "❌ ID አልተገኘም"; return syncOrder(); }
          nick = d.nickname || pid;
        } else {
          nick = pid;
        }
        verified = true;
        el("verifyMsg").textContent = `✅ Verified: ${nick} — Payment Method ተከፍቷል`;
        syncOrder();
      } catch {
        verified = false; el("verifyMsg").textContent = "⚠️ Verify API error"; syncOrder();
      }
    });

    el("submitBtn").addEventListener("click", async () => {
      const code = "ALX-" + Math.floor(100000 + Math.random() * 900000);
      const payload = {
        orderCode: code, game: game.id, category: game.id === "pubg" ? tab : "default",
        package: pkg.name, price: pkg.price, playerId: el("idInp").value.trim(),
        nickname: nick, paymentMethod: pay.id, txRef: el("txInp").value.trim()
      };
      let status = "Pending API link";
      if (!API_CONFIG.baseUrl.includes("YOUR-RENDER-SERVICE")) {
        try {
          const r = await fetch(API_CONFIG.baseUrl + API_CONFIG.orderTopupPath, {
            method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
          });
          const d = await r.json(); status = d.status || "Submitted";
        } catch { status = "API error"; }
      }
      el("receipt").innerHTML = `<b>✅ ${code} (${status})</b><br>${game.name} • ${pkg.name} (${pkg.price} ETB)<br>ID: ${payload.playerId} (${nick})<br>Pay: ${pay.title} ${pay.account} • TX: ${payload.txRef}`;
      el("receipt").classList.add("show");
      if (tg && tg.sendData) { try { tg.sendData(JSON.stringify(payload)); } catch (e) {} }
    });

    el("langBtn").addEventListener("click", () => {
      lang = lang === "am" ? "en" : "am";
      el("submitBtn").textContent = lang === "am" ? "ትዕዛዝ ያረጋግጡ" : "Confirm Order";
    });

    renderGames();
