/* ============================================
   STCS — Catalogue (source unique des produits et des prix)
   --------------------------------------------
   Modifier un prix ICI met à jour automatiquement :
   - les cartes produits (FR + AR)
   - le calculateur de devis (FR + AR)
   - le message WhatsApp envoyé
   ============================================

   measure : "length" → le client saisit un périmètre en mètres,
             la quantité = arrondi supérieur (périmètre / cover)
             "weight" → le client saisit directement un poids en kg
             "count"  → le client saisit directement un nombre de pièces
   cover   : mètres couverts par une unité vendue (rouleau)
   slug    : nom de la fiche produit (ex. grillage-simple-torsion.html)
   intro / points : textes de la fiche produit

   Prix : grille tarifaire STCS (TND TTC).

   Après avoir ajouté un produit ou modifié un texte, régénérer les fiches :
     node tools/build-pages.js
   (les prix, eux, sont toujours lus en direct depuis ce fichier)
*/

/* Poids théorique d'un fil d'acier rond (densité 7,85) :
   grammes par mètre et mètres par kg selon le diamètre (mm). */
const STCS_FIL_GPM = (d) => Math.PI * (d / 2) * (d / 2) * 7.85;
const STCS_FIL_MPK = (d) => 1000 / STCS_FIL_GPM(d);

/* Champs des fiches techniques (en plus des champs décrits plus haut) :
   tech  : lignes [libellé, valeur] du tableau « Fiche technique »
   howto : la règle de calcul expliquée au client
   calc  : le calculateur de la fiche (champs à saisir + quantité par modèle) */
const STCS_PRODUCTS = [
  {
    id: "simple",
    slug: "grillage-simple-torsion",
    intro: {
      fr: "Le grillage simple torsion est la solution la plus économique pour clôturer un terrain, un jardin ou une exploitation agricole. Vendu en rouleaux de 25 m, il se déroule rapidement et s'adapte aux terrains irréguliers. Maille standard de 65 mm, ou maille 50 mm plus serrée.",
      ar: "الشباك البسيط الفتل هو الحل الأكثر اقتصادية لتسييج قطعة أرض أو حديقة أو مستغلة فلاحية. يُباع في لفات بطول 25 م، سهل الفرش ويتأقلم مع الأراضي غير المستوية. العين العادية 65 مم، ولا عين 50 مم أصغر."
    },
    points: {
      fr: ["Rouleaux de 25 m", "Hauteurs : 1,5 m et 2,0 m", "Fil de 2,0 mm ou 2,2 mm", "Maille 65 mm, ou maille 50 mm en 2,0 m de haut", "Fil galvanisé, résistant à la corrosion"],
      ar: ["لفات بطول 25 م", "الارتفاع: 1,5 م و2,0 م", "سلك 2,0 مم أو 2,2 مم", "عين 65 مم، ولا عين 50 مم بارتفاع 2,0 م", "سلك مجلفن، مقاوم للصدأ"]
    },
    cat: "grillages",
    subcat: "simple",
    images: ["simple-torsion-4", "simple-torsion-6", "simple-torsion-1", "simple-torsion-2", "simple-torsion-3"],
    measure: "length",
    name: { fr: "Grillage Simple Torsion", ar: "شباك التسييج البسيط" },
    group: { fr: "Grillage Simple Torsion", ar: "شباك بسيط الفتل" },
    catLabel: { fr: "Catégorie : Simple Torsion", ar: "صنف : بسيط الفتل (Simple Torsion)" },
    desc: {
      fr: "Grillage souple et économique, idéal pour délimiter vos terrains. Rouleaux de 25 m, fil 2,0 ou 2,2 mm, maille 65 mm ou 50 mm.",
      ar: "شباك مرن واقتصادي لتحديد أراضيكم. لفات 25 م، سلك 2,0 أو 2,2 مم، عين 65 مم أو 50 مم."
    },
    unit: { fr: "RLX", ar: "لفة" },
    cartUnit: { fr: "rouleaux", ar: "لفة" },
    tech: {
      fr: [["Type", "Simple torsion, maille en losange"], ["Longueur du rouleau", "25 m"], ["Hauteurs", "1,5 m • 2,0 m"], ["Diamètre du fil", "2,0 mm • 2,2 mm"], ["Maille", "65 mm (standard) • 50 mm"], ["Surface d'un rouleau", "37,5 m² (H 1,5 m) • 50 m² (H 2,0 m)"], ["Finition", "Galvanisé"], ["Vente", "Au rouleau"]],
      ar: [["النوع", "بسيط الفتل، عين في شكل معيّن"], ["طول اللفة", "25 م"], ["الارتفاع", "1,5 م • 2,0 م"], ["قطر السلك", "2,0 مم • 2,2 مم"], ["العين", "65 مم (عادية) • 50 مم"], ["مساحة اللفة", "37,5 م² (علو 1,5 م) • 50 م² (علو 2,0 م)"], ["الطلاء", "مجلفن"], ["البيع", "باللفة"]]
    },
    howto: {
      fr: "Nombre de rouleaux = périmètre ÷ 25 m, arrondi au rouleau supérieur. Exemple : 110 m → 4,4 → 5 rouleaux. Pour une clôture complète, prévoyez aussi le fil de tension 2,7 mm (3 rangs), 3 tendeurs tous les 30 m et environ 1 kg de fil d'attache 1,3 mm pour 100 m : le devis vous les propose automatiquement.",
      ar: "عدد اللفات = المحيط ÷ 25 م، ونزيدو للفة اللي بعدها. مثال: 110 م ← 4,4 ← 5 لفات. لسياج كامل، حضّر زادة سلك الشد 2,7 مم (3 صفوف)، 3 شدّادات كل 30 م وتقريباً 1 كغ سلك ربط 1,3 مم لكل 100 م: التسعيرة تقترحهم عليك وحدها."
    },
    calc: {
      inputs: [{ key: "p", label: { fr: "Périmètre à clôturer (m)", ar: "المحيط المراد تسييجه (م)" }, def: 100 }],
      qty: (v, x) => Math.ceil(x.p / v.cover),
      valeur: (x) => x.p
    },
    variants: [
      { id: "st-1", cover: 25, price: 210, spec: { fr: "H: 1,5m • L: 25m • 2,0 mm", ar: "ارتفاع: 1,5م • طول: 25م • 2,0 مم" }, option: { fr: "Simple Torsion (H:1,5m / 2,0mm)", ar: "بسيط الفتل (1,5م / 2,0مم)" } },
      { id: "st-2", cover: 25, price: 260, spec: { fr: "H: 1,5m • L: 25m • 2,2 mm", ar: "ارتفاع: 1,5م • طول: 25م • 2,2 مم" }, option: { fr: "Simple Torsion (H:1,5m / 2,2mm)", ar: "بسيط الفتل (1,5م / 2,2مم)" } },
      { id: "st-3", cover: 25, price: 250, spec: { fr: "H: 2,0m • L: 25m • 2,0 mm", ar: "ارتفاع: 2,0م • طول: 25م • 2,0 مم" }, option: { fr: "Simple Torsion (H:2,0m / 2,0mm)", ar: "بسيط الفتل (2,0م / 2,0مم)" } },
      { id: "st-4", cover: 25, price: 300, spec: { fr: "H: 2,0m • L: 25m • 2,2 mm", ar: "ارتفاع: 2,0م • طول: 25م • 2,2 مم" }, option: { fr: "Simple Torsion (H:2,0m / 2,2mm)", ar: "بسيط الفتل (2,0م / 2,2مم)" } },
      { id: "st-5", cover: 25, price: 370, spec: { fr: "Maille 50 • H: 2,0m • L: 25m • 2,0 mm", ar: "عين 50 • ارتفاع: 2,0م • طول: 25م • 2,0 مم" }, option: { fr: "Simple Torsion maille 50 (H:2,0m / 2,0mm)", ar: "بسيط الفتل عين 50 (2,0م / 2,0مم)" } },
      { id: "st-6", cover: 25, price: 405, spec: { fr: "Maille 50 • H: 2,0m • L: 25m • 2,2 mm", ar: "عين 50 • ارتفاع: 2,0م • طول: 25م • 2,2 مم" }, option: { fr: "Simple Torsion maille 50 (H:2,0m / 2,2mm)", ar: "بسيط الفتل عين 50 (2,0م / 2,2مم)" } }
    ]
  },
  {
    id: "double",
    slug: "grillage-double-torsion",
    intro: {
      fr: "Le grillage double torsion grande maille (G.M) offre un maillage hexagonal solide qui ne se démaille pas, même s'il est coupé : idéal pour les clôtures agricoles, les jardins et la protection des terrains. Disponible en rouleaux de 50 m et de 20 m.",
      ar: "الشباك المزدوج الفتل بعيون كبيرة (G.M) عندو نسيج سداسي متين ما يتفكّش حتى كي يتقص: مناسب للسياجات الفلاحية، الجنينات وحماية الأراضي. متوفر في لفات بطول 50 م و20 م."
    },
    points: {
      fr: ["Grande maille (G.M)", "Rouleaux de 50 m ou de 20 m", "Hauteurs : 1,5 m et 2,0 m", "Fil de 2,0 mm ou 2,2 mm", "Maille hexagonale qui ne se démaille pas"],
      ar: ["عيون كبيرة (G.M)", "لفات بطول 50 م أو 20 م", "الارتفاع: 1,5 م و2,0 م", "سلك 2,0 مم أو 2,2 مم", "عين سداسية ما تتفكّش"]
    },
    cat: "grillages",
    subcat: "double",
    images: ["double-torsion-4", "double-torsion-5", "double-torsion-6", "double-torsion-1", "double-torsion-2", "double-torsion-3"],
    measure: "length",
    name: { fr: "Grillage Double Torsion G.M", ar: "شباك مزدوج الفتل G.M" },
    group: { fr: "Grillage Double Torsion", ar: "شباك مزدوج الفتل" },
    catLabel: { fr: "Catégorie : Double Torsion", ar: "صنف : مزدوج الفتل (Double Torsion)" },
    desc: {
      fr: "Maillage hexagonal grande maille qui ne se démaille pas. Rouleaux de 20 m ou 50 m, fil 2,0 ou 2,2 mm.",
      ar: "شباك سداسي بعيون كبيرة ما يتفكّش. لفات 20 م ولا 50 م، سلك 2,0 ولا 2,2 مم."
    },
    unit: { fr: "RLX", ar: "لفة" },
    cartUnit: { fr: "rouleaux", ar: "لفة" },
    tech: {
      fr: [["Type", "Double torsion, maille hexagonale grande maille (G.M)"], ["Rouleaux", "20 m (H 1,5 m et 2,0 m) • 50 m (H 2,0 m)"], ["Diamètre du fil", "2,0 mm • 2,2 mm"], ["Surface d'un rouleau", "30 m² (20 m × 1,5 m) • 40 m² (20 m × 2,0 m) • 100 m² (50 m × 2,0 m)"], ["Finition", "Galvanisé"], ["Vente", "Au rouleau"]],
      ar: [["النوع", "مزدوج الفتل، عين سداسية كبيرة (G.M)"], ["اللفات", "20 م (علو 1,5 م و2,0 م) • 50 م (علو 2,0 م)"], ["قطر السلك", "2,0 مم • 2,2 مم"], ["مساحة اللفة", "30 م² (20 م × 1,5 م) • 40 م² (20 م × 2,0 م) • 100 م² (50 م × 2,0 م)"], ["الطلاء", "مجلفن"], ["البيع", "باللفة"]]
    },
    howto: {
      fr: "Nombre de rouleaux = périmètre ÷ longueur du rouleau (20 m ou 50 m), arrondi au supérieur. Astuce : en 2,0 m de haut, le rouleau de 50 m revient moins cher au mètre ; pour les grandes longueurs, prenez des 50 m et complétez avec des 20 m. Exemple : 120 m = 2 rouleaux de 50 m + 1 rouleau de 20 m.",
      ar: "عدد اللفات = المحيط ÷ طول اللفة (20 م ولا 50 م)، ونزيدو للفة اللي بعدها. نصيحة: بعلو 2,0 م، لفة 50 م أرخص في المتر؛ للمسافات الكبيرة خوذ لفات 50 م وكمّل بلفات 20 م. مثال: 120 م = 2 لفات 50 م + لفة 20 م."
    },
    calc: {
      inputs: [{ key: "p", label: { fr: "Périmètre à clôturer (m)", ar: "المحيط المراد تسييجه (م)" }, def: 100 }],
      qty: (v, x) => Math.ceil(x.p / v.cover),
      valeur: (x) => x.p
    },
    variants: [
      { id: "dt-1", cover: 50, price: 330, spec: { fr: "G.M • H: 2,0m • L: 50m • 2,0 mm", ar: "G.M • ارتفاع: 2,0م • طول: 50م • 2,0 مم" }, option: { fr: "Double Torsion G.M (H:2,0m / 50m / 2,0mm)", ar: "مزدوج الفتل G.M (2,0م / 50م / 2,0مم)" } },
      { id: "dt-2", cover: 20, price: 135, spec: { fr: "G.M • H: 2,0m • L: 20m • 2,0 mm", ar: "G.M • ارتفاع: 2,0م • طول: 20م • 2,0 مم" }, option: { fr: "Double Torsion G.M (H:2,0m / 20m / 2,0mm)", ar: "مزدوج الفتل G.M (2,0م / 20م / 2,0مم)" } },
      { id: "dt-3", cover: 20, price: 125, spec: { fr: "G.M • H: 1,5m • L: 20m • 2,2 mm", ar: "G.M • ارتفاع: 1,5م • طول: 20م • 2,2 مم" }, option: { fr: "Double Torsion G.M (H:1,5m / 20m / 2,2mm)", ar: "مزدوج الفتل G.M (1,5م / 20م / 2,2مم)" } },
      { id: "dt-4", cover: 20, price: 150, spec: { fr: "G.M • H: 2,0m • L: 20m • 2,2 mm", ar: "G.M • ارتفاع: 2,0م • طول: 20م • 2,2 مم" }, option: { fr: "Double Torsion G.M (H:2,0m / 20m / 2,2mm)", ar: "مزدوج الفتل G.M (2,0م / 20م / 2,2مم)" } }
    ]
  },
  {
    id: "rigide",
    slug: "panneaux-rigides",
    intro: {
      fr: "Les panneaux rigides en treillis soudé donnent une clôture nette et professionnelle, idéale pour les villas, les entreprises et les sites industriels. Chaque panneau couvre 2,5 m de longueur.",
      ar: "ألواح السياج الصلبة الملحومة تعطي سياج نظيف ومهني، مناسب للفيلات والشركات والمواقع الصناعية. كل لوح يغطي 2,5 م من الطول."
    },
    points: {
      fr: ["Panneaux de 2,5 m de long", "Hauteurs : 1,5 m et 2,0 m", "Fil de 4 mm", "Treillis soudé, aspect professionnel"],
      ar: ["ألواح بطول 2,5 م", "الارتفاع: 1,5 م و2,0 م", "سلك 4 مم", "شبك ملحوم بمظهر مهني"]
    },
    cat: "grillages",
    subcat: "rigide",
    images: ["panneau-1", "panneau-2"],
    measure: "length",
    name: { fr: "Panneaux Rigides", ar: "ألواح سياج صلبة" },
    group: { fr: "Panneaux Rigides", ar: "ألواح سياج صلبة" },
    catLabel: { fr: "Catégorie : Grillage Rigide", ar: "صنف : شباك صلب" },
    desc: {
      fr: "Clôture moderne en treillis soudé, robuste et durable, à l'aspect professionnel. Panneaux de 2,5 m, en 1,5 m ou 2,0 m de haut.",
      ar: "سياج عصري ملحوم، قوي ويدوم، بمظهر مهني. ألواح بطول 2,5 م، بارتفاع 1,5 م ولا 2,0 م."
    },
    unit: { fr: "panneau", ar: "لوح" },
    cartUnit: { fr: "panneau(x)", ar: "لوح" },
    tech: {
      fr: [["Type", "Panneau rigide en treillis soudé"], ["Longueur d'un panneau", "2,5 m"], ["Hauteurs", "1,5 m • 2,0 m"], ["Diamètre du fil", "4 mm"], ["Poteaux conseillés", "1,6 m pour le panneau de 1,5 m • 2,1 m pour le panneau de 2,0 m"], ["Vente", "Au panneau"]],
      ar: [["النوع", "لوح سياج صلب ملحوم"], ["طول اللوح", "2,5 م"], ["الارتفاع", "1,5 م • 2,0 م"], ["قطر السلك", "4 مم"], ["الأعمدة المنصوح بها", "1,6 م للوح 1,5 م • 2,1 م للوح 2,0 م"], ["البيع", "باللوح"]]
    },
    howto: {
      fr: "Panneaux = longueur de clôture ÷ 2,5, arrondi au panneau supérieur. Poteaux = panneaux + 1 pour une ligne droite (pour une clôture fermée, autant de poteaux que de panneaux). Exemple : 50 m → 20 panneaux et 21 poteaux.",
      ar: "عدد الألواح = طول السياج ÷ 2,5، ونزيدو للوح اللي بعدو. عدد الأعمدة = الألواح + 1 لخط مستقيم (لسياج مسكّر، نفس عدد الألواح). مثال: 50 م ← 20 لوح و21 عمود."
    },
    calc: {
      inputs: [
        { key: "l", label: { fr: "Longueur de clôture (m)", ar: "طول السياج (م)" }, def: 50 }
      ],
      qty: (v, x) => Math.ceil(x.l / v.cover),
      valeur: (x, q) => x.l
    },
    variants: [
      { id: "pr-1", cover: 2.5, price: 140, spec: { fr: "H : 1,5 m • L : 2,5 m • fil 4 mm", ar: "ارتفاع: 1,5 م • طول: 2,5 م • سلك 4 مم" }, option: { fr: "Panneau rigide (H 1,5 m / 4 mm)", ar: "لوح صلب (1,5 م / 4 مم)" } },
      { id: "pr-2", cover: 2.5, price: 160, spec: { fr: "H : 2,0 m • L : 2,5 m • fil 4 mm", ar: "ارتفاع: 2,0 م • طول: 2,5 م • سلك 4 مم" }, option: { fr: "Panneau rigide (H 2,0 m / 4 mm)", ar: "لوح صلب (2,0 م / 4 مم)" } }
    ]
  },
  {
    id: "barbele",
    slug: "fil-barbele",
    intro: {
      fr: "Le fil barbelé renforce la sécurité d'une clôture existante : posé en haut d'un grillage ou d'un mur, il dissuade les intrusions. Vendu en bobines de 200 m, en quatre épaisseurs.",
      ar: "السلك الشائك يعزز حماية السياج الموجود: يُركّب أعلى الشباك أو الجدار لردع التسلل. يُباع في بكرات بطول 200 م وبأربع سماكات."
    },
    points: {
      fr: ["Bobines de 200 m", "Fil de 1,3 / 1,5 / 1,6 / 1,8 mm", "Galvanisé, pour l'extérieur", "À ne pas confondre avec le fil concertina (à lames)"],
      ar: ["بكرات بطول 200 م", "سلك 1,3 / 1,5 / 1,6 / 1,8 مم", "مجلفن، للاستعمال الخارجي", "مختلف على سلك الكونسرتينا (بالشفرات)"]
    },
    cat: "accessoires",
    images: ["fil-barbele-3", "fil-barbele-4", "fil-barbele-1", "fil-barbele-2"],
    measure: "length",
    name: { fr: "Fil Barbelé", ar: "سلك شائك" },
    group: { fr: "Accessoires (Fils)", ar: "إكسسوارات (أسلاك)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Fil barbelé galvanisé à picots, différent du concertina. Vendu à la bobine de 200 m pour sécuriser vos périmètres.",
      ar: "سلك شائك مجلفن بالشوك، مختلف على الكونسرتينا. يُباع بالبكرة (200 م)."
    },
    unit: { fr: "bobine", ar: "بكرة" },
    cartUnit: { fr: "bobines", ar: "بكرة" },
    tech: {
      fr: [["Type", "Fil barbelé : 2 brins torsadés avec picots"], ["Longueur de la bobine", "200 m"], ["Diamètre du fil", "1,3 • 1,5 • 1,6 • 1,8 mm"], ["Finition", "Galvanisé"], ["Pose", "En rangs, en haut d'un grillage ou d'un mur"], ["Vente", "À la bobine"]],
      ar: [["النوع", "سلك شائك: زوز خيوط مفتولين بالشوك"], ["طول البكرة", "200 م"], ["قطر السلك", "1,3 • 1,5 • 1,6 • 1,8 مم"], ["الطلاء", "مجلفن"], ["التركيب", "صفوف فوق الشباك ولا الحيط"], ["البيع", "بالبكرة"]]
    },
    howto: {
      fr: "Bobines = longueur à protéger × nombre de rangs ÷ 200 m, arrondi au supérieur. Exemple : 150 m sur 2 rangs = 300 m de fil → 2 bobines.",
      ar: "عدد البكرات = الطول المراد حمايتو × عدد الصفوف ÷ 200 م، ونزيدو للبكرة اللي بعدها. مثال: 150 م على صفّين = 300 م سلك ← 2 بكرات."
    },
    calc: {
      inputs: [
        { key: "l", label: { fr: "Longueur à protéger (m)", ar: "الطول المراد حمايتو (م)" }, def: 100 },
        { key: "r", label: { fr: "Nombre de rangs", ar: "عدد الصفوف" }, def: 2, step: 1 }
      ],
      qty: (v, x) => Math.ceil((x.l * x.r) / v.cover),
      valeur: (x) => x.l * x.r
    },
    variants: [
      { id: "fb-1", cover: 200, price: 55, spec: { fr: "Bobine 200m • 1,3 mm", ar: "بكرة 200م • 1,3 مم" }, option: { fr: "Fil Barbelé (200m / 1,3mm)", ar: "سلك شائك (200م / 1,3مم)" } },
      { id: "fb-2", cover: 200, price: 60, spec: { fr: "Bobine 200m • 1,5 mm", ar: "بكرة 200م • 1,5 مم" }, option: { fr: "Fil Barbelé (200m / 1,5mm)", ar: "سلك شائك (200م / 1,5مم)" } },
      { id: "fb-3", cover: 200, price: 70, spec: { fr: "Bobine 200m • 1,6 mm", ar: "بكرة 200م • 1,6 مم" }, option: { fr: "Fil Barbelé (200m / 1,6mm)", ar: "سلك شائك (200م / 1,6مم)" } },
      { id: "fb-4", cover: 200, price: 75, spec: { fr: "Bobine 200m • 1,8 mm", ar: "بكرة 200م • 1,8 مم" }, option: { fr: "Fil Barbelé (200m / 1,8mm)", ar: "سلك شائك (200م / 1,8مم)" } }
    ]
  },
  {
    id: "concertina",
    slug: "fil-concertina",
    intro: {
      fr: "Le fil concertina (fil à lames) est différent du fil barbelé : c'est un ruban d'acier galvanisé à lames coupantes, enroulé en spirale. Déployé en haut d'un mur ou d'une clôture, il forme une barrière très dissuasive. Vendu à la bobine : diamètre 45 cm, 7 m de long.",
      ar: "سلك الكونسرتينا (السلك بالشفرات) يختلف عن السلك الشائك: هو شريط حديد مجلفن فيه شفرات حادة، ملفوف في شكل حلزوني. كي يتفرش فوق حيط ولا سياج يعمل حاجز يمنع التسلل. يتباع بالبكرة: قطر 45 صم وطول 7 م."
    },
    points: {
      fr: ["Ruban d'acier galvanisé à lames", "Bobine de diamètre 45 cm", "Longueur déployée : 7 m", "Pour le haut des murs et des clôtures"],
      ar: ["شريط حديد مجلفن بالشفرات", "بكرة بقطر 45 صم", "الطول بعد الفرش: 7 م", "لفوق الحيوط والسياجات"]
    },
    cat: "accessoires",
    images: ["concertina-1", "concertina-2", "concertina-4", "concertina-5", "concertina-3"],
    measure: "length",
    name: { fr: "Fil Concertina", ar: "سلك كونسرتينا" },
    group: { fr: "Accessoires (Fils)", ar: "إكسسوارات (أسلاك)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Fil à lames galvanisé (concertina), différent du barbelé. Bobine de diamètre 45 cm, 7 m de long.",
      ar: "سلك بالشفرات مجلفن (كونسرتينا)، مختلف على السلك الشائك. بكرة بقطر 45 صم وطول 7 م."
    },
    unit: { fr: "bobine", ar: "بكرة" },
    cartUnit: { fr: "bobines", ar: "بكرة" },
    tech: {
      fr: [["Type", "Fil à lames (concertina) : ruban d'acier à lames coupantes"], ["Diamètre de la bobine", "45 cm"], ["Longueur déployée", "7 m par bobine"], ["Finition", "Galvanisé"], ["Pose", "En haut d'un mur ou d'une clôture"], ["Vente", "À la bobine"]],
      ar: [["النوع", "سلك بالشفرات (كونسرتينا): شريط حديد بشفرات حادة"], ["قطر البكرة", "45 صم"], ["الطول بعد الفرش", "7 م للبكرة"], ["الطلاء", "مجلفن"], ["التركيب", "فوق الحيط ولا السياج"], ["البيع", "بالبكرة"]]
    },
    howto: {
      fr: "Bobines = longueur à protéger ÷ 7 m, arrondi au supérieur. Exemple : 50 m → 7,1 → 8 bobines.",
      ar: "عدد البكرات = الطول المراد حمايتو ÷ 7 م، ونزيدو للبكرة اللي بعدها. مثال: 50 م ← 7,1 ← 8 بكرات."
    },
    calc: {
      inputs: [{ key: "l", label: { fr: "Longueur à protéger (m)", ar: "الطول المراد حمايتو (م)" }, def: 50 }],
      qty: (v, x) => Math.ceil(x.l / v.cover),
      valeur: (x) => x.l
    },
    variants: [
      { id: "cc-1", cover: 7, price: 58, spec: { fr: "Bobine Ø 45 cm • 7 m", ar: "بكرة قطر 45 صم • 7 م" }, option: { fr: "Fil Concertina (Ø 45 cm / 7m)", ar: "سلك كونسرتينا (قطر 45 صم / 7م)" } }
    ]
  },
  {
    id: "galvanise",
    slug: "fil-galvanise",
    intro: {
      fr: "Le fil lisse galvanisé sert de fil de tension pour les clôtures en grillage et convient aux usages agricoles. Il est vendu au kilo, en cinq épaisseurs (de 1,3 à 4,9 mm).",
      ar: "السلك الأملس المجلفن يُستعمل كسلك شد لأسوار الشباك ويناسب الاستعمالات الفلاحية. يُباع بالكيلوغرام وفي خمس سماكات (من 1,3 لـ 4,9 مم)."
    },
    points: {
      fr: ["Fil galvanisé", "Épaisseurs : 1,3 • 2,4 • 2,7 • 3,9 • 4,9 mm", "1,3 mm pour l'attache, 2,7 mm pour la tension", "Métrage au kg : 1,3 mm ≈ 95 m • 2,4 mm ≈ 28 m • 2,7 mm ≈ 22 m • 3,9 mm ≈ 10 m • 4,9 mm ≈ 6 m", "Vendu au kg"],
      ar: ["سلك مجلفن", "السماكة: 1,3 • 2,4 • 2,7 • 3,9 • 4,9 مم", "1,3 مم للربط، 2,7 مم للشد", "الطول في الكيلو: 1,3 مم ≈ 95 م • 2,4 مم ≈ 28 م • 2,7 مم ≈ 22 م • 3,9 مم ≈ 10 م • 4,9 مم ≈ 6 م", "يُباع بالكيلوغرام"]
    },
    cat: "accessoires",
    images: ["fil-galvanise-4", "fil-galvanise-5", "fil-galvanise-1", "fil-galvanise-2", "fil-galvanise-3"],
    measure: "weight",
    name: { fr: "Fil Galvanisé", ar: "سلك مجلفن" },
    group: { fr: "Accessoires (Fils)", ar: "إكسسوارات (أسلاك)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Fil lisse galvanisé, idéal comme fil de tension ou usage agricole. Vendu au poids (kg).",
      ar: "سلك أملس مجلفن لأسلاك الشد أو الاستخدام الفلاحي. يُباع بالكيلوغرام."
    },
    unit: { fr: "kg", ar: "كغ" },
    cartUnit: { fr: "kg", ar: "كغ" },
    tech: {
      fr: [["Type", "Fil lisse galvanisé"], ["Vente", "Au kg"], ["Ø 1,3 mm", "≈ 10,4 g/m • ≈ 96 m/kg — fil d'attache"], ["Ø 2,4 mm", "≈ 35,5 g/m • ≈ 28 m/kg"], ["Ø 2,7 mm", "≈ 45 g/m • ≈ 22 m/kg — fil de tension"], ["Ø 3,9 mm", "≈ 94 g/m • ≈ 10,7 m/kg"], ["Ø 4,9 mm", "≈ 148 g/m • ≈ 6,8 m/kg"], ["Remarque", "Valeurs théoriques (acier 7,85) : le poids réel peut varier de 2 à 3 %"]],
      ar: [["النوع", "سلك أملس مجلفن"], ["البيع", "بالكيلو"], ["قطر 1,3 مم", "≈ 10,4 غ/م • ≈ 96 م/كغ — سلك الربط"], ["قطر 2,4 مم", "≈ 35,5 غ/م • ≈ 28 م/كغ"], ["قطر 2,7 مم", "≈ 45 غ/م • ≈ 22 م/كغ — سلك الشد"], ["قطر 3,9 مم", "≈ 94 غ/م • ≈ 10,7 م/كغ"], ["قطر 4,9 مم", "≈ 148 غ/م • ≈ 6,8 م/كغ"], ["ملاحظة", "أرقام نظرية (حديد 7,85): الوزن الحقيقي ينجم يتبدّل بـ 2 لـ 3 %"]]
    },
    howto: {
      fr: "Poids (kg) = longueur totale de fil (m) ÷ mètres par kg. Pour des tiges : longueur totale = nombre de tiges × longueur d'une tige, puis ajoutez 3 à 5 % de déchet. Exemple : 1000 tiges de 2 m en 3,9 mm = 2000 m ÷ 10,7 ≈ 188 kg, soit environ 195 kg avec le déchet.",
      ar: "الوزن (كغ) = الطول الجملي للسلك (م) ÷ عدد المترات في الكيلو. للقضبان: الطول الجملي = عدد القضبان × طول القضيب، وزيد 3 لـ 5 % للضياع. مثال: 1000 قضيب بـ 2 م في 3,9 مم = 2000 م ÷ 10,7 ≈ 188 كغ، يعني تقريباً 195 كغ مع الضياع."
    },
    calc: {
      inputs: [
        { key: "l", label: { fr: "Longueur totale de fil (m)", ar: "الطول الجملي للسلك (م)" }, def: 300 },
        { key: "d", label: { fr: "Déchet (%)", ar: "الضياع (%)" }, def: 0, step: 1 }
      ],
      qty: (v, x) => Math.ceil(((x.l * (1 + x.d / 100)) / STCS_FIL_MPK(v.dia)) * 10) / 10,
      valeur: (x, q) => q
    },
    variants: [
      { id: "fg-1", dia: 1.3, cover: 1, price: 6.4, spec: { fr: "Épaisseur : 1,3 mm", ar: "السماكة: 1,3 مم" }, option: { fr: "Fil Galvanisé (1,3mm)", ar: "سلك مجلفن (1,3مم)" } },
      { id: "fg-3", dia: 2.4, cover: 1, price: 6, spec: { fr: "Épaisseur : 2,4 mm", ar: "السماكة: 2,4 مم" }, option: { fr: "Fil Galvanisé (2,4mm)", ar: "سلك مجلفن (2,4مم)" } },
      { id: "fg-2", dia: 2.7, cover: 1, price: 5.9, spec: { fr: "Épaisseur : 2,7 mm", ar: "السماكة: 2,7 مم" }, option: { fr: "Fil Galvanisé (2,7mm)", ar: "سلك مجلفن (2,7مم)" } },
      { id: "fg-4", dia: 3.9, cover: 1, price: 5.7, spec: { fr: "Épaisseur : 3,9 mm", ar: "السماكة: 3,9 مم" }, option: { fr: "Fil Galvanisé (3,9mm)", ar: "سلك مجلفن (3,9مم)" } },
      { id: "fg-5", dia: 4.9, cover: 1, price: 5.5, spec: { fr: "Épaisseur : 4,9 mm", ar: "السماكة: 4,9 مم" }, option: { fr: "Fil Galvanisé (4,9mm)", ar: "سلك مجلفن (4,9مم)" } }
    ]
  },
  {
    id: "tiges",
    slug: "tiges-fil-galvanise",
    millimes: true,
    intro: {
      fr: "Nous coupons le fil galvanisé en tiges à la longueur voulue, de 1 à 3 m, en quatre diamètres (2,4 • 2,7 • 3,9 • 4,9 mm). Le prix est donné à la tige, coupe comprise.",
      ar: "نقصّو السلك المجلفن قضبان على الطول اللي تحبو، من 1 لـ 3 م، في أربعة أقطار (2,4 • 2,7 • 3,9 • 4,9 مم). السوم بالقضيب، والقص داخل فيه."
    },
    points: {
      fr: ["Fil galvanisé coupé en tiges", "Diamètres : 2,4 • 2,7 • 3,9 • 4,9 mm", "Longueurs : 1 • 1,5 • 2 • 2,5 • 3 m", "Prix à la tige, coupe comprise"],
      ar: ["سلك مجلفن مقصوص قضبان", "الأقطار: 2,4 • 2,7 • 3,9 • 4,9 مم", "الأطوال: 1 • 1,5 • 2 • 2,5 • 3 م", "السوم بالقضيب، والقص داخل فيه"]
    },
    cat: "accessoires",
    images: ["tiges-galvanisees-1", "tiges-galvanisees-2"],
    measure: "count",
    name: { fr: "Tiges en fil galvanisé", ar: "قضبان سلك مجلفن" },
    group: { fr: "Accessoires (Fils)", ar: "إكسسوارات (أسلاك)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Fil galvanisé coupé en tiges de 1 à 3 m, en 2,4 / 2,7 / 3,9 / 4,9 mm. Prix à la tige, coupe comprise.",
      ar: "سلك مجلفن مقصوص قضبان من 1 لـ 3 م، في 2,4 / 2,7 / 3,9 / 4,9 مم. السوم بالقضيب، والقص داخل فيه."
    },
    unit: { fr: "tige", ar: "قضيب" },
    cartUnit: { fr: "tige(s)", ar: "قضيب" },
    tech: {
      fr: [["Produit", "Tiges en fil galvanisé, coupées à la longueur"], ["Diamètres", "2,4 • 2,7 • 3,9 • 4,9 mm"], ["Longueurs", "1 • 1,5 • 2 • 2,5 • 3 m"],
        ["Ø 2,4 mm", "1 m : 0,550 • 1,5 m : 0,650 • 2 m : 0,800 • 2,5 m : 0,900 • 3 m : 1,000 DT"],
        ["Ø 2,7 mm", "1 m : 0,600 • 1,5 m : 0,750 • 2 m : 0,900 • 2,5 m : 1,050 • 3 m : 1,200 DT"],
        ["Ø 3,9 mm", "1 m : 0,900 • 1,5 m : 1,200 • 2 m : 1,500 • 2,5 m : 1,800 • 3 m : 2,100 DT"],
        ["Ø 4,9 mm", "1 m : 1,250 • 1,5 m : 1,750 • 2 m : 2,200 • 2,5 m : 2,750 • 3 m : 3,250 DT"],
        ["Vente", "À la tige, coupe comprise"], ["Autre longueur", "Sur demande : demandez un devis"]],
      ar: [["المنتوج", "قضبان سلك مجلفن مقصوصة على الطول"], ["الأقطار", "2,4 • 2,7 • 3,9 • 4,9 مم"], ["الأطوال", "1 • 1,5 • 2 • 2,5 • 3 م"],
        ["قطر 2,4 مم", "1 م: 0,550 • 1,5 م: 0,650 • 2 م: 0,800 • 2,5 م: 0,900 • 3 م: 1,000 د.ت"],
        ["قطر 2,7 مم", "1 م: 0,600 • 1,5 م: 0,750 • 2 م: 0,900 • 2,5 م: 1,050 • 3 م: 1,200 د.ت"],
        ["قطر 3,9 مم", "1 م: 0,900 • 1,5 م: 1,200 • 2 م: 1,500 • 2,5 م: 1,800 • 3 م: 2,100 د.ت"],
        ["قطر 4,9 مم", "1 م: 1,250 • 1,5 م: 1,750 • 2 م: 2,200 • 2,5 م: 2,750 • 3 م: 3,250 د.ت"],
        ["البيع", "بالقضيب، والقص داخل في السوم"], ["طول آخر", "حسب الطلب: اطلب تسعيرة"]]
    },
    howto: {
      fr: "Prix total = nombre de tiges × prix d'une tige. Plus la tige est courte, plus le prix au mètre est élevé, car chaque tige demande une coupe. Exemple : 1000 tiges de 2 m en 3,9 mm = 1000 × 1,500 = 1 500 DT.",
      ar: "السوم الجملي = عدد القضبان × سوم القضيب. كل ما يكون القضيب أقصر، يغلى سوم المتر، خاطر كل قضيب يستحق قصّة. مثال: 1000 قضيب بـ 2 م في 3,9 مم = 1000 × 1,500 = 1500 د.ت."
    },
    calc: {
      inputs: [
        { key: "n", label: { fr: "Nombre de tiges", ar: "عدد القضبان" }, def: 100, step: 1 }
      ],
      qty: (v, x) => Math.ceil(x.n),
      valeur: (x, q) => q
    },
    variants: [
      { id: "tg-24-2", rod: 2, cover: 1, price: 0.8, spec: { fr: "Ø 2,4 mm · tige de 2 m", ar: "قطر 2,4 مم · قضيب 2 م" }, option: { fr: "Tige galvanisée 2,4 mm × 2 m", ar: "قضيب مجلفن 2,4 مم × 2 م" } },
      { id: "tg-24-3", rod: 3, cover: 1, price: 1.0, spec: { fr: "Ø 2,4 mm · tige de 3 m", ar: "قطر 2,4 مم · قضيب 3 م" }, option: { fr: "Tige galvanisée 2,4 mm × 3 m", ar: "قضيب مجلفن 2,4 مم × 3 م" } },
      { id: "tg-27-2", rod: 2, cover: 1, price: 0.9, spec: { fr: "Ø 2,7 mm · tige de 2 m", ar: "قطر 2,7 مم · قضيب 2 م" }, option: { fr: "Tige galvanisée 2,7 mm × 2 m", ar: "قضيب مجلفن 2,7 مم × 2 م" } },
      { id: "tg-27-3", rod: 3, cover: 1, price: 1.2, spec: { fr: "Ø 2,7 mm · tige de 3 m", ar: "قطر 2,7 مم · قضيب 3 م" }, option: { fr: "Tige galvanisée 2,7 mm × 3 m", ar: "قضيب مجلفن 2,7 مم × 3 م" } },
      { id: "tg-39-2", rod: 2, cover: 1, price: 1.5, spec: { fr: "Ø 3,9 mm · tige de 2 m", ar: "قطر 3,9 مم · قضيب 2 م" }, option: { fr: "Tige galvanisée 3,9 mm × 2 m", ar: "قضيب مجلفن 3,9 مم × 2 م" } },
      { id: "tg-39-3", rod: 3, cover: 1, price: 2.1, spec: { fr: "Ø 3,9 mm · tige de 3 m", ar: "قطر 3,9 مم · قضيب 3 م" }, option: { fr: "Tige galvanisée 3,9 mm × 3 m", ar: "قضيب مجلفن 3,9 مم × 3 م" } },
      { id: "tg-49-2", rod: 2, cover: 1, price: 2.2, spec: { fr: "Ø 4,9 mm · tige de 2 m", ar: "قطر 4,9 مم · قضيب 2 م" }, option: { fr: "Tige galvanisée 4,9 mm × 2 m", ar: "قضيب مجلفن 4,9 مم × 2 م" } },
      { id: "tg-49-3", rod: 3, cover: 1, price: 3.25, spec: { fr: "Ø 4,9 mm · tige de 3 m", ar: "قطر 4,9 مم · قضيب 3 م" }, option: { fr: "Tige galvanisée 4,9 mm × 3 m", ar: "قضيب مجلفن 4,9 مم × 3 م" } }
    ]
  },
  {
    id: "poteaux",
    slug: "poteaux-cloture",
    intro: {
      fr: "Poteaux pour clôture en panneaux rigides, en deux hauteurs : 1,6 m pour les panneaux de 1,5 m et 2,1 m pour les panneaux de 2,0 m. Vendus à l'unité.",
      ar: "أعمدة لسياج الألواح الصلبة، في زوز ارتفاعات: 1,6 م للألواح 1,5 م و2,1 م للألواح 2,0 م. تتباع بالوحدة."
    },
    points: {
      fr: ["Pour panneaux rigides", "Hauteurs : 1,6 m et 2,1 m", "Un poteau tous les 2,5 m", "Vendu à l'unité"],
      ar: ["للألواح الصلبة", "الارتفاع: 1,6 م و2,1 م", "عمود كل 2,5 م", "يتباع بالوحدة"]
    },
    cat: "accessoires",
    images: ["poteau-1"],
    measure: "count",
    name: { fr: "Poteaux de clôture", ar: "أعمدة السياج" },
    group: { fr: "Accessoires (Pose)", ar: "إكسسوارات (تركيب)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Poteaux pour panneaux rigides : 1,6 m (panneau de 1,5 m) et 2,1 m (panneau de 2,0 m). Un poteau tous les 2,5 m.",
      ar: "أعمدة للألواح الصلبة: 1,6 م (لوح 1,5 م) و2,1 م (لوح 2,0 م). عمود كل 2,5 م."
    },
    unit: { fr: "poteau", ar: "عمود" },
    cartUnit: { fr: "poteau(x)", ar: "عمود" },
    tech: {
      fr: [["Usage", "Clôture en panneaux rigides"], ["Hauteurs", "1,6 m • 2,1 m"], ["Poteau 1,6 m", "Pour panneau de 1,5 m"], ["Poteau 2,1 m", "Pour panneau de 2,0 m"], ["Espacement", "Un poteau tous les 2,5 m (longueur d'un panneau)"], ["Vente", "À l'unité"]],
      ar: [["الاستعمال", "سياج بالألواح الصلبة"], ["الارتفاع", "1,6 م • 2,1 م"], ["عمود 1,6 م", "للوح 1,5 م"], ["عمود 2,1 م", "للوح 2,0 م"], ["المسافة", "عمود كل 2,5 م (طول اللوح)"], ["البيع", "بالوحدة"]]
    },
    howto: {
      fr: "Poteaux = longueur de clôture ÷ 2,5, arrondi au supérieur, + 1 pour une ligne droite. Pour une clôture fermée (tout le tour du terrain), comptez autant de poteaux que de panneaux. Exemple : ligne droite de 50 m → 20 panneaux et 21 poteaux.",
      ar: "عدد الأعمدة = طول السياج ÷ 2,5، ونزيدو للي بعدو، + 1 لخط مستقيم. لسياج مسكّر (دورة كاملة على الأرض)، احسب نفس عدد الألواح. مثال: خط مستقيم 50 م ← 20 لوح و21 عمود."
    },
    calc: {
      inputs: [
        { key: "l", label: { fr: "Longueur de clôture en ligne droite (m)", ar: "طول السياج في خط مستقيم (م)" }, def: 50 }
      ],
      qty: (v, x) => (x.l > 0 ? Math.ceil(x.l / 2.5) + 1 : 0),
      valeur: (x, q) => q
    },
    variants: [
      { id: "po-16", cover: 1, price: 60, spec: { fr: "Hauteur 1,6 m (panneau 1,5 m)", ar: "ارتفاع 1,6 م (لوح 1,5 م)" }, option: { fr: "Poteau 1,6 m", ar: "عمود 1,6 م" } },
      { id: "po-21", cover: 1, price: 70, spec: { fr: "Hauteur 2,1 m (panneau 2,0 m)", ar: "ارتفاع 2,1 م (لوح 2,0 م)" }, option: { fr: "Poteau 2,1 m", ar: "عمود 2,1 م" } }
    ]
  },
  {
    id: "tendeur",
    slug: "tendeur-cloture",
    intro: {
      fr: "Le tendeur permet de tendre et de retendre le fil de tension d'une clôture en grillage pour qu'elle reste droite et rigide dans le temps. Vendu à l'unité.",
      ar: "الشدّاد يسمح بشدّ سلك التوتر في سياج الشباك وإعادة شدّه حتى يبقى السياج مستقيماً ومتيناً مع الوقت. يُباع بالقطعة."
    },
    points: {
      fr: ["Accessoire de pose", "Pour fil de tension galvanisé", "3 tendeurs tous les 30 m (un par rang)", "Vendu à l'unité"],
      ar: ["إكسسوار تركيب", "لسلك الشد المجلفن", "3 شدّادات كل 30 م (واحد لكل صف)", "يُباع بالقطعة"]
    },
    cat: "accessoires",
    images: ["tendeur-1"],
    measure: "count",
    name: { fr: "Tendeur de clôture", ar: "شدّاد السياج" },
    group: { fr: "Accessoires (Pose)", ar: "إكسسوارات (تركيب)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Tendeur pour fil de tension : une clôture bien droite et bien tendue. Vendu à l'unité.",
      ar: "شدّاد لسلك الشد: سياج مستقيم ومشدود جيداً. يُباع بالقطعة."
    },
    unit: { fr: "pièce", ar: "قطعة" },
    cartUnit: { fr: "pièce(s)", ar: "قطعة" },
    tech: {
      fr: [["Usage", "Tendre et retendre le fil de tension"], ["Fil conseillé", "Fil galvanisé 2,7 mm"], ["Quantité conseillée", "1 tendeur par rang, tous les 30 m environ"], ["Vente", "À l'unité"]],
      ar: [["الاستعمال", "شدّ سلك الشد وإعادة شدّو"], ["السلك المناسب", "سلك مجلفن 2,7 مم"], ["الكمية المنصوح بها", "شدّاد لكل صف، تقريباً كل 30 م"], ["البيع", "بالقطعة"]]
    },
    howto: {
      fr: "Tendeurs = nombre de rangs × (périmètre ÷ 30 m, arrondi au supérieur). Exemple : 100 m sur 3 rangs → 4 × 3 = 12 tendeurs.",
      ar: "عدد الشدّادات = عدد الصفوف × (المحيط ÷ 30 م، ونزيدو للي بعدو). مثال: 100 م على 3 صفوف ← 4 × 3 = 12 شدّاد."
    },
    calc: {
      inputs: [
        { key: "p", label: { fr: "Périmètre (m)", ar: "المحيط (م)" }, def: 100 },
        { key: "r", label: { fr: "Rangs de fil de tension", ar: "صفوف سلك الشد" }, def: 3, step: 1 }
      ],
      qty: (v, x) => x.r * Math.ceil(x.p / 30),
      valeur: (x, q) => q
    },
    variants: [
      { id: "td-1", cover: 1, price: 2.5, spec: { fr: "Tendeur • à l'unité", ar: "شدّاد • بالقطعة" }, option: { fr: "Tendeur de clôture (unité)", ar: "شدّاد السياج (قطعة)" } }
    ]
  },
  {
    id: "pince",
    slug: "pince-agrafe",
    intro: {
      fr: "La pince agrafe sert à fixer rapidement le grillage sur le fil de tension avec des agrafes, au lieu de l'attacher à la main avec du fil. Un gain de temps important sur les grandes longueurs. Les agrafes sont vendues en boîte de 1200.",
      ar: "بانسة الأغراف (Pince agrafe) تستعمل باش تثبّت الشباك على سلك الشد بالأغراف بسرعة، عوض ما تربطو باليد بالسلك. تربّحك برشا وقت في المسافات الكبيرة. الأغراف تتباع في علبة فيها 1200."
    },
    points: {
      fr: ["Fixation du grillage sur le fil de tension", "Poignées antidérapantes", "Outil professionnel", "Agrafes en boîte de 1200"],
      ar: ["تثبيت الشباك على سلك الشد", "مقابض ما تزلقش", "آلة مهنية", "الأغراف في علبة بـ 1200"]
    },
    cat: "accessoires",
    images: ["pince-agrafe-1"],
    measure: "count",
    name: { fr: "Pince Agrafe", ar: "بانسة الأغراف" },
    group: { fr: "Accessoires (Pose)", ar: "إكسسوارات (تركيب)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Pince pour agrafer le grillage sur le fil de tension : une pose plus rapide et plus propre. Agrafes en boîte de 1200.",
      ar: "بانسة باش تثبّت الشباك على سلك الشد بالأغراف: تركيب أسرع وأنظف. الأغراف في علبة بـ 1200."
    },
    unit: { fr: "unité", ar: "وحدة" },
    cartUnit: { fr: "unité(s)", ar: "وحدة" },
    tech: {
      fr: [["Usage", "Fixer le grillage sur le fil de tension avec des agrafes"], ["Agrafes", "Boîte de 1200 agrafes • une agrafe tous les 30 cm"], ["Vente", "Pince à l'unité • agrafes à la boîte"]],
      ar: [["الاستعمال", "تثبيت الشباك على سلك الشد بالأغراف"], ["الأغراف", "علبة فيها 1200 أغراف • غرافة كل 30 صم"], ["البيع", "البانسة بالقطعة • الأغراف بالعلبة"]]
    },
    variants: [
      { id: "pa-1", cover: 1, price: 130, spec: { fr: "Pince agrafe • à l'unité", ar: "بانسة الأغراف • بالقطعة" }, option: { fr: "Pince Agrafe (unité)", ar: "بانسة الأغراف (قطعة)" } }
    ]
  },
  {
    id: "agrafes",
    slug: "agrafes-cloture",
    intro: {
      fr: "Agrafes galvanisées pour pince agrafe : elles fixent le grillage sur le fil de tension en un geste, sans fil d'attache. Vendues en boîte de 1200 agrafes.",
      ar: "أغراف مجلفنة لبانسة الأغراف: تثبّت الشباك على سلك الشد في حركة وحدة، من غير سلك ربط. تتباع في علبة فيها 1200 أغراف."
    },
    points: {
      fr: ["Agrafes galvanisées", "Pour pince agrafe", "Boîte de 1200 agrafes", "Fixation rapide du grillage"],
      ar: ["أغراف مجلفنة", "لبانسة الأغراف", "علبة فيها 1200 أغراف", "تثبيت سريع للشباك"]
    },
    cat: "accessoires",
    images: ["agrafes-1"],
    measure: "count",
    name: { fr: "Agrafes de clôture", ar: "أغراف السياج" },
    group: { fr: "Accessoires (Pose)", ar: "إكسسوارات (تركيب)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Agrafes galvanisées pour pince agrafe, en boîte de 1200 : fixation rapide du grillage sur le fil de tension.",
      ar: "أغراف مجلفنة لبانسة الأغراف، في علبة بـ 1200: تثبيت سريع للشباك على سلك الشد."
    },
    unit: { fr: "boîte", ar: "علبة" },
    cartUnit: { fr: "boîte(s)", ar: "علبة" },
    tech: {
      fr: [["Type", "Agrafes pour pince agrafe"], ["Finition", "Galvanisé"], ["Conditionnement", "Boîte de 1200 agrafes"], ["Usage", "Fixer le grillage sur le fil de tension"], ["Espacement conseillé", "Une agrafe tous les 30 cm sur chaque rang"], ["Vente", "À la boîte"]],
      ar: [["النوع", "أغراف لبانسة الأغراف"], ["الطلاء", "مجلفن"], ["التعليب", "علبة فيها 1200 أغراف"], ["الاستعمال", "تثبيت الشباك على سلك الشد"], ["المسافة المنصوح بها", "غرافة كل 30 صم على كل صف"], ["البيع", "بالعلبة"]]
    },
    howto: {
      fr: "Boîtes = nombre d'agrafes nécessaires ÷ 1200, arrondi à la boîte supérieure. Nous conseillons une agrafe tous les 30 cm sur chaque rang de fil de tension : agrafes ≈ périmètre × rangs ÷ espacement (m). Exemple : 100 m, 3 rangs, une agrafe tous les 30 cm → 100 × 3 ÷ 0,3 = 1000 agrafes → 1 boîte.",
      ar: "عدد العلب = عدد الأغراف اللازمة ÷ 1200، ونزيدو للعلبة اللي بعدها. ننصحو بغرافة كل 30 صم على كل صف من سلك الشد: الأغراف ≈ المحيط × الصفوف ÷ المسافة (م). مثال: 100 م، 3 صفوف، غرافة كل 30 صم ← 100 × 3 ÷ 0,3 = 1000 غرافة ← علبة وحدة."
    },
    calc: {
      inputs: [
        { key: "p", label: { fr: "Périmètre (m)", ar: "المحيط (م)" }, def: 100 },
        { key: "r", label: { fr: "Rangs de fil de tension", ar: "صفوف سلك الشد" }, def: 3, step: 1 },
        { key: "e", label: { fr: "Espacement (cm)", ar: "المسافة (صم)" }, def: 30, step: 1 }
      ],
      qty: (v, x) => (x.e > 0 ? Math.ceil((x.p * x.r) / (x.e / 100) / 1200) : 0),
      valeur: (x, q) => q
    },
    variants: [
      { id: "ag-1", cover: 1, price: 25, spec: { fr: "Boîte de 1200 agrafes", ar: "علبة فيها 1200 أغراف" }, option: { fr: "Agrafes (boîte de 1200)", ar: "أغراف (علبة 1200)" } }
    ]
  }
];

/* Kit proposé automatiquement dans le devis quand un grillage y est ajouté.
   P = périmètre total des grillages (en mètres). Les articles déjà présents ne sont pas reproposés.
   - Fil de tension 2,7 mm : 3 rangs × P, à environ 20 m par kg
   - Tendeurs : 3 tous les 30 m (un par rang)
   - Fil d'attache 1,3 mm : environ 1 kg pour 100 m (minimum 1 kg) */
const STCS_KIT = [
  { id: "fg-2", qty: (P) => Math.ceil((3 * P) / 20), why: { fr: "Fil de tension — 3 rangs", ar: "سلك الشد — 3 صفوف" } },
  { id: "td-1", qty: (P) => 3 * Math.ceil(P / 30), why: { fr: "3 tendeurs tous les 30 m", ar: "3 شدّادات كل 30 م" } },
  { id: "fg-1", qty: (P) => Math.max(1, Math.ceil(P / 100)), why: { fr: "Fil d'attache", ar: "سلك الربط" } }
];

/* Photos de la galerie « Nos Réalisations ».
   Pour chaque nom ci-dessous il faut :
   - assets/images-catalogue/<nom>.jpg          (image agrandie)
   - assets/images-catalogue/thumbs/<nom>.webp  (miniature ~600px) */
const STCS_GALLERY = [
  "stcs-20260806-114656",
  "stcs-20260806-114700",
  "stcs-20260806-114711",
  "stcs-20260806-114734",
  "stcs-20260806-114738",
  "stcs-20260806-114855",
  "stcs-20260806-114900",
  "stcs-20260806-115006",
  "stcs-20260806-115021",
  "stcs-20260806-115024",
  "stcs-20260806-115056",
  "stcs-20260806-115059",
  "stcs-20260806-115105",
  "stcs-20260806-115106",
  "stcs-20260806-115108",
  "stcs-20260806-115218",
  "stcs-20260806-115220",
  "stcs-20260806-120550",
  "stcs-20260919-113937",
  "stcs-20260919-113944",
  "stcs-20260919-114004",
  "stcs-20260919-114010",
  "stcs-20260919-114017",
  "stcs-20260919-114022",
  "stcs-20260919-114026",
  "stcs-20260919-114030",
  "stcs-20260919-123920",
  "stcs-20260919-123924",
  "stcs-20260919-124009",
  "stcs-20261010-111126",
  "stcs-20261010-111141",
  "stcs-095cbf74",
  "stcs-11843b82",
  "stcs-44fd40db",
  "stcs-50bc1c58",
  "stcs-84a60ab4",
  "stcs-8712d974",
  "stcs-ae883ab4",
  "stcs-b561c164",
  "stcs-bd8f3250",
  "stcs-d02db200",
  "stcs-f3692291",
  "stcs-f640f7fb",
  "01338795-bb1f-4131-be3f-d21243b180a0",
  "06581291-57f6-4cbc-8744-97b2713dc25d",
  "20982cc2-c19c-4219-8c89-cc1c63fee3d7",
  "3bbed116-a3bd-44f8-a8c8-9ad8b4cfa02e",
  "3ecfc0c2-a2b8-41d0-ab72-cc8af019879b",
  "520d0a71-1371-4eac-9f3b-93aa6c4d9c35",
  "540ce16c-b070-4b2f-814c-90aeb300b769",
  "54de8536-58e6-4b68-af38-03b752409057",
  "61843a8c-b379-45bf-be97-400a5e32a5f9",
  "6b3ff609-3665-49e1-aca3-527490ded0ed",
  "76d2297f-5da6-4991-bf80-dba9a239b669",
  "a3a17b51-1d09-4101-9da6-70420243a998",
  "a8155929-8661-4ff7-803f-c7968302a473",
  "b02d3769-f992-401d-81f5-24158449786b",
  "b755da51-4420-4193-8458-62cc646b0237",
  "b999b80c-f826-44c4-afe3-ed36bea50bb5",
  "ba533a18-679c-4b5d-bc7b-6109ff1af41c",
  "bc7624f3-8d6f-4463-b8bb-d7a6725439ed",
  "bcebdb94-44e9-4076-ab97-23f984b6860d",
  "c2299912-2816-4d3f-a0aa-eb52bffe1d30",
  "cef9cb5e-80ea-44fc-8cd5-2a4676541f6e",
  "defe9818-6178-4f75-b6ed-91019d9abf98",
  "e4e7de17-d385-4b2a-be4e-e73ed8fd98ee",
  "ffaed66a-e999-4f5f-b8d8-3370283713b5",
  "web-205437",
  "web-211356",
  "web-211450",
  "fb-1797084656973",
  "fb-1797084663459",
  "fb-1797084667293",
  "fb-1797084673601",
  "fb-1797084679622",
  "fb-1797084693929",
  "fb-1797084700226"
];
