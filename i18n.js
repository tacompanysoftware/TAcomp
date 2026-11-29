/* Each English string maps to [French, Arabic]. To add a language, add a third value
   to every entry and a matching index in IDX below. */
const T = {
  Services: ["Services", "الخدمات"],
  Work: ["Réalisations", "أعمالنا"],
  Process: ["Méthode", "آلية العمل"],
  About: ["À propos", "من نحن"],
  Team: ["Équipe", "الفريق"],
  Contact: ["Contact", "تواصل"],
  "Start a project ↗": ["Démarrer un projet ↗", "ابدأ مشروعك ↗"],
  "Software engineering studio": [
    "Studio d’ingénierie logicielle",
    "استوديو هندسة البرمجيات",
  ],
  "Software,": ["Des logiciels,", "برمجيات"],
  "engineered to last.": ["conçus pour durer.", "مهندسة لتدوم."],
  "TA Company designs and builds web apps, mobile apps and intelligent automation for teams that want software they can rely on: clear in purpose, careful in detail, ready to grow.":
    [
      "TA Company conçoit et développe des applications web, mobiles et des automatisations intelligentes pour les équipes qui veulent des logiciels fiables : clairs dans leur intention, soignés dans le détail, prêts à grandir.",
      "تصمّم TA Company وتبني تطبيقات الويب والجوال وحلول الأتمتة الذكية للفرق التي تريد برمجيات يمكن الاعتماد عليها: واضحة الغاية، دقيقة التفاصيل، وجاهزة للنمو.",
    ],
  "See our work ↓": ["Voir nos réalisations ↓", "شاهد أعمالنا ↓"],
  "Web apps": ["Applications web", "تطبيقات الويب"],
  "Mobile apps": ["Applications mobiles", "تطبيقات الجوال"],
  "UI / UX design": ["Design UI / UX", "تصميم UI / UX"],
  "AI & automation": ["IA & automatisation", "الذكاء الاصطناعي والأتمتة"],
  "Backend & data": ["Backend & données", "الخلفية والبيانات"],
  "Digital consulting": ["Conseil digital", "استشارات رقمية"],
  "01 / What we do": ["01 / Nos services", "01 / ماذا نقدّم"],
  "Built around your next move.": [
    "Pensé pour votre prochain cap.",
    "مصمَّم لخطوتك القادمة.",
  ],
  "A focused set of capabilities, planned carefully and engineered to evolve with you.":
    [
      "Un ensemble ciblé de compétences, planifiées avec soin et conçues pour évoluer avec vous.",
      "مجموعة مركّزة من القدرات، مخطّط لها بعناية ومهندسة لتتطور معك.",
    ],
  "Web & Software": ["Web & Logiciels", "الويب والبرمجيات"],
  "Websites and custom software shaped around your workflows, users and goals.":
    [
      "Sites web et logiciels sur mesure, façonnés autour de vos processus, de vos utilisateurs et de vos objectifs.",
      "مواقع وبرمجيات مخصّصة تُبنى حول سير عملك ومستخدميك وأهدافك.",
    ],
  "Mobile Applications": ["Applications mobiles", "تطبيقات الجوال"],
  "Purpose-built mobile experiences that stay useful, fast and accessible.": [
    "Des expériences mobiles sur mesure, utiles, rapides et accessibles.",
    "تجارب جوال مصمّمة لغرضها، مفيدة وسريعة ومتاحة للجميع.",
  ],
  "UI / UX Design": ["Design UI / UX", "تصميم UI / UX"],
  "Clear interfaces and calm journeys that make complexity feel simple.": [
    "Des interfaces claires et des parcours apaisés qui rendent la complexité simple.",
    "واجهات واضحة ورحلات هادئة تجعل التعقيد يبدو بسيطًا.",
  ],
  Research: ["Recherche", "البحث"],
  Prototypes: ["Prototypes", "النماذج الأولية"],
  Systems: ["Systèmes", "الأنظمة"],
  "AI & Automation": ["IA & Automatisation", "الذكاء الاصطناعي والأتمتة"],
  "Assistants and workflows that take repetitive work off your team’s plate.": [
    "Des assistants et des workflows qui allègent le travail répétitif de votre équipe.",
    "مساعدون وسير عمل يخفّفون عن فريقك المهام المتكررة.",
  ],
  "Backend & Data": ["Backend & Données", "الخلفية والبيانات"],
  "Reliable foundations: databases, services and pipelines that scale quietly.":
    [
      "Des fondations fiables : bases de données, services et pipelines qui passent à l’échelle sans bruit.",
      "أسس موثوقة: قواعد بيانات وخدمات وخطوط معالجة تتوسّع بهدوء.",
    ],
  "Digital Consulting": ["Conseil digital", "استشارات رقمية"],
  "Straight advice on what to build, what to skip and what to do first.": [
    "Des conseils directs : quoi construire, quoi ignorer et par où commencer.",
    "نصيحة مباشرة: ماذا نبني، وماذا نتجاوز، ومن أين نبدأ.",
  ],
  Strategy: ["Stratégie", "الاستراتيجية"],
  Audits: ["Audits", "التدقيق"],
  Roadmaps: ["Feuilles de route", "خرائط الطريق"],
  "02 / Selected work": ["02 / Réalisations choisies", "02 / أعمال مختارة"],
  "Ideas made real.": ["Des idées concrétisées.", "أفكار تتحوّل إلى واقع."],
  "A few of the digital experiences we’ve designed and shipped.": [
    "Quelques expériences numériques que nous avons conçues et livrées.",
    "نماذج من التجارب الرقمية التي صمّمناها وأطلقناها.",
  ],
  "Bakery & custom sweets website.": [
    "Site web d’une pâtisserie et de douceurs sur mesure.",
    "موقع لمخبز وحلويات حسب الطلب.",
  ],
  "Web design · Food & commerce": [
    "Web design · Alimentation & commerce",
    "تصميم ويب · غذاء وتجارة",
  ],
  "University website concept.": [
    "Concept de site web universitaire.",
    "مفهوم موقع جامعي.",
  ],
  "Web design · Education": ["Web design · Éducation", "تصميم ويب · تعليم"],
  "Your next adventure": ["Votre prochaine aventure", "مغامرتك القادمة"],
  "Destination discovery & travel experience.": [
    "Découverte de destinations et expérience de voyage.",
    "اكتشاف الوجهات وتجربة السفر.",
  ],
  "Web design · Travel": ["Web design · Voyage", "تصميم ويب · سفر"],
  "03 / How we work": ["03 / Notre méthode", "03 / كيف نعمل"],
  "A process that moves forward.": [
    "Un processus qui avance.",
    "عملية تتقدّم إلى الأمام.",
  ],
  "Collaborative, transparent and focused, so you always know where things stand.":
    [
      "Collaboratif, transparent et ciblé, pour que vous sachiez toujours où en sont les choses.",
      "تعاون وشفافية وتركيز، لتعرف دائمًا أين وصلت الأمور.",
    ],
  Discover: ["Découvrir", "الاكتشاف"],
  "We learn the problem, the people and the goals before touching a line of code.":
    [
      "Nous comprenons le problème, les personnes et les objectifs avant d’écrire la moindre ligne de code.",
      "نفهم المشكلة والأشخاص والأهداف قبل كتابة أي سطر برمجي.",
    ],
  Design: ["Concevoir", "التصميم"],
  "Flows, interfaces and a plan you can react to early, while changes are cheap.":
    [
      "Parcours, interfaces et un plan sur lesquels réagir tôt, quand les changements coûtent peu.",
      "مسارات وواجهات وخطة يمكنك التفاعل معها مبكرًا، حين يكون التغيير رخيصًا.",
    ],
  Build: ["Construire", "البناء"],
  "Small, tested increments you can see and try as the product takes shape.": [
    "De petits incréments testés que vous pouvez voir et essayer à mesure que le produit prend forme.",
    "إصدارات صغيرة مختبَرة يمكنك رؤيتها وتجربتها مع تشكّل المنتج.",
  ],
  Evolve: ["Évoluer", "التطوّر"],
  "Launch is the start. We monitor, learn and keep improving what matters.": [
    "Le lancement n’est qu’un début. Nous suivons, apprenons et améliorons ce qui compte.",
    "الإطلاق هو البداية. نراقب ونتعلّم ونواصل تحسين ما يهم.",
  ],
  "04 / Our approach": ["04 / Notre approche", "04 / نهجنا"],
  "Engineering with intention.": [
    "L’ingénierie avec intention.",
    "هندسة بقصد.",
  ],
  "Good software is more than code. It’s a thoughtful response to a real need, built with care and made to last.":
    [
      "Un bon logiciel, c’est plus que du code. C’est une réponse réfléchie à un vrai besoin, construite avec soin et faite pour durer.",
      "البرمجيات الجيدة أكثر من مجرد شيفرة. إنها استجابة مدروسة لحاجة حقيقية، تُبنى بعناية وتدوم.",
    ],
  "Purpose before pixels": ["Le sens avant le pixel", "الغاية قبل البكسل"],
  "Every feature earns its place by solving something real.": [
    "Chaque fonctionnalité mérite sa place en résolvant un vrai problème.",
    "كل ميزة تستحق مكانها لأنها تحلّ مشكلة حقيقية.",
  ],
  "Quality in every layer": ["La qualité à chaque couche", "الجودة في كل طبقة"],
  "From the interface to the database, details are not optional.": [
    "De l’interface à la base de données, aucun détail n’est facultatif.",
    "من الواجهة إلى قاعدة البيانات، التفاصيل ليست اختيارية.",
  ],
  "Built to keep evolving": ["Conçu pour évoluer", "مبنيّ ليتطور"],
  "Clean foundations so tomorrow’s changes stay easy.": [
    "Des bases saines pour que les changements de demain restent simples.",
    "أسس نظيفة تبقي تغييرات الغد سهلة.",
  ],
  "05 / About us": ["05 / À propos de nous", "05 / من نحن"],
  "The people behind TA.": ["Les personnes derrière TA.", "الأشخاص خلف TA."],
  "Three co-founders, one shared standard: build software that’s honest, durable and a pleasure to use.":
    [
      "Trois cofondateurs, une même exigence : bâtir des logiciels honnêtes, durables et agréables à utiliser.",
      "ثلاثة مؤسسين، ومعيار واحد: بناء برمجيات صادقة ومتينة وممتعة في الاستخدام.",
    ],
  "Co-founder · Software Engineer": [
    "Cofondateur · Ingénieur logiciel",
    "مؤسس مشارك · مهندس برمجيات",
  ],
  "Builds web apps, browser games and AI-powered tools, with a focus on clean, dependable code.":
    [
      "Développe des applications web, des jeux de navigateur et des outils d’IA, avec un souci de code propre et fiable.",
      "يبني تطبيقات الويب وألعاب المتصفح وأدوات الذكاء الاصطناعي، مع اهتمام بالشيفرة النظيفة والموثوقة.",
    ],
  "Co-founder name": ["Nom du cofondateur", "اسم المؤسس"],
  "Co-founder · Role": ["Cofondateur · Rôle", "مؤسس مشارك · الدور"],
  "One or two lines about what they do and what they care about.": [
    "Une ou deux lignes sur ce qu’il fait et ce qui compte pour lui.",
    "سطر أو سطران عمّا يفعله وما يهتم به.",
  ],
  "06 / Contact": ["06 / Contact", "06 / تواصل"],
  "Have an idea?": ["Une idée ?", "لديك فكرة؟"],
  "Let’s engineer it.": ["Concevons-la.", "لنهندسها معًا."],
  "Tell us what you’re thinking and we’ll explore how to turn it into something useful.":
    [
      "Dites-nous ce que vous avez en tête et voyons comment en faire quelque chose d’utile.",
      "أخبرنا بما يدور في ذهنك ولنستكشف كيف نحوّله إلى شيء مفيد.",
    ],
  "Jijel, Algeria": ["Jijel, Algérie", "جيجل، الجزائر"],
  "Your name": ["Votre nom", "اسمك"],
  "Email address": ["Adresse e-mail", "البريد الإلكتروني"],
  "What are you looking to build?": [
    "Que souhaitez-vous créer ?",
    "ماذا تريد أن تبني؟",
  ],
  "Website or web app": ["Site web ou application web", "موقع أو تطبيق ويب"],
  "Mobile app": ["Application mobile", "تطبيق جوال"],
  "Something else": ["Autre chose", "شيء آخر"],
  "A little about your idea": [
    "Parlez-nous un peu de votre idée",
    "حدّثنا قليلًا عن فكرتك",
  ],
  "Send project inquiry ↗": ["Envoyer la demande ↗", "إرسال الطلب ↗"],
  "TA Company. Build · Innovate · Empower.": [
    "TA Company. Construire · Innover · Autonomiser.",
    "TA Company. ابنِ · ابتكر · مكِّن.",
  ],
  "Back to top ↑": ["Retour en haut ↑", "العودة للأعلى ↑"],
};

// ---------- Sélecteur de langue côté client (en / fr / ar) ----------
(() => {
  const R = document.documentElement;
  const sel = document.getElementById("lang");
  const IDX = { fr: 0, ar: 1 };
  const original = new WeakMap();
  const dict = typeof T === "object" && T !== null ? T : {};

  // Parcourt les nœuds texte visibles hors scripts, styles et #term
  const textNodes = () => {
    if (!document.body) return [];
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (n) => {
          const parent = n.parentElement;
          if (!n.nodeValue.trim() || !parent) {
            return NodeFilter.FILTER_REJECT;
          }
          return parent.closest("script,style,#term")
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT;
        },
      }
    );
    const list = [];
    while (walker.nextNode()) list.push(walker.currentNode);
    return list;
  };

  function setLang(lang) {
    const normalized = lang === "en" || lang in IDX ? lang : "en";
    R.lang = normalized;
    R.dir = normalized === "ar" ? "rtl" : "ltr";
    if (sel) sel.value = normalized;

    for (const node of textNodes()) {
      if (!original.has(node)) original.set(node, node.nodeValue);
      const raw = original.get(node);
      const key = raw.trim();
      const entry = normalized !== "en" ? dict[key] : null;
      const translated = entry ? entry[IDX[normalized]] : null;
      node.nodeValue = translated ? raw.replace(key, () => translated) : raw;
    }

    try {
      localStorage.setItem("ta-lang", normalized);
    } catch (_) {}
  }

  if (sel) {
    sel.addEventListener("change", () => setLang(sel.value));
  }

  // Ordre de priorité : ?lang= dans l'URL > localStorage > langue du navigateur
  let start = new URLSearchParams(location.search).get("lang");
  try {
    start = start || localStorage.getItem("ta-lang");
  } catch (_) {}

  setLang(start || (navigator.language || "en").slice(0, 2));
})();
})();
