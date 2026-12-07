let cat = 'all';
let cart = [];

const parfums = [
  { n: "Sauvage Elixir", m: "Dior", p: 1450, g: "Homme", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800", notes: "Noix de muscade, Cannelle, Lavande" },
  { n: "Bleu de Chanel Parfum", m: "Chanel", p: 1650, g: "Homme", img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800", notes: "Citron, Gingembre, Cèdre" },
  { n: "Coco Mademoiselle Parfum", m: "Chanel", p: 1890, g: "Femme", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800", notes: "Orange, Jasmin, Patchouli" },
  { n: "Libre Parfum", m: "YSL", p: 1350, g: "Femme", img: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800", notes: "Lavande, Fleur d'oranger, Vanille" },
  { n: "Stronger With You Intensely", m: "Armani", p: 1250, g: "Homme", img: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800", notes: "Poivre, Caramel, Vanille" },
  { n: "1 Million Parfum", m: "Paco Rabanne", p: 1150, g: "Homme", img: "https://images.unsplash.com/photo-1610461888750-10bfc601b874?w=800", notes: "Cannelle, Cuir, Ambre" },
  { n: "Asad", m: "Lattafa", p: 350, g: "Homme", img: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800", notes: "Poivre noir, Ananas, Vanille" },
  { n: "Khamrah", m: "Lattafa", p: 380, g: "Mixte", img: "https://images.unsplash.com/photo-1583209814683-c023ddc875cc?w=800", notes: "Cannelle, Muscade, Vanille" },
  { n: "Hawas", m: "Rasasi", p: 420, g: "Homme", img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800", notes: "Bergamote, Cannelle, Musc" },
  { n: "9PM", m: "Afnan", p: 340, g: "Homme", img: "https://images.unsplash.com/photo-1594916982172-14e2c6b4d4b4?w=800", notes: "Pomme, Bergamote, Vanille" },
  { n: "Club de Nuit Intense", m: "Armaf", p: 390, g: "Homme", img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800", notes: "Citron, Cassis, Musc" },
  { n: "Yara", m: "Lattafa", p: 320, g: "Femme", img: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800", notes: "Orchidée, Vanille, Musc" }
];

function playClick() {
  try {
    let c = new (window.AudioContext || window.webkitAudioContext)();
    let o = c.createOscillator(), g = c.createGain();
    o.connect(g); g.connect(c.destination);
    o.frequency.value = 880; g.gain.value = 0.04;
    o.start(); o.stop(c.currentTime + 0.07);
  } catch (e) { }
}

function render() {
  let q = (document.getElementById('search').value || '').toLowerCase();
  let list = parfums.filter(p => (cat === 'all' || p.g === cat) && (p.n.toLowerCase().includes(q) || p.m.toLowerCase().includes(q)));
  document.getElementById('grid').innerHTML = list.map(p => `
    <div class="card" onclick="openParfum(${parfums.indexOf(p)})">
      <img src="${p.img}" onerror="this.src='https://images.unsplash.com/photo-1541643600914-78b084683601?w=800'">
      <div class="card-body">
        <h3>${p.n}</h3><small>${p.m} - ${p.g}</small>
        <div class="price">${p.p} DH</div>
        <p>PARFUM ORIGINAL - Tenue 12h+</p>
        <div class="card-btns">
          <button class="add" onclick="event.stopPropagation();addCart(${parfums.indexOf(p)})">Ajouter</button>
          <button class="detail" onclick="event.stopPropagation();openParfum(${parfums.indexOf(p)})">Voir détails</button>
        </div>
      </div>
    </div>`).join('') || '<p style="text-align:center">Aucun résultat</p>';

  document.getElementById('bestGrid').innerHTML = parfums.slice(0, 3).map((p, i) => `
    <div class="card" onclick="openParfum(${i})">
      <div style="background:#b26bff;color:#000;text-align:center;padding:6px;font-weight:900">🔥 BEST-SELLER</div>
      <img src="${p.img}">
      <div class="card-body"><h3>${p.n}</h3><div class="price">${p.p} DH</div>
      <div class="card-btns">
        <button class="add" onclick="event.stopPropagation();addCart(${i})">Ajouter</button>
        <button class="detail" onclick="event.stopPropagation();openParfum(${i})">Voir</button>
      </div></div>
    </div>`).join('');
}

function filterCat(c, el) {
  playClick();
  cat = c;
  document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  render();
}

function openParfum(i) {
  playClick();
  let p = parfums[i];
  document.getElementById('modalContent').innerHTML = `
    <img src="${p.img}">
    <h2 style="margin:12px 0 4px">${p.n}</h2>
    <p style="color:#aaa">${p.m} - ${p.g} - PARFUM ORIGINAL</p>
    <p style="color:#b26bff;font-size:24px;font-weight:900;margin:10px 0">${p.p} DH</p>
    <p style="color:#ccc;line-height:1.6">Notes : ${p.notes}<br>Tenue : 12h+ • Sillage : Fort • 100% Authentique</p>
    <a class="btn-gold" style="display:block;text-align:center;margin-top:14px;padding:14px" href="https://wa.me/212680081185?text=Bonjour, je veux commander ${encodeURIComponent(p.n)} - ${p.p} DH" target="_blank">Commander sur WhatsApp ↗</a>
    <button class="btn-dark" style="width:100%;margin-top:8px" onclick="closeModal()">Fermer</button>`;
  document.getElementById('modal').classList.add('open');
}

function openInfo(k) {
  playClick();
  let t = {
    originaux: ["100% Originaux", "Nos parfums sont 100% originaux, vérifiés par code-barres. Garantie remboursement si faux. Photo du produit avant envoi."],
    livraison: ["Livraison Rapide", "Casablanca 24h, autres villes 24-48h. Livraison 30 DH, gratuite dès 500 DH."],
    service: ["Service Client", "WhatsApp 0680081185, 7j/7 de 9h à 23h, réponse en 5 min."],
    paiement: ["Paiement à la livraison", "Vous payez en espèces quand vous recevez votre commande."]
  }[k];
  document.getElementById('modalContent').innerHTML = `<h2>${t[0]}</h2><p style="color:#ccc;line-height:1.7;margin:12px 0">${t[1]}</p><button class="btn-gold" style="width:100%;padding:13px" onclick="closeModal()">Fermer</button>`;
  document.getElementById('modal').classList.add('open');
}

function openReview(el) {
  playClick();
  document.getElementById('modalContent').innerHTML = `<h2>Avis Client</h2><div style="margin:12px 0">${el.innerHTML}</div><button class="btn-gold" style="width:100%;padding:12px" onclick="closeModal()">Fermer</button>`;
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

function toggleFaq(b) {
  playClick();
  let a = b.nextElementSibling;
  a.style.display = a.style.display === 'block' ? 'none' : 'block';
  b.querySelector('span').textContent = a.style.display === 'block' ? '-' : '+';
}

function goOrder() {
  playClick();
  document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
}

function addCart(i) {
  playClick();
  cart.push(parfums[i]);
  let total = cart.reduce((s, p) => s + p.p, 0);
  let bar = document.getElementById('cartBar');
  bar.style.display = 'flex';
  document.getElementById('cartText').textContent = `🛒 ${cart.length} article - ${total} DH • ${cart.map(p => p.n).join(', ')}`;
}

document.getElementById('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
render();

/* ===== PARTICULES ANIMEES ===== */
(function () {
  const c = document.getElementById('fx');
  if (!c) return;
  const x = c.getContext('2d');
  const colors = ['255,217,138', '255,143,199', '178,107,255'];
  let P = [];

  function resize() {
    c.width = innerWidth;
    c.height = innerHeight;
    const count = innerWidth < 700 ? 25 : 60; // qlil f tilifon bach tkhff
    P = Array.from({ length: count }, () => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: Math.random() * 2 + 0.5,
      s: Math.random() * 0.6 + 0.2,
      a: Math.random() * Math.PI * 2,
      col: colors[Math.floor(Math.random() * colors.length)]
    }));
  }

  function draw() {
    x.clearRect(0, 0, c.width, c.height);
    for (const p of P) {
      p.y -= p.s;
      p.a += 0.02;
      if (p.y < -5) { p.y = c.height + 5; p.x = Math.random() * c.width; }
      x.beginPath();
      x.arc(p.x + Math.sin(p.a) * 6, p.y, p.r, 0, Math.PI * 2);
      x.fillStyle = `rgba(${p.col},${0.3 + 0.5 * Math.abs(Math.sin(p.a))})`;
      x.shadowBlur = 8;
      x.shadowColor = `rgb(${p.col})`;
      x.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  addEventListener('resize', resize);
  draw();
})();