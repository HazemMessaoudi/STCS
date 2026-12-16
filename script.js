/* ============================================
   STCS — Scripts du site (FR + AR)
   Les produits, prix et photos viennent de products.js
   ============================================ */

const LANG = document.documentElement.lang === "ar" ? "ar" : "fr";
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const WHATSAPP_NUMBER = "21628545844";

const I18N = {
  fr: {
    currency: "DT",
    invalidQty: "Veuillez saisir une longueur ou une quantité valide.",
    perimeter: "Périmètre",
    quantity: "Quantité",
    meter: "m",
    kg: "kg",
    pieces: " pcs",
    remove: "Supprimer",
    prevImg: "Image précédente",
    nextImg: "Image suivante",
    showImg: (i) => `Afficher l'image ${i}`,
    galleryAlt: (i, n) => `Réalisation STCS — photo ${i} sur ${n}`,
    lightboxAlt: (i, n) => `Réalisation STCS — photo ${i} sur ${n} (agrandie)`,
    waTitle: "*DEMANDE DE DEVIS — STCS*",
    waNum: "Devis N°",
    waDate: "Date",
    waClient: "Client",
    waTel: "Téléphone",
    waRegion: "Gouvernorat",
    waAddr: "Adresse",
    waTotal: "*TOTAL TTC*",
    waConfirm: "Je confirme cette demande. Merci de me recontacter pour la livraison.",
    needItem: "Ajoutez au moins un article au devis.",
    needClient: "Veuillez indiquer votre nom et votre gouvernorat de livraison.",
    waSociete: "Société / MF",
    waPaiement: "Paiement",
    kitFor: (p) => `(pour ${p} m)`,
    kitAdded: "Ajouté",
    imgDownload: "Télécharger l'image",
    imgShare: "Partager l'image",
    imgTitle: "DEVIS",
    imgValidity: "Validité : 15 jours",
    imgClient: "Client",
    imgCompany: "Société Tunisienne de Clôture & Sécurité",
    imgPerimeter: "pour",
    calcModel: "Modèle",
    calcQty: "Quantité",
    calcTotal: "Total",
    calcAdd: "+ Devis",
    calcAddLabel: (n) => `Ajouter ${n} au devis`,
    calcPerM: (x) => `${x} DT/m`,
    calcPerKg: (x) => `≈ ${x} m/kg`,
    addToQuote: "+ Devis",
    addToQuoteLabel: (name) => `Ajouter ${name} au devis`,
    seeProduct: "Voir la fiche produit",
    hint: { length: "Périmètre à clôturer, en mètres (ex : 120)", weight: "Poids souhaité, en kg (ex : 15)", count: "Nombre de pièces (ex : 10)" }
  },
  ar: {
    currency: "د.ت",
    invalidQty: "الرجاء إدخال طول أو كمية صحيحة.",
    perimeter: "المحيط",
    quantity: "الكمية",
    meter: "م",
    kg: "كغ",
    pieces: " قطعة",
    remove: "حذف",
    prevImg: "الصورة السابقة",
    nextImg: "الصورة التالية",
    showImg: (i) => `عرض الصورة ${i}`,
    galleryAlt: (i, n) => `إنجاز STCS — صورة ${i} من ${n}`,
    lightboxAlt: (i, n) => `إنجاز STCS — صورة ${i} من ${n} (مكبرة)`,
    waTitle: "*طلب تسعيرة — STCS*",
    waNum: "رقم التسعيرة",
    waDate: "التاريخ",
    waClient: "الحريف",
    waTel: "الهاتف",
    waRegion: "الولاية",
    waAddr: "العنوان",
    waTotal: "*المجموع بكل الأداءات*",
    waConfirm: "أؤكد هذا الطلب. الرجاء الاتصال بي لتنسيق التوصيل.",
    needItem: "أضف منتوجاً واحداً على الأقل إلى التسعيرة.",
    needClient: "الرجاء إدخال الاسم وولاية التوصيل.",
    waSociete: "الشركة / المعرف الجبائي",
    waPaiement: "طريقة الدفع",
    kitFor: (p) => `(لـ ${p} م)`,
    kitAdded: "تمت الإضافة",
    imgDownload: "تحميل الصورة",
    imgShare: "مشاركة الصورة",
    imgTitle: "تسعيرة",
    imgValidity: "الصلوحية: 15 يوم",
    imgClient: "الحريف",
    imgCompany: "الشركة التونسية للتسييج والأمان",
    imgPerimeter: "لـ",
    calcModel: "النوع",
    calcQty: "الكمية",
    calcTotal: "المجموع",
    calcAdd: "+ تسعيرة",
    calcAddLabel: (n) => `زيد ${n} للتسعيرة`,
    calcPerM: (x) => `${x} د.ت/م`,
    calcPerKg: (x) => `≈ ${x} م/كغ`,
    addToQuote: "+ تسعيرة",
    addToQuoteLabel: (name) => `إضافة ${name} إلى التسعيرة`,
    seeProduct: "عرض صفحة المنتج",
    hint: { length: "المحيط المراد تسييجه بالمتر (مثال: 120)", weight: "الوزن المطلوب بالكغ (مثال: 15)", count: "عدد القطع (مثال: 10)" }
  }
};
const T = I18N[LANG];

// Les 24 gouvernorats (pour la livraison)
const GOUVERNORATS = [
  ["Ariana", "أريانة"], ["Béja", "باجة"], ["Ben Arous", "بن عروس"], ["Bizerte", "بنزرت"],
  ["Gabès", "قابس"], ["Gafsa", "قفصة"], ["Jendouba", "جندوبة"], ["Kairouan", "القيروان"],
  ["Kasserine", "القصرين"], ["Kébili", "قبلي"], ["Le Kef", "الكاف"], ["Mahdia", "المهدية"],
  ["La Manouba", "منوبة"], ["Médenine", "مدنين"], ["Monastir", "المنستير"], ["Nabeul", "نابل"],
  ["Sfax", "صفاقس"], ["Sidi Bouzid", "سيدي بوزيد"], ["Siliana", "سليانة"], ["Sousse", "سوسة"],
  ["Tataouine", "تطاوين"], ["Tozeur", "توزر"], ["Tunis", "تونس"], ["Zaghouan", "زغوان"]
];

// Adresse de la fiche produit (ex. grillage-simple-torsion.html / grillage-simple-torsion-ar.html)
const productPageUrl = (p) => `${p.slug}${LANG === "ar" ? "-ar" : ""}.html`;

// Prix en millimes (3 décimales) pour les produits marqués « millimes » (tiges : 0.800, 3.150…)
const formatPrice = (n, p) => (p && p.millimes ? n.toFixed(3) : String(n));
const formatTotal = (n) => n.toFixed(2) + " DT";

// -----------------------------------------------------
// DÉFILEMENT FLUIDE (Lenis) + verrouillage pour les fenêtres
// -----------------------------------------------------
let lenis = null;

function lockScroll() {
  document.body.style.overflow = "hidden";
  if (lenis) lenis.stop();
}

function unlockScroll() {
  document.body.style.overflow = "";
  if (lenis) lenis.start();
}

// -----------------------------------------------------
// FENÊTRES (modale devis + lightbox) : Échap, focus, clavier
// -----------------------------------------------------
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])';
let activeDialog = null;
let lastFocused = null;

function openDialog(el, openClass) {
  if (!el) return;
  lastFocused = document.activeElement;
  activeDialog = { el, openClass };
  el.classList.add(openClass);
  el.setAttribute("aria-hidden", "false");
  lockScroll();
  const first = el.querySelector("[data-autofocus]") || el.querySelector(FOCUSABLE);
  if (first) first.focus({ preventScroll: true });
}

function closeDialog() {
  if (!activeDialog) return;
  const { el, openClass } = activeDialog;
  el.classList.remove(openClass);
  el.setAttribute("aria-hidden", "true");
  activeDialog = null;
  unlockScroll();
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus({ preventScroll: true });
}

document.addEventListener("keydown", (e) => {
  if (!activeDialog) return;
  const popKit = typeof kitPopOuverte === "function" && kitPopOuverte() ? document.getElementById("kit-pop") : null;
  if (e.key === "Escape") {
    e.preventDefault();
    if (popKit) fermerKitPop(); else closeDialog();
    return;
  }
  if (e.key === "Tab") {
    // Garde le focus à l'intérieur de la fenêtre ouverte
    const items = [...(popKit || activeDialog.el).querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// -----------------------------------------------------
// RENDU DU CATALOGUE (cartes + calculateur) depuis products.js
// -----------------------------------------------------
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "text") node.textContent = v;
    else if (k === "class") node.className = v;
    else node.setAttribute(k, v === true ? "" : v);
  }
  for (const c of [].concat(children)) if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  return node;
}

function renderProductCard(p, { linkToPage = true } = {}) {
  const n = p.images.length;
  const slides = p.images.map((img, i) =>
    el("div", { class: "carousel-slide" }, [
      el("img", {
        src: `assets/products/${img}.webp`,
        alt: n > 1 ? `${p.name[LANG]} — ${i + 1}/${n}` : p.name[LANG],
        loading: "lazy",
        decoding: "async",
        width: 600,
        height: 450
      })
    ])
  );

  const media = el("div", { class: "pc-media" }, [el("div", { class: "carousel-container" }, slides)]);
  if (n > 1) {
    media.appendChild(el("button", { type: "button", class: "carousel-btn carousel-prev", "aria-label": T.prevImg, text: "❮" }));
    media.appendChild(el("button", { type: "button", class: "carousel-btn carousel-next", "aria-label": T.nextImg, text: "❯" }));
    media.appendChild(
      el("div", { class: "carousel-dots" },
        p.images.map((_, i) =>
          el("button", { type: "button", class: "carousel-dot" + (i === 0 ? " active" : ""), "aria-label": T.showImg(i + 1), "aria-current": i === 0 ? "true" : null })
        )
      )
    );
  }

  const specs = el("div", { class: "product-specs-list" },
    p.variants.map((v) =>
      el("div", { class: "spec-row" }, [
        el("span", { text: v.spec[LANG] }),
        el("div", { class: "spec-actions" }, [
          el("strong", { class: "spec-price", text: `${formatPrice(v.price, p)} ${T.currency} / ${p.unit[LANG]}` }),
          el("button", { type: "button", class: "spec-add", "data-variant": v.id, "aria-label": T.addToQuoteLabel(v.option[LANG]), text: T.addToQuote })
        ])
      ])
    )
  );

  return el("article", { class: "product-card", "data-cat": p.cat, "data-subcat": p.subcat || null }, [
    media,
    el("div", { class: "pc-body" }, [
      el("div", {}, [
        el("span", { class: "pc-cat", text: p.catLabel[LANG] }),
        el("h3", {}, [linkToPage ? el("a", { href: productPageUrl(p), text: p.name[LANG] }) : p.name[LANG]]),
        el("p", { text: p.desc[LANG] }),
        linkToPage ? el("a", { class: "pc-link", href: productPageUrl(p), text: `${T.seeProduct} →` }) : null
      ]),
      specs
    ])
  ]);
}

// Grille tarifaire (page d'accueil) : toutes les lignes de prix, regroupées par produit
function renderPriceBoard(board) {
  STCS_PRODUCTS.forEach((p) => {
    board.appendChild(
      el("div", { class: "pb-block" }, [
        el("div", { class: "pb-head" }, [
          el("h3", {}, [el("a", { href: productPageUrl(p), text: p.name[LANG] })]),
          el("span", { class: "pb-unit", text: `${T.currency} / ${p.unit[LANG]}` })
        ]),
        ...p.variants.map((v) =>
          el("div", { class: "pb-row" }, [
            el("span", { class: "pb-spec", text: v.spec[LANG] }),
            el("strong", { class: "pb-price", dir: "ltr" }, [formatPrice(v.price, p), el("small", { text: T.currency })])
          ])
        )
      ])
    );
  });
}

function renderQuoteOptions(select) {
  const groups = new Map();
  STCS_PRODUCTS.forEach((p) => {
    const label = p.group[LANG];
    if (!groups.has(label)) groups.set(label, el("optgroup", { label }));
    const og = groups.get(label);
    p.variants.forEach((v) => {
      const perKg = p.measure === "weight" || p.measure === "count" ? ` / ${p.unit[LANG]}` : "";
      og.appendChild(el("option", { value: v.id, text: `${v.option[LANG]} - ${formatPrice(v.price, p)} ${T.currency}${perKg}` }));
    });
  });
  groups.forEach((og) => select.appendChild(og));
}

function findVariant(id) {
  for (const p of STCS_PRODUCTS) {
    const v = p.variants.find((x) => x.id === id);
    if (v) return { product: p, variant: v };
  }
  return null;
}

// -----------------------------------------------------
// PANIER DE DEVIS (MULTI-ARTICLES)
// -----------------------------------------------------
const panierDevis = [];

function lignePanier(item) {
  const { product, variant } = findVariant(item.id);
  const m = product.measure;
  return {
    nom: variant.option[LANG],
    label: m === "length" ? T.perimeter : T.quantity,
    symbol: m === "weight" ? T.kg : m === "count" ? T.pieces : T.meter,
    unite: product.cartUnit[LANG]
  };
}

function ajouterArticleDevis() {
  const select = document.getElementById("devis-produit");
  const input = document.getElementById("devis-longueur");
  const valeur = parseFloat(String(input.value).replace(",", "."));

  if (isNaN(valeur) || valeur <= 0) {
    alert(T.invalidQty);
    input.focus();
    return;
  }

  const found = findVariant(select.value);
  if (!found) return;
  const { product, variant } = found;

  // Rouleaux / bobines : arrondi à l'unité supérieure. Fil au kg : poids exact. Pièces : nombre entier.
  const quantite = product.measure === "weight"
    ? Math.round(valeur * 100) / 100
    : product.measure === "count"
      ? Math.ceil(valeur)
      : Math.ceil(valeur / variant.cover);

  ajouterAuPanier(variant.id, valeur, quantite);
  input.value = "";
  afficherPanier();
  if (product.cat === "grillages") proposerKit();
}

// -----------------------------------------------------
// CALCULATEUR DES FICHES TECHNIQUES (pages produit)
// -----------------------------------------------------
function renderCalc(box, p) {
  const t = I18N[LANG];
  const vals = {};
  const form = document.createElement("div");
  form.className = "calc-inputs";
  p.calc.inputs.forEach((inp) => {
    vals[inp.key] = inp.def;
    const lab = document.createElement("label");
    lab.className = "calc-field";
    const span = document.createElement("span");
    span.textContent = inp.label[LANG];
    const input = document.createElement("input");
    input.type = "number";
    input.inputMode = "decimal";
    input.min = "0";
    input.step = inp.step || "any";
    input.value = inp.def;
    input.addEventListener("input", () => { vals[inp.key] = Math.max(0, parseFloat(input.value) || 0); draw(); });
    lab.append(span, input);
    form.appendChild(lab);
  });

  const table = document.createElement("table");
  table.className = "calc-table";
  box.append(form, table);

  function draw() {
    const unit = " " + (p.measure === "weight" ? t.kg : p.cartUnit[LANG]);
    const rows = p.variants.map((v) => {
      const q = p.calc.qty(v, vals);
      const total = Math.round(q * v.price * 100) / 100;
      let extra = "";
      if (p.measure === "length" && v.cover > 1) extra = t.calcPerM((v.price / v.cover).toFixed(2));
      if (v.dia && typeof STCS_FIL_MPK === "function") extra = t.calcPerKg(STCS_FIL_MPK(v.dia).toFixed(1));
      if (v.rod) extra = t.calcPerM((v.price / v.rod).toFixed(3));
      return `<tr>
        <td><strong>${v.spec[LANG]}</strong>${extra ? `<small>${extra}</small>` : ""}</td>
        <td class="calc-q">${q > 0 ? q + unit : "—"}</td>
        <td class="calc-t">${q > 0 ? formatTotal(total) : "—"}</td>
        <td><button type="button" class="calc-add" data-id="${v.id}" data-q="${q}" ${q > 0 ? "" : "disabled"} aria-label="${t.calcAddLabel(v.option[LANG])}">${t.calcAdd}</button></td>
      </tr>`;
    }).join("");
    table.innerHTML = `<thead><tr><th>${t.calcModel}</th><th>${t.calcQty}</th><th>${t.calcTotal}</th><th></th></tr></thead><tbody>${rows}</tbody>`;
  }
  draw();

  table.addEventListener("click", (e) => {
    const btn = e.target.closest(".calc-add");
    if (!btn) return;
    const q = parseFloat(btn.dataset.q);
    if (!(q > 0)) return;
    ajouterAuPanier(btn.dataset.id, p.calc.valeur(vals, q), q);
    afficherPanier();
    const modale = document.getElementById("modale-devis");
    if (modale) openDialog(modale, "is-open");
    if (p.cat === "grillages") proposerKit();
  });
}

function ajouterAuPanier(id, valeur, quantite) {
  const { variant } = findVariant(id);
  panierDevis.push({ id, valeur, quantite, prixTotal: Math.round(quantite * variant.price * 100) / 100 });
}

// -----------------------------------------------------
// KIT PROPOSÉ (fil de tension, tendeurs, fil d'attache)
// calculé à partir du périmètre total des grillages du panier
// -----------------------------------------------------
function perimetreGrillage() {
  return panierDevis.reduce((p, a) => {
    const f = findVariant(a.id);
    return f && f.product.cat === "grillages" && f.product.measure === "length" && f.product.subcat !== "rigide" ? p + a.valeur : p;
  }, 0);
}

function propositionsKit() {
  if (typeof STCS_KIT === "undefined") return [];
  const P = perimetreGrillage();
  if (P <= 0) return [];
  const dejaLa = new Set(panierDevis.map((a) => a.id));
  return STCS_KIT
    .filter((k) => !dejaLa.has(k.id) && findVariant(k.id))
    .map((k) => {
      const { product, variant } = findVariant(k.id);
      const q = k.qty(P);
      return { id: k.id, why: k.why[LANG], nom: variant.option[LANG], quantite: q, unite: product.cartUnit[LANG], prix: Math.round(q * variant.price * 100) / 100 };
    });
}

function afficherKit() {
  const box = document.getElementById("devis-kit");
  const liste = document.getElementById("devis-kit-liste");
  if (!box || !liste) return;
  const props = propositionsKit();
  box.hidden = props.length === 0;
  liste.textContent = "";
  if (!props.length) return;
  document.getElementById("devis-kit-p").textContent = T.kitFor(perimetreGrillage());
  props.forEach((k) => {
    liste.appendChild(el("li", {}, [
      el("label", {}, [
        el("input", { type: "checkbox", checked: "", "data-kit": k.id, "data-qty": k.quantite }),
        el("span", { class: "kit-nom" }, [el("strong", { text: k.nom }), el("small", { text: k.why })]),
        el("span", { class: "kit-qte", text: `${k.quantite} ${k.unite}` }),
        el("span", { class: "kit-prix", dir: "ltr", text: formatTotal(k.prix) })
      ])
    ]));
  });
}

function ajouterKit() {
  const coches = document.querySelectorAll("#devis-kit-liste input[data-kit]:checked");
  coches.forEach((c) => {
    const q = Number(c.dataset.qty);
    ajouterAuPanier(c.dataset.kit, q, q);
  });
  if (coches.length) afficherPanier();
  fermerKitPop();
}

// Fenêtre « Complétez votre clôture » : s'ouvre quand un grillage est ajouté.
// Refusée, la proposition reste à sa place habituelle, sous le tableau.
let kitPerimVu = 0;
let kitPlace = null;

function kitPopOuverte() {
  const pop = document.getElementById("kit-pop");
  return !!pop && !pop.hidden;
}

function proposerKit() {
  const pop = document.getElementById("kit-pop");
  const box = document.getElementById("devis-kit");
  if (!pop || !box) return;
  const P = perimetreGrillage();
  if (P <= kitPerimVu) return;
  kitPerimVu = P;
  afficherKit();
  if (box.hidden) return;
  if (!kitPlace) kitPlace = { parent: box.parentNode, next: box.nextSibling };
  pop.querySelector(".kit-pop-box").appendChild(box);
  pop.hidden = false;
  const btn = document.getElementById("devis-kit-ajouter");
  if (btn) btn.focus({ preventScroll: true });
}

function fermerKitPop() {
  const pop = document.getElementById("kit-pop");
  const box = document.getElementById("devis-kit");
  if (!pop || pop.hidden) return;
  if (kitPlace) kitPlace.parent.insertBefore(box, kitPlace.next);
  pop.hidden = true;
  afficherKit();
  const zone = document.getElementById("zone-panier");
  if (zone) zone.scrollIntoView({ block: "nearest" });
}

function afficherPanier() {
  const liste = document.getElementById("panier-liste");
  const totalPrix = document.getElementById("panier-total-prix");
  const vide = document.getElementById("panier-vide");

  liste.textContent = "";
  let total = 0;

  panierDevis.forEach((article, index) => {
    total += article.prixTotal;
    const l = lignePanier(article);
    const { variant } = findVariant(article.id);
    liste.appendChild(
      el("tr", {}, [
        el("td", {}, [
          el("strong", { class: "panier-item-nom", text: l.nom }),
          el("span", { class: "panier-item-detail", text: `${l.label}: ${article.valeur}${l.symbol}` })
        ]),
        el("td", { class: "num", text: `${article.quantite} ${l.unite}` }),
        el("td", { class: "num", dir: "ltr", text: formatTotal(variant.price) }),
        el("td", { class: "num panier-item-prix", dir: "ltr", text: formatTotal(article.prixTotal) }),
        el("td", { class: "num" }, [
          el("button", { type: "button", class: "panier-supprimer", "data-index": index, "aria-label": `${T.remove} — ${l.nom}`, title: T.remove, text: "×" })
        ])
      ])
    );
  });

  totalPrix.textContent = formatTotal(total);
  const barTotal = document.getElementById("devis-bar-total");
  if (barTotal) barTotal.textContent = formatTotal(total);
  if (vide) vide.hidden = panierDevis.length > 0;
  afficherKit();
  majBoutonEnvoi();
}

// Numéro et date du devis (un numéro par visite)
function infosDevis() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  let num = null;
  try { num = sessionStorage.getItem("stcs-devis-num"); } catch (e) {}
  if (!num) {
    num = `DV-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
    try { sessionStorage.setItem("stcs-devis-num", num); } catch (e) {}
  }
  return { num, date: `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}` };
}

function champ(id) { return ((document.getElementById(id) || {}).value || "").trim(); }

function majBoutonEnvoi() {
  const btn = document.getElementById("devis-envoyer");
  const ok = document.getElementById("devis-confirme");
  if (btn) btn.disabled = !(panierDevis.length > 0 && ok && ok.checked);
}

function finaliserDemandeDevis() {
  if (panierDevis.length === 0) { alert(T.needItem); return; }

  const nom = champ("devis-nom");
  const tel = champ("devis-tel");
  const region = champ("devis-gouvernorat");
  const adresse = champ("devis-adresse");
  const societe = champ("devis-societe");
  const paiement = champ("devis-paiement");
  const manquant = [["devis-nom", nom], ["devis-gouvernorat", region]].find(([, v]) => !v);
  if (manquant) {
    alert(T.needClient);
    document.getElementById(manquant[0]).focus();
    return;
  }

  const { num, date } = infosDevis();
  let message = `${T.waTitle}\n${T.waNum} : ${num}\n${T.waDate} : ${date}\n\n`;
  message += `${T.waClient} : ${nom}\n`;
  if (societe) message += `${T.waSociete} : ${societe}\n`;
  if (tel) message += `${T.waTel} : ${tel}\n`;
  message += `${T.waRegion} : ${region}\n`;
  if (adresse) message += `${T.waAddr} : ${adresse}\n`;
  if (paiement) message += `${T.waPaiement} : ${paiement}\n`;
  message += "\n";

  let total = 0;
  panierDevis.forEach((article, i) => {
    const l = lignePanier(article);
    const { variant } = findVariant(article.id);
    message += `${i + 1}) ${l.nom}\n   ${article.quantite} ${l.unite} × ${formatTotal(variant.price)} = ${formatTotal(article.prixTotal)}\n`;
    total += article.prixTotal;
  });

  message += `\n${T.waTotal} : ${formatTotal(total)}\n\n${T.waConfirm}`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener");
}

// -----------------------------------------------------
// IMAGE DU DEVIS (PNG dessiné sur un canvas, sans bibliothèque)
// -----------------------------------------------------
const MOBILE_TACTILE = window.matchMedia("(pointer: coarse)").matches;

function peutPartagerImage() {
  try {
    return MOBILE_TACTILE && !!navigator.canShare &&
      navigator.canShare({ files: [new File(["x"], "t.png", { type: "image/png" })] });
  } catch (e) { return false; }
}

function chargerImage(src) {
  return new Promise((ok) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => ok(null);
    img.src = src;
  });
}

async function dessinerDevis() {
  const AR = LANG === "ar";
  const F = AR
    ? { title: '800 64px "Alexandria"', h: '700 30px "Alexandria"', b: '400 24px "Alexandria"', bb: '700 24px "Alexandria"', s: '400 20px "Alexandria"', m: '500 22px "Alexandria"', total: '800 44px "Alexandria"' }
    : { title: '900 78px "Big Shoulders Display"', h: '800 34px "Big Shoulders Display"', b: '500 24px "Barlow"', bb: '700 24px "Barlow"', s: '400 20px "Barlow"', m: '500 21px "IBM Plex Mono"', total: '800 52px "Big Shoulders Display"' };
  try { await Promise.all(Object.values(F).map((f) => document.fonts.load(f, AR ? "تسعيرة 123" : "DEVIS 123"))); } catch (e) {}
  const logo = await chargerImage("assets/brand/logo.jpg");

  const W = 1080, M = 60;
  const c = document.createElement("canvas");
  c.width = W; c.height = 2600 + panierDevis.length * 120;
  const ctx = c.getContext("2d");
  const VERT = "#1d6440", ENCRE = "#142019", GRIS = "#6a746e", LIGNE = "#dde2dc", TEINTE = "#e2f0e7";
  const X = (x) => (AR ? W - x : x);
  // align : "start" ou "end" (logique) ; ltr : texte latin (montants, numéros)
  const txt = (t, x, y, font, color, align = "start", ltr = false) => {
    ctx.font = font; ctx.fillStyle = color;
    ctx.direction = ltr ? "ltr" : (AR ? "rtl" : "ltr");
    const startIsLeft = !AR;
    ctx.textAlign = (align === "start") === startIsLeft ? "left" : "right";
    ctx.fillText(t, X(x), y);
  };
  const wrap = (t, maxW, font) => {
    ctx.font = font;
    const mots = String(t).split(" "); const lignes = []; let l = "";
    mots.forEach((m) => { const essai = l ? l + " " + m : m; if (ctx.measureText(essai).width > maxW && l) { lignes.push(l); l = m; } else l = essai; });
    if (l) lignes.push(l);
    return lignes;
  };

  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, c.height);
  ctx.fillStyle = VERT; ctx.fillRect(0, 0, W, 14);

  // En-tête société
  let y = 60;
  if (logo) ctx.drawImage(logo, AR ? W - M - 120 : M, y, 120, 120);
  txt("STCS", M + 140, y + 40, AR ? '800 40px "Alexandria"' : '900 46px "Big Shoulders Display"', ENCRE);
  txt(T.imgCompany, M + 140, y + 76, F.s, GRIS);
  txt("+216 28 545 844 · www.stcs.tn", M + 140, y + 108, F.s, GRIS, "start", true);

  // Titre et références
  const { num, date } = infosDevis();
  y = 290;
  txt(T.imgTitle, M, y, F.title, ENCRE);
  txt(`N° ${num}`, W - M, y - 36, F.m, ENCRE, "end", true);
  txt(date, W - M, y - 4, F.m, ENCRE, "end", true);
  txt(T.imgValidity, W - M, y + 28, F.s, GRIS, "end");
  y += 56;
  ctx.fillStyle = ENCRE; ctx.fillRect(M, y, W - 2 * M, 4);

  // Client
  y += 50;
  const infos = [
    [T.waClient, champ("devis-nom")], [T.waSociete, champ("devis-societe")], [T.waTel, champ("devis-tel")],
    [T.waRegion, champ("devis-gouvernorat")], [T.waAddr, champ("devis-adresse")], [T.waPaiement, champ("devis-paiement")]
  ].filter(([, v]) => v);
  if (infos.length) {
    infos.forEach(([k, v]) => {
      txt(k, M, y, F.s, GRIS);
      txt(v, M + 260, y, F.bb, ENCRE, "start", /^[\d\s+()-]+$/.test(v));
      y += 38;
    });
    y += 16;
  }

  // Tableau
  const ths = [...document.querySelectorAll(".doc-table thead th")].slice(0, 4).map((th) => th.textContent.trim());
  const colQ = W - M - 470, colPU = W - M - 250, colT = W - M;
  ctx.fillStyle = TEINTE; ctx.fillRect(M, y, W - 2 * M, 56);
  const thFont = AR ? '700 20px "Alexandria"' : '700 19px "Barlow"';
  txt(ths[0] || "", M + 18, y + 36, thFont, VERT);
  txt(ths[1] || "", colQ, y + 36, thFont, VERT, "end");
  txt(ths[2] || "", colPU, y + 36, thFont, VERT, "end");
  txt(ths[3] || "", colT - 18, y + 36, thFont, VERT, "end");
  y += 56;
  ctx.fillStyle = VERT; ctx.fillRect(M, y, W - 2 * M, 3);
  y += 3;

  let total = 0;
  panierDevis.forEach((a) => {
    const l = lignePanier(a);
    const { variant } = findVariant(a.id);
    total += a.prixTotal;
    // Nom sur une ligne si possible (police réduite), sinon sur deux lignes
    const maxNom = colQ - M - 18 - 150;
    let taille = 24, fontNom = F.bb;
    ctx.font = fontNom;
    while (ctx.measureText(l.nom).width > maxNom && taille > 18) { taille--; fontNom = F.bb.replace(/\d+px/, taille + "px"); ctx.font = fontNom; }
    const lignes = wrap(l.nom, maxNom, fontNom);
    let yy = y + 40;
    lignes.forEach((ln) => { txt(ln, M + 18, yy, fontNom, ENCRE); yy += 32; });
    txt(`${l.label} : ${a.valeur}${l.symbol}`, M + 18, yy - 4, F.s, GRIS);
    txt(`${a.quantite} ${l.unite}`, colQ, y + 40, F.b, ENCRE, "end");
    txt(formatTotal(variant.price), colPU, y + 40, F.b, ENCRE, "end", true);
    txt(formatTotal(a.prixTotal), colT - 18, y + 40, F.bb, ENCRE, "end", true);
    y = yy + 18;
    ctx.fillStyle = LIGNE; ctx.fillRect(M, y, W - 2 * M, 2);
  });

  // Total
  y += 30;
  ctx.fillStyle = VERT; ctx.fillRect(M, y, W - 2 * M, 104);
  txt(T.waTotal.replace(/\*/g, ""), M + 34, y + 64, AR ? '700 30px "Alexandria"' : '700 28px "Barlow"', "#fff");
  txt(formatTotal(total), W - M - 34, y + 70, F.total, "#fff", "end", true);
  y += 104 + 44;

  // Note
  const note = (document.querySelector(".panier-note") || {}).textContent || "";
  wrap(note.trim(), W - 2 * M, F.s).forEach((ln) => { txt(ln, M, y, F.s, GRIS); y += 30; });
  y += 30;
  ctx.fillStyle = LIGNE; ctx.fillRect(M, y, W - 2 * M, 2);
  y += 44;
  ctx.direction = "ltr"; ctx.textAlign = "center"; ctx.font = F.s; ctx.fillStyle = GRIS;
  ctx.fillText("STCS · www.stcs.tn · WhatsApp +216 28 545 844", W / 2, y);
  y += 40;

  // Recadrage à la hauteur utile
  const out = document.createElement("canvas");
  out.width = W; out.height = y;
  out.getContext("2d").drawImage(c, 0, 0);
  return new Promise((ok) => out.toBlob(ok, "image/png"));
}

async function imageDevis() {
  if (panierDevis.length === 0) { alert(T.needItem); return; }
  const btn = document.getElementById("devis-image");
  if (btn) btn.disabled = true;
  try {
    const blob = await dessinerDevis();
    if (!blob) return;
    const nom = `${infosDevis().num}.png`;
    const file = new File([blob], nom, { type: "image/png" });
    if (peutPartagerImage() && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: `STCS — ${T.imgTitle} ${infosDevis().num}` }); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = nom;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  } finally {
    if (btn) btn.disabled = false;
  }
}

// -----------------------------------------------------
// INITIALISATION
// -----------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // Lenis smooth scroll (désactivé si l'utilisateur préfère moins d'animations)
  if (typeof Lenis !== "undefined" && !REDUCED_MOTION) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1.1, smoothWheel: true });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);

    // Liens d'ancre (#products, #contact…) via Lenis, en tenant compte de la barre de navigation
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        const target = id === "#top" ? 0 : document.querySelector(id);
        if (target === null) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: target === 0 ? 0 : -90 });
      });
    });
  }

  // Préchargeur : jamais plus de 1,2 s, et sauté lors des visites suivantes
  // (la classe "no-intro" est posée dans le <head> de la page)
  const preloader = document.getElementById("preloader");
  if (preloader) {
    const hide = () => preloader.classList.add("is-done");
    if (document.documentElement.classList.contains("no-intro") || REDUCED_MOTION) {
      hide();
    } else {
      window.addEventListener("load", () => setTimeout(hide, 300));
      setTimeout(hide, 1200);
    }
  }

  // Année dynamique
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Horloge en temps réel
  const clockEl = document.getElementById("clock");
  if (clockEl) {
    const updateClock = () => { clockEl.textContent = new Date().toLocaleTimeString("fr-FR"); };
    setInterval(updateClock, 1000);
    updateClock();
  }

  // Barre de progression
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    const updateProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.style.width = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 + "%" : "0%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // Apparition des titres au scroll
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
  document.querySelectorAll(".reveal-line").forEach((n) => observer.observe(n));

  // -----------------------------------------------------
  // CATALOGUE : rendu + filtres
  // -----------------------------------------------------
  const productGrid = document.getElementById("productGrid");
  if (productGrid && typeof STCS_PRODUCTS !== "undefined") {
    STCS_PRODUCTS.forEach((p) => productGrid.appendChild(renderProductCard(p)));
  }

  const priceBoard = document.getElementById("priceBoard");
  if (priceBoard && typeof STCS_PRODUCTS !== "undefined") renderPriceBoard(priceBoard);

  // Fiche produit (pages grillage-*.html, fil-*.html…)
  const productDetail = document.getElementById("productDetail");
  if (productDetail && typeof STCS_PRODUCTS !== "undefined") {
    const p = STCS_PRODUCTS.find((x) => x.id === productDetail.dataset.product);
    if (p) productDetail.appendChild(renderProductCard(p, { linkToPage: false }));
  }

  document.querySelectorAll("[data-calc]").forEach((box) => {
    const p = typeof STCS_PRODUCTS !== "undefined" && STCS_PRODUCTS.find((x) => x.id === box.dataset.calc);
    if (p && p.calc) renderCalc(box, p);
  });

  const catBtns = document.querySelectorAll(".filter-btn");
  const subCatBtns = document.querySelectorAll(".sub-filter-btn");
  const subFilterGroup = document.getElementById("subFilters");
  const productCards = document.querySelectorAll(".product-card[data-cat]");

  function applyProductFilters() {
    const activeCatBtn = document.querySelector(".filter-btn.is-active");
    if (!activeCatBtn) return;
    const activeCat = activeCatBtn.dataset.cat;
    const activeSubBtn = document.querySelector(".sub-filter-btn.is-active");
    const sub = activeCat === "grillages" && activeSubBtn ? activeSubBtn.dataset.subcat : "all";
    const activeSubCat = sub === "all" ? null : sub;

    if (subFilterGroup) subFilterGroup.classList.toggle("is-hidden", activeCat !== "grillages");

    productCards.forEach((card) => {
      const visible = (activeCat === "all" || card.dataset.cat === activeCat) && (activeSubCat === null || card.dataset.subcat === activeSubCat);
      card.hidden = !visible;
    });
  }

  function bindFilterButtons(buttons) {
    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.classList.contains("is-active") ? "true" : "false");
      btn.addEventListener("click", () => {
        buttons.forEach((b) => { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        applyProductFilters();
      });
    });
  }
  bindFilterButtons(catBtns);
  bindFilterButtons(subCatBtns);
  applyProductFilters();

  // -----------------------------------------------------
  // CARROUSEL D'IMAGES DANS LES CARTES PRODUITS
  // (toujours en LTR, voir styles.css, pour un comportement identique FR/AR)
  // -----------------------------------------------------
  document.querySelectorAll(".pc-media").forEach((carousel) => {
    const container = carousel.querySelector(".carousel-container");
    if (!container) return;
    const slides = container.querySelectorAll(".carousel-slide");
    const dots = carousel.querySelectorAll(".carousel-dot");
    let currentIndex = 0;

    function setDots(index) {
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
        if (i === index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }

    function goTo(index) {
      currentIndex = (index + slides.length) % slides.length;
      container.scrollTo({ left: currentIndex * container.clientWidth, behavior: REDUCED_MOTION ? "auto" : "smooth" });
      setDots(currentIndex);
    }

    const prevBtn = carousel.querySelector(".carousel-prev");
    const nextBtn = carousel.querySelector(".carousel-next");
    if (prevBtn) prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(currentIndex + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));

    // Synchronise les points quand l'utilisateur glisse au doigt
    container.addEventListener("scroll", () => {
      const index = Math.round(container.scrollLeft / container.clientWidth);
      if (index !== currentIndex && index >= 0 && index < slides.length) {
        currentIndex = index;
        setDots(currentIndex);
      }
    }, { passive: true });
  });

  // -----------------------------------------------------
  // GALERIE : rendu, défilement automatique et flèches
  // -----------------------------------------------------
  const galleryTrack = document.getElementById("galleryTrack");
  if (galleryTrack && typeof STCS_GALLERY !== "undefined") {
    const total = STCS_GALLERY.length;
    STCS_GALLERY.forEach((name, i) => {
      galleryTrack.appendChild(
        el("button", { type: "button", class: "gallery-item", "data-index": i, "aria-label": T.galleryAlt(i + 1, total) }, [
          el("img", {
            src: `assets/images-catalogue/thumbs/${name}.webp`,
            "data-full": `assets/images-catalogue/${name}.jpg`,
            alt: T.galleryAlt(i + 1, total),
            loading: "lazy",
            decoding: "async",
            width: 300,
            height: 300
          })
        ])
      );
    });

    const prevArrow = document.querySelector(".gallery-prev");
    const nextArrow = document.querySelector(".gallery-next");
    const step = () => {
      const item = galleryTrack.querySelector(".gallery-item");
      const gap = parseFloat(getComputedStyle(galleryTrack).columnGap) || 0;
      return item ? item.offsetWidth + gap : 324;
    };
    const behavior = REDUCED_MOTION ? "auto" : "smooth";

    if (nextArrow) nextArrow.addEventListener("click", () => galleryTrack.scrollBy({ left: step(), behavior }));
    if (prevArrow) prevArrow.addEventListener("click", () => galleryTrack.scrollBy({ left: -step(), behavior }));

    function scrollGallery() {
      if (galleryTrack.scrollLeft >= galleryTrack.scrollWidth - galleryTrack.clientWidth - 10) {
        galleryTrack.scrollTo({ left: 0, behavior });
      } else {
        galleryTrack.scrollBy({ left: step(), behavior });
      }
    }

    // Défilement auto seulement si la galerie est visible, que l'onglet est actif,
    // et que l'utilisateur n'interagit pas avec (souris, clavier, doigt).
    if (!REDUCED_MOTION) {
      let timer = null;
      let inView = false;
      let pausedUntil = 0;
      let hovering = false;

      const shouldRun = () => inView && !hovering && !document.hidden && !activeDialog && Date.now() >= pausedUntil;
      const tick = () => { if (shouldRun()) scrollGallery(); };
      const start = () => { if (!timer) timer = setInterval(tick, 3500); };
      const stop = () => { clearInterval(timer); timer = null; };
      const pauseFor = (ms) => { pausedUntil = Date.now() + ms; };

      new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        inView ? start() : stop();
      }, { threshold: 0.25 }).observe(galleryTrack);

      const wrapper = document.querySelector(".gallery-slider-wrapper") || galleryTrack;
      wrapper.addEventListener("mouseenter", () => { hovering = true; });
      wrapper.addEventListener("mouseleave", () => { hovering = false; });
      wrapper.addEventListener("focusin", () => { hovering = true; });
      wrapper.addEventListener("focusout", () => { hovering = false; });
      wrapper.addEventListener("touchstart", () => pauseFor(8000), { passive: true });
      [prevArrow, nextArrow].forEach((b) => b && b.addEventListener("click", () => pauseFor(8000)));
    }
  }

  // -----------------------------------------------------
  // LIGHTBOX (AGRANDISSEMENT DES IMAGES DE LA GALERIE)
  // -----------------------------------------------------
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");

  if (lightbox && galleryItems.length > 0) {
    const lightboxImg = document.getElementById("lightbox-img");
    const total = galleryItems.length;
    let currentIndex = 0;

    function showImage(index) {
      currentIndex = (index + total) % total;
      const img = galleryItems[currentIndex].querySelector("img");
      lightboxImg.src = img.dataset.full || img.src;
      lightboxImg.alt = T.lightboxAlt(currentIndex + 1, total);
    }

    galleryItems.forEach((item, index) => {
      item.addEventListener("click", () => {
        showImage(index);
        openDialog(lightbox, "is-active");
      });
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", closeDialog);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeDialog(); });
    lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(currentIndex + 1));
    lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(currentIndex - 1));

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-active")) return;
      if (e.key === "ArrowRight") showImage(currentIndex + 1);
      if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    });

    // Glisser au doigt pour changer d'image
    let touchX = null;
    lightbox.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) showImage(currentIndex + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });
  }

  // -----------------------------------------------------
  // MODALE DE DEVIS
  // -----------------------------------------------------
  const modale = document.getElementById("modale-devis");
  const select = document.getElementById("devis-produit");
  if (select && typeof STCS_PRODUCTS !== "undefined") {
    renderQuoteOptions(select);
    // L'indication du champ suit l'unité du produit choisi (mètres, kg ou pièces)
    const syncHint = () => {
      const f = findVariant(select.value);
      const input = document.getElementById("devis-longueur");
      if (f && input) {
        input.placeholder = T.hint[f.product.measure];
        input.step = f.product.measure === "count" ? "1" : "any";
      }
    };
    select.addEventListener("change", syncHint);
    select.addEventListener("stcs:sync", syncHint);
    syncHint();
  }

  const selectRegion = document.getElementById("devis-gouvernorat");
  if (selectRegion) {
    GOUVERNORATS.forEach(([fr, ar]) => selectRegion.appendChild(el("option", { value: LANG === "ar" ? ar : fr, text: LANG === "ar" ? ar : fr })));
  }

  // Bouton « + Devis » d'une ligne de prix : ouvre le calculateur avec l'article déjà choisi
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".spec-add");
    if (!btn || !modale || !select) return;
    select.value = btn.dataset.variant;
    select.dispatchEvent(new Event("stcs:sync"));
    openDialog(modale, "is-open");
    const input = document.getElementById("devis-longueur");
    input.focus({ preventScroll: true });
    input.classList.remove("is-highlight");
    void input.offsetWidth;
    input.classList.add("is-highlight");
  });

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openDialog(document.getElementById(btn.dataset.openModal), "is-open"));
  });

  if (modale) {
    modale.querySelector(".modale-fermer").addEventListener("click", closeDialog);
    modale.addEventListener("click", (e) => { if (e.target === modale) closeDialog(); });

    document.getElementById("devis-ajouter").addEventListener("click", ajouterArticleDevis);
    document.getElementById("devis-longueur").addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); ajouterArticleDevis(); }
    });
    document.getElementById("devis-envoyer").addEventListener("click", finaliserDemandeDevis);
    const confirme = document.getElementById("devis-confirme");
    if (confirme) confirme.addEventListener("change", majBoutonEnvoi);
    const kitBtn = document.getElementById("devis-kit-ajouter");
    if (kitBtn) kitBtn.addEventListener("click", ajouterKit);
    const kitNon = document.getElementById("devis-kit-refuser");
    if (kitNon) kitNon.addEventListener("click", fermerKitPop);
    const kitPop = document.getElementById("kit-pop");
    if (kitPop) kitPop.addEventListener("click", (e) => { if (e.target === kitPop) fermerKitPop(); });
    const imgBtn = document.getElementById("devis-image");
    if (imgBtn) {
      if (peutPartagerImage()) {
        imgBtn.querySelector(".devis-image-label").textContent = T.imgShare;
        imgBtn.classList.add("is-share");
      }
      imgBtn.setAttribute("aria-label", imgBtn.textContent.trim());
      imgBtn.addEventListener("click", imageDevis);
    }
    const imprimer = document.getElementById("devis-imprimer");
    if (imprimer) imprimer.addEventListener("click", () => window.print());
    const { num, date } = infosDevis();
    document.getElementById("devis-numero").textContent = num;
    document.getElementById("devis-date").textContent = date;
    afficherPanier();

    document.getElementById("panier-liste").addEventListener("click", (e) => {
      const btn = e.target.closest(".panier-supprimer");
      if (!btn) return;
      panierDevis.splice(Number(btn.dataset.index), 1);
      kitPerimVu = Math.min(kitPerimVu, perimetreGrillage());
      afficherPanier();
      document.getElementById("devis-longueur").focus();
    });
  }
});
