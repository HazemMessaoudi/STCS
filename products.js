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

const STCS_PRODUCTS = [
  {
    id: "simple",
    slug: "grillage-simple-torsion",
    intro: {
      fr: "Le grillage simple torsion est la solution la plus économique pour clôturer un terrain, un jardin ou une exploitation agricole. Vendu en rouleaux de 25 m, il se déroule rapidement et s'adapte aux terrains irréguliers. Disponible aussi en maille 50 mm.",
      ar: "الشباك البسيط الفتل هو الحل الأكثر اقتصادية لتسييج قطعة أرض أو حديقة أو مستغلة فلاحية. يُباع في لفات بطول 25 م، سهل الفرش ويتأقلم مع الأراضي غير المستوية. متوفر أيضاً بعين 50 مم."
    },
    points: {
      fr: ["Rouleaux de 25 m", "Hauteurs : 1,5 m et 2,0 m", "Fil de 2,0 mm ou 2,2 mm", "Version maille 50 mm en 2,0 m de haut", "Résistant à la corrosion"],
      ar: ["لفات بطول 25 م", "الارتفاع: 1,5 م و2,0 م", "سلك 2,0 مم أو 2,2 مم", "نوع بعين 50 مم بارتفاع 2,0 م", "مقاوم للصدأ"]
    },
    cat: "grillages",
    subcat: "simple",
    images: ["simple-torsion-4", "simple-torsion-5", "simple-torsion-6", "simple-torsion-1", "simple-torsion-2", "simple-torsion-3"],
    measure: "length",
    name: { fr: "Grillage Simple Torsion", ar: "شباك التسييج البسيط" },
    group: { fr: "Grillage Simple Torsion", ar: "شباك بسيط الفتل" },
    catLabel: { fr: "Catégorie : Simple Torsion", ar: "صنف : بسيط الفتل (Simple Torsion)" },
    desc: {
      fr: "Grillage souple et économique, idéal pour délimiter vos terrains. Rouleaux de 25 m, fil 2,0 ou 2,2 mm, maille standard ou 50 mm.",
      ar: "شباك مرن واقتصادي لتحديد أراضيكم. لفات 25 م، سلك 2,0 أو 2,2 مم، عين عادية أو 50 مم."
    },
    unit: { fr: "RLX", ar: "لفة" },
    cartUnit: { fr: "rouleaux", ar: "لفة" },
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
      fr: "Le grillage double torsion grande maille (G.M) offre un maillage hexagonal renforcé, conçu pour un usage intensif : clôtures agricoles, protection des terrains et murs de soutènement. Disponible en rouleaux de 50 m et de 20 m.",
      ar: "الشباك المزدوج الفتل بعيون كبيرة (G.M) يوفر نسيجاً سداسياً معززاً مصمماً للاستخدام المكثف: الأسوار الفلاحية، حماية الأراضي ودعم الجدران. متوفر في لفات بطول 50 م و20 م."
    },
    points: {
      fr: ["Grande maille (G.M)", "Rouleaux de 50 m ou de 20 m", "Hauteurs : 1,5 m et 2,0 m", "Fil de 2,0 mm ou 2,2 mm", "Maillage ultra-robuste"],
      ar: ["عيون كبيرة (G.M)", "لفات بطول 50 م أو 20 م", "الارتفاع: 1,5 م و2,0 م", "سلك 2,0 مم أو 2,2 مم", "نسيج فائق المتانة"]
    },
    cat: "grillages",
    subcat: "double",
    images: ["double-torsion-4", "double-torsion-5", "double-torsion-6", "double-torsion-1", "double-torsion-2", "double-torsion-3"],
    measure: "length",
    name: { fr: "Grillage Double Torsion G.M", ar: "شباك مزدوج الفتل G.M" },
    group: { fr: "Grillage Double Torsion", ar: "شباك مزدوج الفتل" },
    catLabel: { fr: "Catégorie : Double Torsion", ar: "صنف : مزدوج الفتل (Double Torsion)" },
    desc: {
      fr: "Maillage hexagonal grande maille, ultra-robuste, pour un usage intensif et une protection durable de vos terrains.",
      ar: "شباك سداسي بعيون كبيرة، فائق المتانة، للاستخدام المكثف وحماية دائمة لأراضيكم."
    },
    unit: { fr: "RLX", ar: "لفة" },
    cartUnit: { fr: "rouleaux", ar: "لفة" },
    variants: [
      { id: "dt-1", cover: 50, price: 330, spec: { fr: "G.M • H: 2,0m • L: 50m • 2,0 mm", ar: "G.M • ارتفاع: 2,0م • طول: 50م • 2,0 مم" }, option: { fr: "Double Torsion G.M (H:2,0m / 50m / 2,0mm)", ar: "مزدوج الفتل G.M (2,0م / 50م / 2,0مم)" } },
      { id: "dt-2", cover: 20, price: 135, spec: { fr: "G.M • H: 2,0m • L: 20m • 2,0 mm", ar: "G.M • ارتفاع: 2,0م • طول: 20م • 2,0 مم" }, option: { fr: "Double Torsion G.M (H:2,0m / 20m / 2,0mm)", ar: "مزدوج الفتل G.M (2,0م / 20م / 2,0مم)" } },
      { id: "dt-3", cover: 20, price: 125, spec: { fr: "G.M • H: 1,5m • L: 20m • 2,2 mm", ar: "G.M • ارتفاع: 1,5م • طول: 20م • 2,2 مم" }, option: { fr: "Double Torsion G.M (H:1,5m / 20m / 2,2mm)", ar: "مزدوج الفتل G.M (1,5م / 20م / 2,2مم)" } },
      { id: "dt-4", cover: 20, price: 150, spec: { fr: "G.M • H: 2,0m • L: 20m • 2,2 mm", ar: "G.M • ارتفاع: 2,0م • طول: 20م • 2,2 مم" }, option: { fr: "Double Torsion G.M (H:2,0m / 20m / 2,2mm)", ar: "مزدوج الفتل G.M (2,0م / 20م / 2,2مم)" } }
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
      fr: ["Bobines de 200 m", "Fil de 1,3 / 1,5 / 1,6 / 1,8 mm", "Résistance maximale"],
      ar: ["بكرات بطول 200 م", "سلك 1,3 / 1,5 / 1,6 / 1,8 مم", "مقاومة قصوى"]
    },
    cat: "accessoires",
    images: ["fil-barbele-3", "fil-barbele-4", "fil-barbele-1", "fil-barbele-2"],
    measure: "length",
    name: { fr: "Fil Barbelé", ar: "سلك شائك" },
    group: { fr: "Accessoires (Fils)", ar: "إكسسوارات (أسلاك)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Fil barbelé offrant une résistance maximale. Vendu à la bobine de 200 m pour sécuriser vos périmètres.",
      ar: "سلك شائك يضمن حماية قصوى لمحيطك. يُباع بالبكرة (200 م)."
    },
    unit: { fr: "bobine", ar: "بكرة" },
    cartUnit: { fr: "bobines", ar: "بكرة" },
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
      fr: ["Fil galvanisé", "Épaisseurs : 1,3 • 2,4 • 2,7 • 3,9 • 4,9 mm", "Vendu au kg"],
      ar: ["سلك مجلفن", "السماكة: 1,3 • 2,4 • 2,7 • 3,9 • 4,9 مم", "يُباع بالكيلوغرام"]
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
    variants: [
      { id: "fg-1", cover: 1, price: 6.4, spec: { fr: "Épaisseur : 1,3 mm", ar: "السماكة: 1,3 مم" }, option: { fr: "Fil Galvanisé (1,3mm)", ar: "سلك مجلفن (1,3مم)" } },
      { id: "fg-3", cover: 1, price: 6, spec: { fr: "Épaisseur : 2,4 mm", ar: "السماكة: 2,4 مم" }, option: { fr: "Fil Galvanisé (2,4mm)", ar: "سلك مجلفن (2,4مم)" } },
      { id: "fg-2", cover: 1, price: 5.9, spec: { fr: "Épaisseur : 2,7 mm", ar: "السماكة: 2,7 مم" }, option: { fr: "Fil Galvanisé (2,7mm)", ar: "سلك مجلفن (2,7مم)" } },
      { id: "fg-4", cover: 1, price: 5.7, spec: { fr: "Épaisseur : 3,9 mm", ar: "السماكة: 3,9 مم" }, option: { fr: "Fil Galvanisé (3,9mm)", ar: "سلك مجلفن (3,9مم)" } },
      { id: "fg-5", cover: 1, price: 5.5, spec: { fr: "Épaisseur : 4,9 mm", ar: "السماكة: 4,9 مم" }, option: { fr: "Fil Galvanisé (4,9mm)", ar: "سلك مجلفن (4,9مم)" } }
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
      fr: ["Accessoire de pose", "Pour fil de tension galvanisé", "Vendu à l'unité"],
      ar: ["إكسسوار تركيب", "لسلك الشد المجلفن", "يُباع بالقطعة"]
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
    variants: [
      { id: "td-1", cover: 1, price: 2.5, spec: { fr: "Tendeur • à l'unité", ar: "شدّاد • بالقطعة" }, option: { fr: "Tendeur de clôture (unité)", ar: "شدّاد السياج (قطعة)" } }
    ]
  },
  {
    id: "pince",
    slug: "pince-agrafe",
    intro: {
      fr: "La pince agrafe sert à fixer rapidement le grillage sur le fil de tension avec des agrafes, au lieu de l'attacher à la main avec du fil. Un gain de temps important sur les grandes longueurs.",
      ar: "بانسة الأغراف (Pince agrafe) تستعمل باش تثبّت الشباك على سلك الشد بالأغراف بسرعة، عوض ما تربطو باليد بالسلك. تربّحك برشا وقت في المسافات الكبيرة."
    },
    points: {
      fr: ["Fixation du grillage sur le fil de tension", "Poignées antidérapantes", "Outil professionnel", "Vendue à l'unité"],
      ar: ["تثبيت الشباك على سلك الشد", "مقابض ما تزلقش", "آلة مهنية", "تتباع بالقطعة"]
    },
    cat: "accessoires",
    images: ["pince-agrafe-1"],
    measure: "count",
    name: { fr: "Pince Agrafe", ar: "بانسة الأغراف" },
    group: { fr: "Accessoires (Pose)", ar: "إكسسوارات (تركيب)" },
    catLabel: { fr: "Catégorie : Accessoires", ar: "صنف : إكسسوارات" },
    desc: {
      fr: "Pince pour agrafer le grillage sur le fil de tension : une pose plus rapide et plus propre. Vendue à l'unité.",
      ar: "بانسة باش تثبّت الشباك على سلك الشد بالأغراف: تركيب أسرع وأنظف. تتباع بالقطعة."
    },
    unit: { fr: "pièce", ar: "قطعة" },
    cartUnit: { fr: "pièce(s)", ar: "قطعة" },
    variants: [
      { id: "pa-1", cover: 1, price: 130, spec: { fr: "Pince agrafe • à l'unité", ar: "بانسة الأغراف • بالقطعة" }, option: { fr: "Pince Agrafe (unité)", ar: "بانسة الأغراف (قطعة)" } }
    ]
  }
];

/* Kit proposé automatiquement dans la facture quand un grillage y est ajouté.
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
  "stcs-8d809a74",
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
  "3d64b174-d910-4d99-a7f7-183e6d06b529",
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
