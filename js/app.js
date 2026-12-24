// =============================================================================
// CONNEXION À LA BASE SUPABASE
// Adresse du projet et clé PUBLIQUE (faite pour être visible, rien de secret ici).
// Laisser url vide ("") fait passer le site en mode démonstration local.
// =============================================================================
const SB = {
  url: "https://eqekwwvtfgrdflzkfrgy.supabase.co",
  key: "sb_publishable_tTLBr2ABkcs-0NGkyFdbgw_J5xT6tww",
}; // laisser url vide = mode démo local
const SBM = !!SB.url,
  LS = {
    g: (k) => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    s: (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    },
  },
  T = { a: null, r: LS.g("mataRT"), uid: null },
  blank = (d) => {
    ["users", "homes", "bk", "quotes", "inv", "notif", "issues"].forEach((k) => (d[k] = []));
    return d;
  };

// =============================================================================
// OFFRE : RÉSIDENCES SECONDAIRES NON LOUÉES UNIQUEMENT
// false = la commission sur loyers et les prestations liées à la location
// (annonces, prix, photos d'annonce) sont masquées partout sur le site.
// Rien n'est supprimé : remettre true les fait réapparaître. Si vous le faites,
// relisez aussi les textes de la page publique et les conditions générales.
// =============================================================================
const LOCATION = false;
const SVC_LOCATION = [
  "Annonce prête à publier",
  "Optimisation d’une annonce existante",
  "Création et optimisation d’annonce",
  "Proposition d’annonce locative",
  "Brouillon d’annonce locative",
  "Conseils tarifaires",
  "Shooting photo professionnel",
];
// Prestations proposées aux clients et aux visiteurs.
const svcPub = () => D.svc.filter((s) => LOCATION || !SVC_LOCATION.includes(s.name));

const $ = (s) => document.querySelector(s),
  $$ = (s, r) => [...(r || document).querySelectorAll(s)],
  uid = () => Math.random().toString(36).slice(2, 8),
  E = (s) =>
    String(s ?? "").replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
const ST = ["Demande", "Confirmée", "En route", "Sur place", "Terminée", "Annulée"],
  eur = (n) => {
    try {
      return new Intl.NumberFormat(LOC[(typeof S != "undefined" && S.lang) || "fr"] || "fr-FR", {
        style: "currency",
        currency: "EUR",
      }).format(+n || 0);
    } catch (e) {
      return (+n || 0).toFixed(2).replace(".", ",") + " €";
    }
  };

// =============================================================================
// DONNÉES DE DÉMONSTRATION
// Utilisées seulement en mode démonstration (sans base). Sur le site en ligne,
// les prestations, tarifs, zones et formules viennent de la base : on les modifie
// depuis l'espace administrateur, pas ici.
// =============================================================================
function seed() {
  return {
    users: [
      {
        id: "u1",
        email: "admin@mata.fr",
        pw: "admin123",
        role: "admin",
        name: "Équipe Mata Living",
        plan: "",
      },
      {
        id: "u2",
        email: "marie@demo.fr",
        pw: "owner123",
        role: "owner",
        name: "Marie Laurent",
        phone: "06 12 34 56 78",
        plan: "p2",
      },
      { id: "u3", email: "julie@mata.fr", role: "staff", name: "Julie Martin", zone: "z1" },
    ],
    plans: [
      { id: "p1", name: "Essentiel", max: 1, price: 49, visits: 4 },
      { id: "p2", name: "Confort", max: 3, price: 99, visits: 4 },
      { id: "p3", name: "Prestige", max: 10, price: 199, visits: 4 },
    ],
    svc: [
      "Visite régulière du logement:45",
      "Vérification de l’état général:35",
      "Contrôle des équipements:40",
      "Aération et entretien courant:30",
      "Ménage et remise en état:60",
      "Gestion et suivi des clés:20",
      "Réception de livraisons/prestataires:35",
      "Présence lors d’interventions techniques:50",
      "Suivi des travaux et anomalies:45",
      "Rapport de visite avec photos:25",
      "Brouillon d’annonce locative:40",
      "Conseils tarifaires:30",
      "Préparation avant arrivée:55",
      "Coordination de prestations extérieures:45",
    ].map((s, i) => ({ id: "s" + i, name: s.split(":")[0], price: +s.split(":")[1] })),
    zones: [
      { id: "z1", name: "Orléans & agglomération", fee: 0 },
      { id: "z2", name: "Loiret (hors agglo.)", fee: 25 },
      { id: "z3", name: "Île-de-France", fee: 60 },
    ],
    homes: [
      {
        id: "h1",
        owner: "u2",
        name: "Villa des Tilleuls",
        address: "12 rue des Tilleuls, Olivet",
        zone: "z1",
        type: "Maison",
        surface: 140,
        rooms: 6,
        beds: 4,
        equip: "Piscine, alarme, chaudière gaz",
        keys: "Boîte à clés",
        code: "4821",
        notes: "Arroser les orchidées.",
        instr: "Fermer volets en partant",
        emerg: "Paul Laurent — 06 98 76 54 32",
        photos: [],
      },
      {
        id: "h2",
        owner: "u2",
        name: "Appartement Cathédrale",
        address: "5 place du Martroi, Orléans",
        zone: "z1",
        type: "Appartement",
        surface: 68,
        rooms: 3,
        beds: 2,
        equip: "Ascenseur, interphone",
        keys: "Double chez gardien",
        code: "B2-77",
        notes: "",
        instr: "Relever le courrier",
        emerg: "Syndic — 02 38 00 00 00",
        photos: [],
      },
    ],
    bk: [
      {
        id: "b1",
        home: "h1",
        svc: "s0",
        date: "2026-12-04",
        slot: "09:00",
        st: 0,
        staff: "",
        notes: "",
        photos: [],
        report: "",
      },
      {
        id: "b2",
        home: "h2",
        svc: "s4",
        date: "2026-12-02",
        slot: "14:00",
        st: 1,
        staff: "u3",
        notes: "",
        photos: [],
        report: "",
      },
    ],
    quotes: [
      {
        id: "q1",
        owner: "u2",
        label: "Remise en état cuisine",
        amt: 240,
        date: "2026-11-20",
        st: "En attente",
      },
    ],
    inv: [{ id: "i1", owner: "u2", label: "Visite du 12/11", amt: 45, dep: 0, st: "Payée" }],
    notif: [{ id: "n1", to: "u2", txt: "Bienvenue chez Mata Living !", d: "2026-11-01" }],
    issues: [],
    pay: { stripe: "" },
  };
}
let D = SBM ? blank(seed()) : JSON.parse(localStorage.mata || "null") || seed();
D.reqs = D.reqs || [];
D.chg = D.chg || [];
D.co =
  D.co ||
  "Mata Living\nRaison sociale, adresse, SIRET, TVA et IBAN à compléter (espace administrateur → Paiements & intégrations)";
D.mail = D.mail || { sid: "", tid: "", key: "" };
let S = {
  view: "cal",
  me: D.users.find((u) => u.id === localStorage.mataMe),
  v: "dash",
  sel: null,
  wiz: null,
  step: 0,
  auth: 0,
};
const save = () => {
    if (!SBM) localStorage.mata = JSON.stringify(D);
  },
  G = (k, i) => D[k].find((x) => x.id == i) || {},
  toast = (t) => {
    let e = document.createElement("div");
    e.className = "toast";
    e.textContent = t;
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 2600);
  };
const notify = (to, txt) => {
  D.notif.unshift({ id: uid(), to, txt, d: new Date().toISOString().slice(0, 10) });
  save();
};
const tag = (s) =>
  `<span class="tag ${/Pay|Termin|Accept|Confirm|Trait/.test(s) ? "ok" : /Refus|Annul|Retard|Expir/.test(s) ? "no" : "w"}">${s}</span>`;
const fd = (e) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.target));
};
const inp = (n, l, v = "", t = "text", x = "") =>
  `<div><label>${l}</label><input name="${n}" type="${t}" value="${E(v)}" ${x}></div>`;
const sel = (n, l, o, v = "") =>
  `<div><label>${l}</label><select name="${n}">${o.map(([a, b]) => `<option value="${a}" ${a == v ? "selected" : ""}>${E(b)}</option>`).join("")}</select></div>`;
const tbl = (h, r) =>
  `<div class="tw"><table><tr>${h.map((x) => `<th>${x}</th>`).join("")}</tr>${r.map((c) => `<tr>${c.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("") || "<tr><td>Aucune donnée</td></tr>"}</table></div>`;
const rd = (f) =>
  new Promise((r) => {
    let x = new FileReader();
    x.onload = () => r(x.result);
    x.readAsDataURL(f);
  });

// =============================================================================
// ACTIONS (boutons, formulaires, connexion)
// =============================================================================
const A = {
  go(v, s = null) {
    S.v = v;
    S.sel = s;
    S.wiz = null;
    render();
    if (
      SBM &&
      S.me &&
      [
        "dash",
        "reqs",
        "users",
        "notif",
        "homes",
        "bks",
        "staff",
        "docs",
        "chg",
        "del_",
        "msg",
        "rep",
        "keys",
        "ctc",
      ].includes(v)
    )
      loadData().then(render);
  },
  modal(h) {
    $("#m").innerHTML = h
      ? `<div class="modal" onclick="if(event.target==this)A.modal()"><div class="pan">${h}</div></div>`
      : "";
    if (h) i18n($("#m"));
  },
  authForm(r, pl) {
    S.plan0 = pl || "";
    S.auth = r;
    A.modal(
      `<h2 class="ser" style="font-size:32px;margin:0 0 8px">${r ? "Demander un compte" : "Connexion"}</h2><form onsubmit="A.auth(event)">${
        r
          ? inp("last", "Nom", "", "text", "required") +
            inp("first", "Prénom", "", "text", "required") +
            inp("email", "Email", "", "email", "required") +
            inp("phone", "Numéro de téléphone", "", "tel", "required") +
            sel(
              "plan",
              "Abonnement choisi",
              D.plans.map((p) => [
                p.id,
                p.name +
                  " — " +
                  p.max +
                  (p.max > 1 ? " logements" : " logement") +
                  (+p.visits > 0
                    ? " — " + p.visits + " visites régulières par mois et par logement"
                    : "") +
                  " — " +
                  p.price +
                  " €/mois",
              ]),
              S.plan0,
            ) +
            `<label style="display:flex;gap:8px;align-items:flex-start;margin-top:14px"><input type="checkbox" name="nonloue" required style="width:auto;margin-top:2px"><span>Je confirme que ma résidence secondaire n’est pas mise en location.</span></label>`
          : inp("email", "Email ou identifiant", "", "text", "required") +
            inp("pw", "Mot de passe ou code provisoire", "", "password", "required")
      }<br><button class="btn" style="width:100%">${r ? "Envoyer ma demande" : "Se connecter"}</button></form><p style="font-size:12px;color:var(--mut)">${r ? "Votre demande sera examinée par Mata Living. Après validation, vous recevrez un identifiant unique et un code provisoire." + `<br>Vos données servent uniquement à étudier votre demande et à gérer votre compte. <a href="#" onclick="A.modal();A.lg('privacy');return false">Politique de confidentialité</a>.` : SBM ? "Connexion avec votre identifiant ML-xxxx (ou votre email) :" : "Démo :"}</p>${r || SBM ? "" : `<div class="row"><button class="btn s l" onclick="A.demo('marie@demo.fr','owner123')">Propriétaire</button><button class="btn s l" onclick="A.demo('admin@mata.fr','admin123')">Admin</button></div>`}<p style="font-size:12px"><a href="#" onclick="A.authForm(${r ? 0 : 1});return false">${r ? "J’ai déjà un compte" : "Pas de compte ? Faire une demande"}</a>${r ? "" : ` · <a href="#" onclick="A.forgot();return false">Mot de passe oublié ?</a>`}</p>`,
    );
  },
  demo(e, p) {
    A.login(e, p);
  },
  auth(ev) {
    let f = fd(ev);
    if (S.auth && SBM) return A.sbr(f);
    if (S.auth) {
      if (
        D.users.some((u) => u.email == f.email) ||
        D.reqs.some((r) => r.email == f.email && r.st == "En attente")
      )
        return toast("Un compte ou une demande existe déjà pour cet email");
      D.reqs.unshift({
        id: uid(),
        ...f,
        name: f.first + " " + f.last,
        date: new Date().toISOString().slice(0, 10),
        st: "En attente",
      });
      notify("admin", "Nouvelle demande de compte : " + f.name);
      save();
      A.modal();
      toast("Demande envoyée. Mata Living vous recontactera après validation.");
    } else A.login(f.email, f.pw);
  },
  login(e, p) {
    if (SBM) return A.sbl(e, p);
    e = e.trim();
    let u = D.users.find((x) => (x.email == e || x.ident == e) && x.pw == p && x.role != "staff");
    if (!u)
      return toast(
        D.reqs.some((r) => r.email == e && r.st == "En attente")
          ? "Votre demande de compte est en attente de validation."
          : "Identifiants incorrects",
      );
    S.me = u;
    localStorage.mataMe = u.id;
    S.v = "dash";
    A.modal();
    render();
    if (u.temp) A.chg();
  },
  chg() {
    A.modal(
      `<h3 class="ser" style="font-size:28px">Choisissez votre mot de passe</h3><p style="font-size:13px;color:var(--mut)">Remplacez votre code provisoire pour continuer.</p><form onsubmit="A.chg2(event)">${inp("pw", "Nouveau mot de passe (8 caractères min.)", "", "password", "required minlength=8")}<br><button class="btn">Enregistrer</button></form>`,
    );
  },
  chg2(e) {
    if (SBM) return A.sbc(fd(e).pw);
    S.me.pw = fd(e).pw;
    S.me.temp = false;
    save();
    A.modal();
    toast("Mot de passe enregistré");
  },
  out() {
    S.lg = null;
    if (SBM) {
      T.a = T.r = null;
      LS.s("mataRT", "");
      D.reqs = [];
      D.users = [];
      D.notif = [];
    }
    S.me = null;
    localStorage.mataMe = "";
    render();
  },
  reset() {
    if (confirm("Réinitialiser toutes les données de démo ?")) {
      localStorage.clear();
      location.reload();
    }
  },
};

// =============================================================================
// MENUS DES ESPACES CLIENT ET ADMINISTRATEUR
// Chaque ligne : [nom interne de la page, texte affiché dans le menu].
// =============================================================================
const MENU = {
  owner: [
    ["dash", "Tableau de bord"],
    ["homes", "Mes logements"],
    ["book", "Demander une prestation"],
    ["bks", "Interventions & calendrier"],
    ["rep", "Rapports"],
    ["docs", "Devis & factures"],
    ["keys", "Clés & accès"],
    ["chg", "Mes demandes de modification"],
    ["ctc", "Contacter Mata Living"],
    ["notif", "Notifications"],
    ["prof", "Profil"],
  ],
  admin: [
    ["dash", "Activité"],
    ["reqs", "Demandes de compte"],
    ["chg", "Demandes de modification"],
    ["del_", "Demandes de suppression"],
    ["msg", "Messages reçus"],
    ["users", "Propriétaires"],
    ["homes", "Logements"],
    ["svc", "Prestations & tarifs"],
    ["bks", "Réservations & calendrier"],
    ["rep", "Rapports"],
    ["keys", "Clés & accès"],
    ["staff", "Collaborateurs"],
    ["docs", "Devis & factures"],
    ["zones", "Zones & frais"],
    ["plans", "Abonnements"],
    ["notif", "Notifications"],
    ["legal", "Textes légaux"],
    ["prof", "Paiements & intégrations"],
  ],
};

// =============================================================================
// PAGE PUBLIQUE (vitrine du site)
// C'est ici que se trouvent les textes de la page d'accueil : titre, présentation,
// garanties, bandeau, fonctionnement, formules, contact.
// Attention : si vous changez une phrase en français, pensez à changer aussi sa
// traduction plus bas (section TRADUCTIONS), sinon elle restera en français
// pour les visiteurs anglais ou espagnols.
// =============================================================================
function pub() {
  if (S.lg) {
    let k = S.lg,
      txt = (D.legal && D.legal[k]) || LG[k].d;
    return `
<div class="top">
<div class="wrap" style="display:flex;justify-content:space-between;align-items:center;width:100%">
<div class="brand"><img class="mk" src="assets/monogramme.png" alt=""><span class="tx">Mata Living<small>Présence & résidences</small></span></div>${langSel()}<button class="btn s l" onclick="A.lg(null)">← Retour au site</button></div></div>
<div class="wrap">
<div class="sec">
<h2>${E(LG[k].t)}</h2>${S.lang != "fr" ? `<div class="pan" style="max-width:780px;margin-bottom:12px;border-color:var(--go);font-size:13px">${E(LEGAL_NOTE[S.lang] || "")}</div>` : ""}
<div class="pan" data-nt style="white-space:pre-line;max-width:780px">${E(txt)}</div>
<p style="margin-top:18px"><a href="#" onclick="A.lg(null);return false">← Retour au site</a></p></div></div>`;
  }
  return `
<div class="top">
<div class="wrap" style="display:flex;justify-content:space-between;align-items:center;width:100%">
<div class="brand"><img class="mk" src="assets/monogramme.png" alt=""><span class="tx">Mata Living<small>Présence &amp; résidences</small></span></div>
<div class="nav"><a class="h" href="#pres">Présentation</a><a class="h" href="#conf">Garanties</a><a class="h" href="#presta">Prestations</a><a class="h" href="#fonc">Fonctionnement</a><a class="h" href="#form">Formules</a><a class="h" href="#contact">Contact</a>${langSel()}<button class="btn s l" onclick="A.authForm(0)">Connexion</button><button class="btn s cta" onclick="A.authForm(1)">Demander un compte</button></div></div></div>
<div class="wrap">
<div class="hero">
<div><span class="eb">Gestion de résidences secondaires</span>
<h1>Votre patrimoine, <i>notre présence.</i></h1>
<p style="color:var(--mut)">Visites, entretien, clés, rapports photos : nous veillons sur votre résidence secondaire en votre absence.</p>
<div class="row"><button class="btn" onclick="A.authForm(1)">Commencer</button>${SBM ? `<a class="btn l" href="#form">Voir nos formules</a>` : `<button class="btn l" onclick="A.authForm(0)">Accéder à la démo</button>`}</div>
<div class="hint"><i></i>Faites défiler</div></div>
<div class="vis"><img src="assets/logo-clair.png" alt="Mata Living"></div></div>
<div class="sec" id="pres"><span class="eb">Présentation</span>
<h2>Une conciergerie de présence, élégante et rigoureuse.</h2>
<p style="max-width:700px;color:var(--mut)">Mata Living veille sur les résidences secondaires de propriétaires qui ne les louent pas. Un abonnement mensuel fixe, des visites régulières selon la formule, et des prestations à la carte quand vous en avez besoin.</p>
<p style="max-width:700px;color:var(--mut)">Vous louez votre logement ? Ce site ne s’adresse pas aux logements loués : leur gestion passe directement par Airbnb.</p></div>
<div class="sec" id="conf"><span class="eb">Ce qui vous est garanti</span><h2>Confier ses clés, sans y penser.</h2><div class="cards fam2">
<div class="card fam">
<h3>Une présence tracée</h3>
<p>Chaque passage donne lieu à un rapport daté, avec photos, consultable dans votre espace. Vous savez ce qui a été fait, et quand.</p></div>
<div class="card fam">
<h3>Vos clés sous contrôle</h3>
<p>Chaque remise et chaque retour de clés sont enregistrés, avec la date et la personne. À tout moment, vous savez qui les détient.</p></div>
<div class="card fam">
<h3>Rien sans votre accord</h3>
<p>Chaque intervention est demandée, puis confirmée une à une. Aucun devis n’est engagé sans votre acceptation, et vous êtes prévenu 48 h et 24 h avant chaque passage.</p></div>
<div class="card fam">
<h3>Vos accès restent vos accès</h3>
<p>Codes, clés, alarmes, consignes : ces informations ne sont visibles que de vous et de Mata Living, et ne sont jamais transmises à un tiers sans votre accord.</p></div>
</div></div>
<div class="shot"><div class="wrap"><p>Orléans et son agglomération.<br><b>Nous veillons sur vos logements comme sur les nôtres.</b></p></div></div>
<div class="sec" id="presta"><span class="eb">Nos prestations</span>
<h2>Une attention à chaque détail.</h2>
<div class="cards fam2">${famCards()}</div>
<p style="margin-top:18px;color:var(--mut);font-size:14px">Les formules Essentiel, Confort et Prestige comprennent 4 visites régulières par mois et par logement ; la formule Ponctuelle n’en comprend aucune. Le reste se demande à la carte, avec un devis avant toute intervention.</p></div></div>
<div class="band pin" id="fonc">
<div class="pinin">
<div class="wrap"><span class="eb" style="color:#e8d9b8">Fonctionnement</span>
<h2 style="font-size:40px;margin:6px 0 18px">Un suivi transparent.</h2>
<div class="track"><i></i></div>
<div class="cards flow">${["Créez votre compte et vos logements", "Demandez une prestation et un créneau", "Mata Living confirme manuellement", "Rappels 48 h et 24 h avant", "Rapport avec photos, devis, facture"].map((t, i) => `<div class="card"><b class="no">${i + 1}</b><p style="font-size:15px">${t}</p></div>`).join("")}</div></div></div></div>
<div class="wrap">
<div class="sec" id="form"><span class="eb">Nos formules</span>
<h2>Abonnements</h2>
<p style="max-width:700px;color:var(--mut)">Un prix fixe par mois. Réservé aux résidences secondaires non louées.</p>
<div class="pick"><label for="np">Combien de logements ?</label><input id="np" type="range" min="1" max="12" value="1" oninput="A.pick(this.value)"><b id="npv">1 logement</b></div>
<div class="cards">${D.plans.map((p) => `<div class="card pl" data-max="${p.max}"><span class="tagreco">Recommandé pour vous</span><h3>${p.name}</h3><div class="price">${p.price} €<small style="font-size:13px">/mois</small></div><p>Jusqu’à ${p.max} ${p.max > 1 ? "logements" : "logement"}</p>${+p.visits > 0 ? `<p><b>${p.visits} visite${p.visits > 1 ? "s" : ""} régulière${p.visits > 1 ? "s" : ""}</b> incluse${p.visits > 1 ? "s" : ""} par mois et par logement dans l’abonnement</p>` : ""}${LOCATION && +p.com > 0 ? `<p class="com"><b>+ ${String(p.com).replace(".", ",")} % des loyers perçus</b><br><span>commission sur nos prestations de présence et de coordination</span></p>` : ""}<button class="btn s" style="margin-top:14px;width:100%" onclick="A.authForm(1,'${p.id}')">Choisir cette formule</button></div>`).join("")}</div></div>
${
    /* TODO Fatou : section « Qui suis-je » à ajouter ici (texte et photo à fournir). */ ""
  }<div class="sec" id="contact"><span class="eb">Contact</span>
<h2>Parlons de votre logement.</h2>
<form class="pan" style="max-width:520px" onsubmit="A.ct(event)">${inp("name", "Nom", "", "text", "required")}${inp("email", "Email", "", "email", "required")}${inp("phone", "Téléphone (facultatif)", "", "tel")}<label>Message</label><textarea name="body" rows="4" required minlength="5"></textarea><br><button class="btn">Envoyer</button>
<p style="font-size:11px;color:var(--mut);margin:10px 0 0">Vos données servent uniquement à répondre à votre demande. <a href="#" onclick="A.lg('privacy');return false">Politique de confidentialité</a>.</p></form></div>
<div class="foot">© Mata Living — <a href="#" onclick="A.lg('mentions');return false">Mentions légales</a> · <a href="#" onclick="A.lg('cgv');return false">Conditions générales</a> · <a href="#" onclick="A.lg('privacy');return false">Confidentialité</a> · <a href="#contact">Contact</a></div></div>`;
}

// =============================================================================
// STRUCTURE DES ESPACES CONNECTÉS (menu latéral + contenu)
// =============================================================================
function app() {
  let m = MENU[S.me.role],
    r = S.me.role;
  return `<div class="shell"><div class="side"><div class="brand"><img class="mk" src="assets/monogramme-clair.png" alt=""><span class="tx">Mata Living</span></div>${r == "owner" ? `<div style="margin:-4px 0 8px">${langSel()}</div>` : ""}${m
    .map(([k, l]) => {
      let u = k == "notif" ? myNotif().filter((n) => !n.read).length : 0;
      return `<button class="${S.v == k ? "on" : ""}" onclick="A.go('${k}')">${l}${u ? `<span class="badge">${u}</span>` : ""}</button>`;
    })
    .join(
      "",
    )}<button style="margin-top:auto" onclick="A.out()">Déconnexion (${E(S.me.name)})</button></div><div class="main">${SBM && !["reqs", "users", "notif", "prof", "homes", "keys", "bks", "bk", "book", "staff", "dash", "docs", "svc", "zones", "plans", "chg", "del_", "msg", "legal", "rep", "cal", "ctc"].includes(S.v) ? `<div class="pan" style="margin-bottom:14px;border-color:var(--go)">Cette section n’est pas encore reliée à la base de données : ce que vous y saisissez n’est pas conservé (prochaine étape).</div>` : ""}${V[r + "_" + S.v] ? V[r + "_" + S.v]() : V[S.v] ? V[S.v]() : ""}</div></div>`;
}
const mine = () => (S.me.role == "owner" ? D.homes.filter((h) => h.owner == S.me.id) : D.homes),
  myb = () =>
    S.me.role == "owner"
      ? D.bk.filter((b) => G("homes", b.home).owner == S.me.id)
      : S.me.role == "staff"
        ? D.bk.filter((b) => b.staff == S.me.id)
        : D.bk;
const H = (t, a = "") => `<div class="mt"><h2>${E(t)}</h2><div class="row">${a}</div></div>`;
const SLOTS = ["09:00", "11:00", "14:00", "16:00"];
const busy = (d, sl, skip) =>
  D.bk.filter((b) => b.date == d && b.slot == sl && b.st != 5 && b.id != skip);
function calHTML(M, L) {
  M = String(M).slice(0, 7);
  let [y, mo] = M.split("-").map(Number),
    first = new Date(Date.UTC(y, mo - 1, 1)),
    nd = new Date(Date.UTC(y, mo, 0)).getUTCDate(),
    off = (first.getUTCDay() + 6) % 7,
    lbl = first.toLocaleDateString(LOC[S.lang] || "fr-FR", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }),
    td = new Date().toISOString().slice(0, 10),
    cells = "";
  for (let i = 0; i < off; i++) cells += '<div class="d off"></div>';
  for (let day = 1; day <= nd; day++) {
    let ds = M + "-" + String(day).padStart(2, "0"),
      ev = L.filter((b) => b.date == ds).sort((a, b) => (a.slot < b.slot ? -1 : 1));
    cells += `<div class="d${ds == td ? " today" : ""}"><span class="n">${day}</span>${ev.map((b) => `<button class="e s${b.st}" onclick="A.go('bk','${b.id}')" title="${E(b.slot + " · " + (G("svc", b.svc).name || "") + " · " + (G("homes", b.home).name || "") + " · " + ST[b.st])}">${E(b.slot)} ${E((G("homes", b.home).name || "").slice(0, 14))}</button>`).join("")}</div>`;
  }
  return `<div class="pan"><div class="calnav"><button class="btn s l" onclick="A.mv(-1)">← Mois précédent</button><b>${lbl}</b><button class="btn s l" onclick="A.mv(1)">Mois suivant →</button></div><div class="cal">${["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((d) => `<div class="dow">${d}</div>`).join("")}${cells}</div><p style="font-size:11px;color:var(--mut);margin:12px 0 0">Cliquez sur une intervention pour l’ouvrir. Couleurs : beige = à confirmer, vert = en cours, gris = terminée, rouge = annulée.</p></div>`;
}
const myNotif = () =>
  D.notif.filter((n) => n.to == S.me.id || (S.me.role == "admin" && n.to == "admin"));
const bkRows = (adm) =>
  myb()
    .sort((a, b) => (a.date > b.date ? 1 : -1))
    .map((b) => [
      E(b.date + " " + b.slot),
      E(G("homes", b.home).name),
      E(G("svc", b.svc).name),
      tag(ST[b.st]),
      `<div class="row"><button class="btn s l" onclick="A.go('bk','${b.id}')">Détail</button></div>`,
    ]);
const HC = (h, ad) =>
  `<div class="card"><h3>${E(h.name)}</h3><p>${E(h.address)}<br>${E(h.type)} · ${E(h.surface)} m² · ${E(h.rooms)} pièces</p><br><div class="row"><button class="btn s l" onclick="A.go('homes','${h.id}')">Fiche</button>${ad ? `<button class="btn s l" onclick="A.edit('${h.id}')">Modifier</button>` : cmb("home", h.id)}</div></div>`;
/* ---------- langues : français (source), anglais, espagnol ----------
   La traduction se fait après le rendu, en parcourant le texte affiché :
   le code des écrans reste en français et rien n'est dupliqué. */

// =============================================================================
// TRADUCTIONS
// TRX : phrase française exacte → traduction (anglais "en", espagnol "es").
// TRP : morceaux de phrases traduits à l'intérieur de textes plus longs.
// =============================================================================
const LANGS = [
    ["fr", "FR"],
    ["en", "EN"],
    ["es", "ES"],
  ],
  LOC = { fr: "fr-FR", en: "en-GB", es: "es-ES" };
const TRX = {
  en: {
    "Gestion de résidences secondaires":
      "Second-home care",
    "Visites, entretien, clés, rapports photos : nous veillons sur votre résidence secondaire en votre absence.":
      "Visits, upkeep, keys, photo reports: we look after your second home while you are away.",
    "Mata Living veille sur les résidences secondaires de propriétaires qui ne les louent pas. Un abonnement mensuel fixe, des visites régulières selon la formule, et des prestations à la carte quand vous en avez besoin.":
      "Mata Living looks after second homes for owners who do not rent them out. A fixed monthly subscription, regular visits depending on the plan, and additional services whenever you need them.",
    "Vous louez votre logement ? Ce site ne s’adresse pas aux logements loués : leur gestion passe directement par Airbnb.":
      "Do you rent out your property? This site is not for rented properties: they are managed directly through Airbnb.",
    "Un prix fixe par mois. Réservé aux résidences secondaires non louées.":
      "One fixed price per month. For second homes that are not rented out.",
    "Je confirme que ma résidence secondaire n’est pas mise en location.":
      "I confirm that my second home is not rented out.",
    "Un logement propre, entretenu et prêt à vivre à chacune de vos arrivées.":
      "A clean, well-kept home, ready to live in every time you arrive.",
    Présentation: "Overview",
    Prestations: "Services",
    Fonctionnement: "How it works",
    Formules: "Plans",
    Contact: "Contact",
    Connexion: "Log in",
    "Demander un compte": "Request an account",
    "Présence & résidences": "Presence & residences",
    "Votre patrimoine,": "Your property,",
    "notre présence.": "our presence.",
    "Accéder à la démo": "See the demo",
    Commencer: "Get started",
    "Nos prestations": "Our services",
    "Nos formules": "Our plans",
    "Prestations & tarifs": "Services & rates",
    "Une conciergerie de présence, élégante et rigoureuse.":
      "A presence service, elegant and rigorous.",
    "Une attention à chaque détail.": "Attention to every detail.",
    "Un suivi transparent.": "Transparent reporting.",
    "1. Créez votre compte et vos logements": "1. Create your account and your properties",
    "2. Demandez une prestation et un créneau": "2. Request a service and a time slot",
    "3. Mata Living confirme manuellement": "3. Mata Living confirms manually",
    "4. Rappels 48 h et 24 h avant": "4. Reminders 48 h and 24 h beforehand",
    "5. Rapport avec photos, devis, facture": "5. Report with photos, quote, invoice",
    "Orléans & agglomération": "Orléans & surrounding area",
    "Parlons de votre logement.": "Let’s talk about your property.",
    "Contacter Mata Living": "Contact Mata Living",
    "Vos données servent uniquement à répondre à votre demande.":
      "Your details are used only to answer your enquiry.",
    "Vos données servent uniquement à étudier votre demande et à gérer votre compte.":
      "Your details are used only to review your request and manage your account.",
    "Votre message": "Your message",
    Envoyer: "Send",
    "Zone d’intervention": "Service area",
    Nom: "Name",
    Prénom: "First name",
    Email: "Email",
    Téléphone: "Phone",
    "Numéro de téléphone": "Phone number",
    "Téléphone (facultatif)": "Phone (optional)",
    "Abonnement choisi": "Chosen plan",
    "Abonnement demandé": "Requested plan",
    "Envoyer ma demande": "Send my request",
    "Envoyer la demande": "Send the request",
    "Votre demande sera examinée par Mata Living. Après validation, vous recevrez un identifiant unique et un code provisoire.":
      "Your request will be reviewed by Mata Living. Once approved, you will receive a unique username and a temporary code.",
    "J’ai déjà un compte": "I already have an account",
    "Pas de compte ? Faire une demande": "No account? Request one",
    "Email ou identifiant": "Email or username",
    "Mot de passe": "Password",
    "Mot de passe ou code provisoire": "Password or temporary code",
    "Mot de passe oublié ?": "Forgotten your password?",
    "Se connecter": "Log in",
    "Démo :": "Demo:",
    Identifiant: "Username",
    Code: "Code",
    "Nouveau code": "New code",
    "Mentions légales": "Legal notice",
    "Conditions générales": "Terms and conditions",
    Confidentialité: "Privacy",
    "Politique de confidentialité": "Privacy policy",
    "← Retour au site": "← Back to the site",
    "← Retour": "← Back",
    "Tableau de bord": "Dashboard",
    "Mes logements": "My properties",
    Logements: "Properties",
    Logement: "Property",
    "Interventions & calendrier": "Visits & calendar",
    Calendrier: "Calendar",
    "Interventions à venir": "Upcoming visits",
    "Prochaines interventions": "Next visits",
    Intervention: "Visit",
    "Demander une prestation": "Request a service",
    "Devis & factures": "Quotes & invoices",
    "Devis (valables 30 jours)": "Quotes (valid for 30 days)",
    "Factures & paiements": "Invoices & payments",
    "Factures à régler": "Invoices to pay",
    Avoirs: "Credit notes",
    Avoir: "Credit note",
    Rapports: "Reports",
    "Rapports de visite": "Visit reports",
    Clés: "Keys",
    "Clés & accès": "Keys & access",
    Notifications: "Notifications",
    Profil: "Profile",
    "Messages reçus": "Messages received",
    Message: "Message",
    "Mes demandes de modification": "My change requests",
    "Demander une modification": "Request a change",
    "Demander la suppression de mon compte": "Request deletion of my account",
    "Supprimer mon compte": "Delete my account",
    "Aperçu public": "Public preview",
    "Bienvenue chez Mata Living !": "Welcome to Mata Living!",
    "+ Ajouter": "+ Add",
    "+ Ajouter un logement": "+ Add a property",
    Modifier: "Edit",
    Fiche: "Details",
    Détail: "Details",
    Enregistrer: "Save",
    Fermer: "Close",
    Précédent: "Back",
    Suivant: "Next",
    Accepter: "Accept",
    Refuser: "Decline",
    Annuler: "Cancel",
    Retirer: "Remove",
    Rétablir: "Restore",
    "Marquer lu": "Mark as read",
    Payer: "Pay",
    PDF: "PDF",
    Liste: "List",
    "Envoyer le message": "Send the message",
    Statut: "Status",
    Montant: "Amount",
    "Montant HT": "Amount excl. VAT",
    Acompte: "Deposit",
    "Acompte à l’acceptation (30 %)": "Deposit on acceptance (30%)",
    Encaissé: "Received",
    "Émis le": "Issued on",
    "Valable jusqu’au": "Valid until",
    Objet: "Subject",
    Désignation: "Description",
    Qté: "Qty",
    "Prix unit.": "Unit price",
    "Prix unit. HT": "Unit price excl. VAT",
    Total: "Total",
    "Total HT": "Total excl. VAT",
    "Total TTC": "Total incl. VAT",
    Note: "Note",
    Remarques: "Notes",
    Motif: "Reason",
    "Motif (facultatif)": "Reason (optional)",
    "En attente": "Pending",
    Confirmée: "Confirmed",
    "En cours": "In progress",
    Terminée: "Completed",
    Annulée: "Cancelled",
    Payée: "Paid",
    Accepté: "Accepted",
    Refusé: "Declined",
    Annulé: "Cancelled",
    "À régler": "To pay",
    "Acompte à régler": "Deposit to pay",
    "À confirmer": "To confirm",
    Demande: "Request",
    Date: "Date",
    Créneau: "Time slot",
    Prestation: "Service",
    Type: "Type",
    Zone: "Zone",
    Personne: "Person",
    Problème: "Issue",
    "Problèmes signalés": "Reported issues",
    Situation: "Status",
    Élément: "Item",
    Rubrique: "Section",
    Réponse: "Reply",
    "Email de réponse": "Reply email",
    "Email / Tél.": "Email / phone",
    Accès: "Access",
    Consignes: "Instructions",
    Équipements: "Equipment",
    Coordonnées: "Contact details",
    Urgence: "Emergency",
    Mouvement: "Movement",
    "Mode de remise": "Handover method",
    "Détenteur actuel": "Current holder",
    "Historique des remises et retours": "History of handovers and returns",
    "Aucun mouvement enregistré": "No movement recorded",
    "Aucun rapport pour le moment.": "No reports yet.",
    "Aucune donnée": "No data",
    Formule: "Plan",
    Abonnements: "Plans",
    "Limite logements": "Property limit",
    "Boîte à clés": "Key box",
    "Remise en main propre": "Handed over in person",
    Appartement: "Apartment",
    Maison: "House",
    Studio: "Studio",
    Villa: "Villa",
    Lun: "Mon",
    Mar: "Tue",
    Mer: "Wed",
    Jeu: "Thu",
    Ven: "Fri",
    Sam: "Sat",
    Dim: "Sun",
    "Mois suivant →": "Next month →",
    "← Mois précédent": "← Previous month",
    "Cliquez sur une intervention pour l’ouvrir. Couleurs : beige = à confirmer, vert = en cours, gris = terminée, rouge = annulée.":
      "Click a visit to open it. Colours: beige = to confirm, green = in progress, grey = completed, red = cancelled.",
    "Visites régulières incluses ce mois": "Regular visits included this month",
    "Visites régulières incluses / mois / logement": "Regular visits included / month / property",
    "Votre abonnement inclut 4 visites régulières par mois et par logement.":
      "Your plan includes 4 regular visits per month and per property.",
    "Votre demande sera confirmée manuellement par Mata Living.":
      "Your request will be confirmed manually by Mata Living.",
    "Une question générale ? Écrivez-nous. Pour une demande portant sur un logement, une intervention ou un devis précis, utilisez plutôt le bouton « Demander une modification » sur l’élément concerné.":
      "A general question? Write to us. For anything about a specific property, visit or quote, use the “Request a change” button on the item itself.",
    "Vous pouvez demander la suppression de votre compte et de vos données personnelles (logements, photos, contacts, accès). Les devis et factures sont conservés pendant la durée légale. Votre demande sera traitée par Mata Living.":
      "You may request deletion of your account and of your personal data (properties, photos, contacts, access details). Quotes and invoices are kept for the legally required period. Your request will be handled by Mata Living.",
    DEVIS: "QUOTE",
    FACTURE: "INVOICE",
    AVOIR: "CREDIT NOTE",
    "Établi pour": "Prepared for",
    "Facturé à": "Billed to",
    "Avoir au bénéfice de": "Credit note for",
    "Reste à régler": "Balance due",
    "Facture acquittée": "Invoice paid",
    "Montant de l’avoir": "Credit note amount",
    "Montant de l’avoir TTC": "Credit note amount incl. VAT",
    "Enregistrer en PDF / Imprimer": "Save as PDF / Print",
    "Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».":
      "In the print dialog, choose “Save as PDF”.",
    "Devis valable 30 jours. Pour l’accepter, répondez depuis votre espace Mata Living.":
      "This quote is valid for 30 days. To accept it, reply from your Mata Living account.",
    "TVA non applicable, art. 293 B du CGI.":
      "VAT not applicable — article 293 B of the French General Tax Code.",
    Propriétaire: "Owner",
    Propriétaires: "Owners",
    Client: "Client",
    Clients: "Clients",
    "Veiller sur le logement": "Watching over the property",
    "Des passages réguliers, un œil sur tout ce qui peut se dégrader en votre absence.":
      "Regular visits, and an eye on everything that can deteriorate while you are away.",
    "Entretenir et préparer": "Upkeep and preparation",
    "Un logement propre et prêt à vivre, que ce soit pour vous ou pour vos locataires.":
      "A clean home, ready to live in, whether for you or for your tenants.",
    "Recevoir et coordonner": "Access and coordination",
    "Nous ouvrons la porte à votre place et suivons les intervenants jusqu’au bout.":
      "We open the door in your place and see the work through to the end.",
    "Rendre compte": "Reporting back",
    "Après chaque passage, un rapport photo. Et nos conseils quand vous les demandez.":
      "A photo report after every visit. And our advice whenever you ask for it.",
    "Sur mesure": "Bespoke",
    "Une demande qui ne rentre dans aucune case ? Parlons-en.":
      "A request that fits none of the boxes? Let’s talk about it.",
    "Les formules Essentiel, Confort et Prestige comprennent 4 visites régulières par mois et par logement ; la formule Ponctuelle n’en comprend aucune. Le reste se demande à la carte, avec un devis avant toute intervention.":
      "The Essentiel, Confort and Prestige plans include 4 regular visits per month and per property; the Ponctuelle plan includes none. Everything else is requested as you need it, with a quote before any work begins.",
    "commission sur nos prestations de présence et de coordination":
      "commission on our presence and coordination services",
    "Voir nos formules": "See our plans",
    "Ce qui vous est garanti": "What you are guaranteed",
    "Confier ses clés, sans y penser.": "Hand over your keys, and stop thinking about them.",
    Garanties: "Guarantees",
    "Une présence tracée": "A documented presence",
    "Chaque passage donne lieu à un rapport daté, avec photos, consultable dans votre espace. Vous savez ce qui a été fait, et quand.":
      "Every visit produces a dated report with photos, available in your account. You know what was done, and when.",
    "Vos clés sous contrôle": "Your keys accounted for",
    "Chaque remise et chaque retour de clés sont enregistrés, avec la date et la personne. À tout moment, vous savez qui les détient.":
      "Every key handover and return is recorded, with the date and the person. At any moment you know who holds them.",
    "Rien sans votre accord": "Nothing without your say-so",
    "Chaque intervention est demandée, puis confirmée une à une. Aucun devis n’est engagé sans votre acceptation, et vous êtes prévenu 48 h et 24 h avant chaque passage.":
      "Every visit is requested, then confirmed one by one. No quote goes ahead without your acceptance, and you are notified 48 h and 24 h before each visit.",
    "Vos accès restent vos accès": "Your access stays yours",
    "Codes, clés, alarmes, consignes : ces informations ne sont visibles que de vous et de Mata Living, et ne sont jamais transmises à un tiers sans votre accord.":
      "Codes, keys, alarms, instructions: this information is visible only to you and Mata Living, and is never passed to a third party without your agreement.",
    "Choisir cette formule": "Choose this plan",
    "Nom du logement": "Property name",
    "Ajouter un logement": "Add a property",
    "Type de logement": "Property type",
    "Choisir un logement": "Choose a property",
    "Valoriser votre bien": "Showing your property at its best",
    "Nous préparons tout — photos, texte, prix conseillé — et nous vous le remettons en brouillon. Vous publiez vous-même votre annonce, et vous restez maître de votre bien.":
      "We prepare everything — photos, wording, suggested price — and hand it to you as a draft. You publish your own listing, and you stay in control of your property.",
    "Des passages réguliers, un œil sur tout ce qui peut se dégrader en votre absence, et un rapport photo après chaque passage.":
      "Regular visits, an eye on everything that can deteriorate while you are away, and a photo report after each one.",
    "Combien de logements ?": "How many properties?",
    "Recommandé pour vous": "Recommended for you",
    "Faites défiler": "Scroll down",
    "Orléans et son agglomération.": "Orléans and the surrounding area.",
    "Nous veillons sur vos logements comme sur les nôtres.":
      "We look after your properties as if they were our own.",
  },
  es: {
    "Gestion de résidences secondaires":
      "Gestión de segundas residencias",
    "Visites, entretien, clés, rapports photos : nous veillons sur votre résidence secondaire en votre absence.":
      "Visitas, mantenimiento, llaves, informes con fotos: cuidamos de su segunda residencia en su ausencia.",
    "Mata Living veille sur les résidences secondaires de propriétaires qui ne les louent pas. Un abonnement mensuel fixe, des visites régulières selon la formule, et des prestations à la carte quand vous en avez besoin.":
      "Mata Living cuida de las segundas residencias de propietarios que no las alquilan. Una suscripción mensual fija, visitas regulares según el plan y servicios a la carta cuando los necesite.",
    "Vous louez votre logement ? Ce site ne s’adresse pas aux logements loués : leur gestion passe directement par Airbnb.":
      "¿Alquila su vivienda? Este sitio no está destinado a viviendas alquiladas: su gestión pasa directamente por Airbnb.",
    "Un prix fixe par mois. Réservé aux résidences secondaires non louées.":
      "Un precio fijo al mes. Reservado a segundas residencias no alquiladas.",
    "Je confirme que ma résidence secondaire n’est pas mise en location.":
      "Confirmo que mi segunda residencia no se alquila.",
    "Un logement propre, entretenu et prêt à vivre à chacune de vos arrivées.":
      "Una vivienda limpia, cuidada y lista para habitar en cada una de sus llegadas.",
    Présentation: "Presentación",
    Prestations: "Servicios",
    Fonctionnement: "Cómo funciona",
    Formules: "Planes",
    Contact: "Contacto",
    Connexion: "Iniciar sesión",
    "Demander un compte": "Solicitar una cuenta",
    "Présence & résidences": "Presencia y residencias",
    "Votre patrimoine,": "Su patrimonio,",
    "notre présence.": "nuestra presencia.",
    "Accéder à la démo": "Ver la demostración",
    Commencer: "Empezar",
    "Nos prestations": "Nuestros servicios",
    "Nos formules": "Nuestros planes",
    "Prestations & tarifs": "Servicios y tarifas",
    "Une conciergerie de présence, élégante et rigoureuse.":
      "Un servicio de conserjería, elegante y riguroso.",
    "Une attention à chaque détail.": "Atención a cada detalle.",
    "Un suivi transparent.": "Un seguimiento transparente.",
    "1. Créez votre compte et vos logements": "1. Cree su cuenta y sus viviendas",
    "2. Demandez une prestation et un créneau": "2. Solicite un servicio y una franja horaria",
    "3. Mata Living confirme manuellement": "3. Mata Living confirma manualmente",
    "4. Rappels 48 h et 24 h avant": "4. Recordatorios 48 h y 24 h antes",
    "5. Rapport avec photos, devis, facture": "5. Informe con fotos, presupuesto, factura",
    "Orléans & agglomération": "Orleans y su área metropolitana",
    "Parlons de votre logement.": "Hablemos de su vivienda.",
    "Contacter Mata Living": "Contactar con Mata Living",
    "Vos données servent uniquement à répondre à votre demande.":
      "Sus datos se utilizan únicamente para responder a su solicitud.",
    "Vos données servent uniquement à étudier votre demande et à gérer votre compte.":
      "Sus datos se utilizan únicamente para estudiar su solicitud y gestionar su cuenta.",
    "Votre message": "Su mensaje",
    Envoyer: "Enviar",
    "Zone d’intervention": "Zona de intervención",
    Nom: "Nombre",
    Prénom: "Nombre de pila",
    Email: "Correo electrónico",
    Téléphone: "Teléfono",
    "Numéro de téléphone": "Número de teléfono",
    "Téléphone (facultatif)": "Teléfono (opcional)",
    "Abonnement choisi": "Plan elegido",
    "Abonnement demandé": "Plan solicitado",
    "Envoyer ma demande": "Enviar mi solicitud",
    "Envoyer la demande": "Enviar la solicitud",
    "Votre demande sera examinée par Mata Living. Après validation, vous recevrez un identifiant unique et un code provisoire.":
      "Su solicitud será revisada por Mata Living. Tras la validación, recibirá un identificador único y un código provisional.",
    "J’ai déjà un compte": "Ya tengo una cuenta",
    "Pas de compte ? Faire une demande": "¿No tiene cuenta? Solicítela",
    "Email ou identifiant": "Correo o identificador",
    "Mot de passe": "Contraseña",
    "Mot de passe ou code provisoire": "Contraseña o código provisional",
    "Mot de passe oublié ?": "¿Olvidó su contraseña?",
    "Se connecter": "Iniciar sesión",
    "Démo :": "Demo:",
    Identifiant: "Identificador",
    Code: "Código",
    "Nouveau code": "Nuevo código",
    "Mentions légales": "Aviso legal",
    "Conditions générales": "Condiciones generales",
    Confidentialité: "Privacidad",
    "Politique de confidentialité": "Política de privacidad",
    "← Retour au site": "← Volver al sitio",
    "← Retour": "← Volver",
    "Tableau de bord": "Panel de control",
    "Mes logements": "Mis viviendas",
    Logements: "Viviendas",
    Logement: "Vivienda",
    "Interventions & calendrier": "Intervenciones y calendario",
    Calendrier: "Calendario",
    "Interventions à venir": "Intervenciones próximas",
    "Prochaines interventions": "Próximas intervenciones",
    Intervention: "Intervención",
    "Demander une prestation": "Solicitar un servicio",
    "Devis & factures": "Presupuestos y facturas",
    "Devis (valables 30 jours)": "Presupuestos (válidos 30 días)",
    "Factures & paiements": "Facturas y pagos",
    "Factures à régler": "Facturas pendientes",
    Avoirs: "Abonos",
    Avoir: "Abono",
    Rapports: "Informes",
    "Rapports de visite": "Informes de visita",
    Clés: "Llaves",
    "Clés & accès": "Llaves y accesos",
    Notifications: "Notificaciones",
    Profil: "Perfil",
    "Messages reçus": "Mensajes recibidos",
    Message: "Mensaje",
    "Mes demandes de modification": "Mis solicitudes de modificación",
    "Demander une modification": "Solicitar una modificación",
    "Demander la suppression de mon compte": "Solicitar la eliminación de mi cuenta",
    "Supprimer mon compte": "Eliminar mi cuenta",
    "Aperçu public": "Vista pública",
    "Bienvenue chez Mata Living !": "¡Bienvenido a Mata Living!",
    "+ Ajouter": "+ Añadir",
    "+ Ajouter un logement": "+ Añadir una vivienda",
    Modifier: "Editar",
    Fiche: "Ficha",
    Détail: "Detalle",
    Enregistrer: "Guardar",
    Fermer: "Cerrar",
    Précédent: "Anterior",
    Suivant: "Siguiente",
    Accepter: "Aceptar",
    Refuser: "Rechazar",
    Annuler: "Anular",
    Retirer: "Retirar",
    Rétablir: "Restablecer",
    "Marquer lu": "Marcar como leído",
    Payer: "Pagar",
    PDF: "PDF",
    Liste: "Lista",
    "Envoyer le message": "Enviar el mensaje",
    Statut: "Estado",
    Montant: "Importe",
    "Montant HT": "Importe sin IVA",
    Acompte: "Anticipo",
    "Acompte à l’acceptation (30 %)": "Anticipo a la aceptación (30 %)",
    Encaissé: "Cobrado",
    "Émis le": "Emitido el",
    "Valable jusqu’au": "Válido hasta",
    Objet: "Concepto",
    Désignation: "Concepto",
    Qté: "Cant.",
    "Prix unit.": "Precio unit.",
    "Prix unit. HT": "Precio unit. sin IVA",
    Total: "Total",
    "Total HT": "Total sin IVA",
    "Total TTC": "Total con IVA",
    Note: "Nota",
    Remarques: "Observaciones",
    Motif: "Motivo",
    "Motif (facultatif)": "Motivo (opcional)",
    "En attente": "Pendiente",
    Confirmée: "Confirmada",
    "En cours": "En curso",
    Terminée: "Finalizada",
    Annulée: "Anulada",
    Payée: "Pagada",
    Accepté: "Aceptado",
    Refusé: "Rechazado",
    Annulé: "Anulado",
    "À régler": "Pendiente de pago",
    "Acompte à régler": "Anticipo pendiente",
    "À confirmer": "Por confirmar",
    Demande: "Solicitud",
    Date: "Fecha",
    Créneau: "Franja horaria",
    Prestation: "Servicio",
    Type: "Tipo",
    Zone: "Zona",
    Personne: "Persona",
    Problème: "Problema",
    "Problèmes signalés": "Problemas notificados",
    Situation: "Situación",
    Élément: "Elemento",
    Rubrique: "Apartado",
    Réponse: "Respuesta",
    "Email de réponse": "Correo de respuesta",
    "Email / Tél.": "Correo / tel.",
    Accès: "Acceso",
    Consignes: "Instrucciones",
    Équipements: "Equipamiento",
    Coordonnées: "Datos de contacto",
    Urgence: "Emergencia",
    Mouvement: "Movimiento",
    "Mode de remise": "Forma de entrega",
    "Détenteur actuel": "Poseedor actual",
    "Historique des remises et retours": "Historial de entregas y devoluciones",
    "Aucun mouvement enregistré": "Ningún movimiento registrado",
    "Aucun rapport pour le moment.": "Ningún informe por el momento.",
    "Aucune donnée": "Sin datos",
    Formule: "Plan",
    Abonnements: "Planes",
    "Limite logements": "Límite de viviendas",
    "Boîte à clés": "Caja de llaves",
    "Remise en main propre": "Entrega en mano",
    Appartement: "Apartamento",
    Maison: "Casa",
    Studio: "Estudio",
    Villa: "Villa",
    Lun: "Lun",
    Mar: "Mar",
    Mer: "Mié",
    Jeu: "Jue",
    Ven: "Vie",
    Sam: "Sáb",
    Dim: "Dom",
    "Mois suivant →": "Mes siguiente →",
    "← Mois précédent": "← Mes anterior",
    "Cliquez sur une intervention pour l’ouvrir. Couleurs : beige = à confirmer, vert = en cours, gris = terminée, rouge = annulée.":
      "Haga clic en una intervención para abrirla. Colores: beige = por confirmar, verde = en curso, gris = finalizada, rojo = anulada.",
    "Visites régulières incluses ce mois": "Visitas regulares incluidas este mes",
    "Visites régulières incluses / mois / logement": "Visitas regulares incluidas / mes / vivienda",
    "Votre abonnement inclut 4 visites régulières par mois et par logement.":
      "Su plan incluye 4 visitas regulares al mes y por vivienda.",
    "Votre demande sera confirmée manuellement par Mata Living.":
      "Su solicitud será confirmada manualmente por Mata Living.",
    "Une question générale ? Écrivez-nous. Pour une demande portant sur un logement, une intervention ou un devis précis, utilisez plutôt le bouton « Demander une modification » sur l’élément concerné.":
      "¿Una pregunta general? Escríbanos. Para una solicitud sobre una vivienda, una intervención o un presupuesto concreto, utilice el botón «Solicitar una modificación» en el elemento correspondiente.",
    "Vous pouvez demander la suppression de votre compte et de vos données personnelles (logements, photos, contacts, accès). Les devis et factures sont conservés pendant la durée légale. Votre demande sera traitée par Mata Living.":
      "Puede solicitar la eliminación de su cuenta y de sus datos personales (viviendas, fotos, contactos, accesos). Los presupuestos y las facturas se conservan durante el plazo legal. Su solicitud será tramitada por Mata Living.",
    DEVIS: "PRESUPUESTO",
    FACTURE: "FACTURA",
    AVOIR: "ABONO",
    "Établi pour": "Emitido para",
    "Facturé à": "Facturado a",
    "Avoir au bénéfice de": "Abono a favor de",
    "Reste à régler": "Pendiente de pago",
    "Facture acquittée": "Factura pagada",
    "Montant de l’avoir": "Credit note amount",
    "Montant de l’avoir TTC": "Importe del abono con IVA",
    "Enregistrer en PDF / Imprimer": "Guardar como PDF / Imprimir",
    "Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».":
      "En la ventana de impresión, elija «Guardar como PDF».",
    "Devis valable 30 jours. Pour l’accepter, répondez depuis votre espace Mata Living.":
      "Presupuesto válido 30 días. Para aceptarlo, responda desde su espacio Mata Living.",
    "TVA non applicable, art. 293 B du CGI.":
      "IVA no aplicable — artículo 293 B del Código General de Impuestos francés.",
    Propriétaire: "Propietario",
    Propriétaires: "Propietarios",
    Client: "Cliente",
    Clients: "Clientes",
    "Veiller sur le logement": "Velar por la vivienda",
    "Des passages réguliers, un œil sur tout ce qui peut se dégrader en votre absence.":
      "Visitas regulares y un ojo puesto en todo lo que puede deteriorarse en su ausencia.",
    "Entretenir et préparer": "Mantener y preparar",
    "Un logement propre et prêt à vivre, que ce soit pour vous ou pour vos locataires.":
      "Una vivienda limpia y lista para habitar, ya sea para usted o para sus inquilinos.",
    "Recevoir et coordonner": "Recibir y coordinar",
    "Nous ouvrons la porte à votre place et suivons les intervenants jusqu’au bout.":
      "Abrimos la puerta en su lugar y seguimos a los profesionales hasta el final.",
    "Rendre compte": "Rendir cuentas",
    "Après chaque passage, un rapport photo. Et nos conseils quand vous les demandez.":
      "Después de cada visita, un informe con fotos. Y nuestros consejos cuando los pida.",
    "Sur mesure": "A medida",
    "Une demande qui ne rentre dans aucune case ? Parlons-en.":
      "¿Una petición que no encaja en ninguna casilla? Hablemos.",
    "Les formules Essentiel, Confort et Prestige comprennent 4 visites régulières par mois et par logement ; la formule Ponctuelle n’en comprend aucune. Le reste se demande à la carte, avec un devis avant toute intervention.":
      "Los planes Essentiel, Confort y Prestige incluyen 4 visitas regulares al mes y por vivienda; el plan Ponctuelle no incluye ninguna. El resto se solicita a la carta, con un presupuesto antes de cualquier intervención.",
    "commission sur nos prestations de présence et de coordination":
      "comisión sobre nuestros servicios de presencia y coordinación",
    "Voir nos formules": "Ver nuestros planes",
    "Ce qui vous est garanti": "Lo que se le garantiza",
    "Confier ses clés, sans y penser.": "Entregar las llaves y dejar de pensar en ello.",
    Garanties: "Garantías",
    "Une présence tracée": "Una presencia documentada",
    "Chaque passage donne lieu à un rapport daté, avec photos, consultable dans votre espace. Vous savez ce qui a été fait, et quand.":
      "Cada visita genera un informe fechado, con fotos, disponible en su espacio. Usted sabe qué se hizo y cuándo.",
    "Vos clés sous contrôle": "Sus llaves bajo control",
    "Chaque remise et chaque retour de clés sont enregistrés, avec la date et la personne. À tout moment, vous savez qui les détient.":
      "Cada entrega y cada devolución de llaves queda registrada, con la fecha y la persona. En todo momento sabe quién las tiene.",
    "Rien sans votre accord": "Nada sin su acuerdo",
    "Chaque intervention est demandée, puis confirmée une à une. Aucun devis n’est engagé sans votre acceptation, et vous êtes prévenu 48 h et 24 h avant chaque passage.":
      "Cada intervención se solicita y se confirma una por una. Ningún presupuesto se ejecuta sin su aceptación, y se le avisa 48 h y 24 h antes de cada visita.",
    "Vos accès restent vos accès": "Sus accesos siguen siendo suyos",
    "Codes, clés, alarmes, consignes : ces informations ne sont visibles que de vous et de Mata Living, et ne sont jamais transmises à un tiers sans votre accord.":
      "Códigos, llaves, alarmas, instrucciones: esta información solo es visible para usted y Mata Living, y nunca se transmite a terceros sin su acuerdo.",
    "Choisir cette formule": "Elegir este plan",
    "Nom du logement": "Nombre de la vivienda",
    "Ajouter un logement": "Añadir una vivienda",
    "Type de logement": "Tipo de vivienda",
    "Choisir un logement": "Elegir una vivienda",
    "Valoriser votre bien": "Dar valor a su propiedad",
    "Nous préparons tout — photos, texte, prix conseillé — et nous vous le remettons en brouillon. Vous publiez vous-même votre annonce, et vous restez maître de votre bien.":
      "Lo preparamos todo — fotos, texto, precio recomendado — y se lo entregamos como borrador. Usted publica su propio anuncio y sigue siendo dueño de su vivienda.",
    "Des passages réguliers, un œil sur tout ce qui peut se dégrader en votre absence, et un rapport photo après chaque passage.":
      "Visitas regulares, un ojo puesto en todo lo que puede deteriorarse en su ausencia y un informe con fotos tras cada paso.",
    "Combien de logements ?": "¿Cuántas viviendas?",
    "Recommandé pour vous": "Recomendado para usted",
    "Faites défiler": "Desplácese",
    "Orléans et son agglomération.": "Orleans y su área metropolitana.",
    "Nous veillons sur vos logements comme sur les nôtres.":
      "Cuidamos de sus viviendas como de las nuestras.",
  },
};
const TRP = {
  en: [
    [
      "visites régulières incluses par mois et par logement dans l’abonnement",
      "regular visits included per month and per property in the plan",
    ],
    [
      "Mata Living ne facture que sa prestation de coordination.",
      "Mata Living invoices only its coordination work.",
    ],
    [
      "incluses par mois et par logement dans l’abonnement",
      "included per month and per property in the plan",
    ],
    [
      "Mata Living n’assure pas la gestion locative",
      "Mata Living does not handle rental management",
    ],
    ["Présence lors d’interventions techniques", "Attendance during technical work"],
    ["Coordination de prestations extérieures", "Coordinating outside services"],
    ["sont facturés directement au client par", "are invoiced directly to the client by"],
    ["Réception de livraisons/prestataires", "Receiving deliveries and contractors"],
    ["visite(s) régulière(s)/mois/logement", "regular visit(s)/month/property"],
    ["Optimisation d’une annonce existante", "Improving an existing listing"],
    ["Création et optimisation d’annonce", "Listing creation and optimisation"],
    ["Suivi des travaux et anomalies", "Monitoring works and faults"],
    ["Vérification de l’état général", "General condition check"],
    ["Proposition d’annonce locative", "Draft rental listing"],
    ["Rapport de visite avec photos", "Visit report with photos"],
    ["Aération et entretien courant", "Airing and routine upkeep"],
    ["Visite régulière du logement", "Regular property visit"],
    ["Brouillon d’annonce locative", "Draft rental listing"],
    ["Zones & frais de déplacement", "Zones & travel fees"],
    ["Les travaux, d’un montant de", "The works, amounting to"],
    ["Shooting photo professionnel", "Professional photo shoot"],
    ["Préparation avant arrivée", "Preparation before arrival"],
    ["Gestion et suivi des clés", "Key handling and tracking"],
    ["Contrôle des équipements", "Equipment check"],
    ["Ménage et remise en état", "Cleaning and making good"],
    ["Coordination de travaux", "Works coordination"],
    ["Coordination et suivi :", "Coordination and supervision:"],
    ["Annonce prête à publier", "Listing ready to publish"],
    ["Tout marquer comme lu", "Mark all as read"],
    ["Conseils tarifaires", "Pricing advice"],
    ["% des loyers perçus", "% of rent received"],
    ["visites régulières", "regular visits"],
    ["Valable jusqu’au :", "Valid until:"],
    ["Petite maintenance", "Minor maintenance"],
    ["Facture d’origine", "Original invoice"],
    ["Gestion du linge", "Linen service"],
    ["Prix/mois (€)", "Price/month (€)"],
    ["Appartement ·", "Apartment ·"],
    ["par logement", "per property"],
    ["logement(s)", "propert(ies)"],
    ["Déconnexion", "Log out"],
    ["(minimum de", "(minimum of"],
    ["(plafond de", "(cap of"],
    ["Logement :", "Property:"],
    ["de travaux", "of works"],
    [" appliqué)", " applied)"],
    ["Tarif (€)", "Rate (€)"],
    ["Frais (€)", "Fee (€)"],
    ["Avoir sur", "Credit note on"],
    ["Visite du", "Visit of"],
    ["septembre", "September"],
    ["Acompte :", "Deposit:"],
    ["Créneau :", "Time slot:"],
    ["logements", "properties"],
    ["Maison ·", "House ·"],
    ["Studio ·", "Studio ·"],
    ["novembre", "November"],
    ["décembre", "December"],
    ["logement", "property"],
    [" ou plus", " or more"],
    ["Jusqu’à", "Up to"],
    ["janvier", "January"],
    ["février", "February"],
    ["juillet", "July"],
    ["octobre", "October"],
    ["Total :", "Total:"],
    ["pièces", "rooms"],
    ["de TVA", "VAT"],
    ["Date :", "Date:"],
    ["/mois", "/month"],
    ["avril", "April"],
    ["dont", "incl."],
    ["mars", "March"],
    ["juin", "June"],
    ["août", "August"],
    ["ch.", "bed."],
    ["TVA", "VAT"],
    ["mai", "May"],
    ["N°", "No."],
  ],
  es: [
    [
      "visites régulières incluses par mois et par logement dans l’abonnement",
      "visitas regulares incluidas al mes y por vivienda en el plan",
    ],
    [
      "Mata Living ne facture que sa prestation de coordination.",
      "Mata Living solo factura su prestación de coordinación.",
    ],
    [
      "incluses par mois et par logement dans l’abonnement",
      "incluidas al mes y por vivienda en el plan",
    ],
    ["Mata Living n’assure pas la gestion locative", "Mata Living no gestiona el alquiler"],
    ["Présence lors d’interventions techniques", "Presencia durante intervenciones técnicas"],
    ["Coordination de prestations extérieures", "Coordinación de servicios externos"],
    ["sont facturés directement au client par", "se facturan directamente al cliente por"],
    ["Réception de livraisons/prestataires", "Recepción de entregas y proveedores"],
    ["visite(s) régulière(s)/mois/logement", "visita(s) regular(es)/mes/vivienda"],
    ["Optimisation d’une annonce existante", "Optimización de un anuncio existente"],
    ["Création et optimisation d’annonce", "Creación y optimización del anuncio"],
    ["Suivi des travaux et anomalies", "Seguimiento de obras y anomalías"],
    ["Vérification de l’état général", "Verificación del estado general"],
    ["Proposition d’annonce locative", "Propuesta de anuncio de alquiler"],
    ["Rapport de visite avec photos", "Informe de visita con fotos"],
    ["Aération et entretien courant", "Ventilación y mantenimiento corriente"],
    ["Visite régulière du logement", "Visita regular de la vivienda"],
    ["Brouillon d’annonce locative", "Borrador de anuncio de alquiler"],
    ["Zones & frais de déplacement", "Zonas y gastos de desplazamiento"],
    ["Les travaux, d’un montant de", "Las obras, por un importe de"],
    ["Shooting photo professionnel", "Sesión de fotos profesional"],
    ["Préparation avant arrivée", "Preparación antes de la llegada"],
    ["Gestion et suivi des clés", "Gestión y seguimiento de llaves"],
    ["Contrôle des équipements", "Control de los equipos"],
    ["Ménage et remise en état", "Limpieza y puesta a punto"],
    ["Coordination de travaux", "Coordinación de obras"],
    ["Coordination et suivi :", "Coordinación y seguimiento:"],
    ["Annonce prête à publier", "Anuncio listo para publicar"],
    ["Tout marquer comme lu", "Marcar todo como leído"],
    ["Conseils tarifaires", "Asesoramiento sobre precios"],
    ["% des loyers perçus", "% de los alquileres cobrados"],
    ["visites régulières", "visitas regulares"],
    ["Valable jusqu’au :", "Válido hasta:"],
    ["Petite maintenance", "Pequeño mantenimiento"],
    ["Facture d’origine", "Factura original"],
    ["Gestion du linge", "Gestión de la ropa de casa"],
    ["Prix/mois (€)", "Precio/mes (€)"],
    ["Appartement ·", "Apartamento ·"],
    ["par logement", "por vivienda"],
    ["logement(s)", "vivienda(s)"],
    ["Déconnexion", "Cerrar sesión"],
    ["(minimum de", "(mínimo de"],
    ["(plafond de", "(tope de"],
    ["Logement :", "Vivienda:"],
    ["de travaux", "de obras"],
    [" appliqué)", " aplicado)"],
    ["Tarif (€)", "Tarifa (€)"],
    ["Frais (€)", "Gasto (€)"],
    ["Avoir sur", "Abono sobre"],
    ["Visite du", "Visita del"],
    ["septembre", "septiembre"],
    ["Acompte :", "Anticipo:"],
    ["Créneau :", "Franja:"],
    ["logements", "viviendas"],
    ["Maison ·", "Casa ·"],
    ["Studio ·", "Estudio ·"],
    ["novembre", "noviembre"],
    ["décembre", "diciembre"],
    ["logement", "vivienda"],
    [" ou plus", " o más"],
    ["Jusqu’à", "Hasta"],
    ["janvier", "enero"],
    ["février", "febrero"],
    ["juillet", "julio"],
    ["octobre", "octubre"],
    ["Total :", "Total:"],
    ["pièces", "habitaciones"],
    ["de TVA", "de IVA"],
    ["Date :", "Fecha:"],
    ["/mois", "/mes"],
    ["avril", "abril"],
    ["dont", "incluye"],
    ["mars", "marzo"],
    ["juin", "junio"],
    ["août", "agosto"],
    ["ch.", "dorm."],
    ["TVA", "IVA"],
    ["mai", "mayo"],
    ["N°", "N.º"],
  ],
};
const langSel = () =>
  `<select class="lsel" onchange="A.lang(this.value)" aria-label="Langue / Language / Idioma">${LANGS.map(([c, l]) => `<option value="${c}"${S.lang == c ? " selected" : ""}>${l}</option>`).join("")}</select>`;
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
let TRPR = {};
function trpRe(l) {
  if (TRPR[l]) return TRPR[l];
  TRPR[l] = TRP[l].map(([k, v]) => {
    let w = /[\p{L}\p{N}]/u;
    return [
      new RegExp(
        (w.test(k[0]) ? "(^|[^\\p{L}\\p{N}])" : "()") +
          escRe(k) +
          (w.test(k[k.length - 1]) ? "(?![\\p{L}\\p{N}])" : ""),
        "gu",
      ),
      "$1" + v.replace(/\$/g, "$$$$"),
    ];
  });
  return TRPR[l];
}
function trOne(s, l) {
  let d = TRX[l];
  if (d[s] !== undefined) return d[s];
  let o = s,
    hit = 0;
  for (let [re, v] of trpRe(l)) {
    let n = o.replace(re, v);
    if (n !== o) {
      o = n;
      hit = 1;
    }
  }
  return hit ? o : null;
}
function i18n(root) {
  let l = S.lang || "fr";
  document.documentElement.lang = l;
  if (l == "fr" || !TRX[l]) return;
  let r = root || document.body,
    w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT),
    ns = [],
    n;
  while ((n = w.nextNode())) {
    let p = n.parentNode;
    if (!p || p.nodeName == "SCRIPT" || p.nodeName == "STYLE" || p.nodeName == "TEXTAREA") continue;
    ns.push(n);
  }
  ns.forEach((x) => {
    let p = x.parentNode;
    if (p && p.closest && p.closest("[data-nt]")) return;
    let t = x.textContent,
      s = t.trim();
    if (!s) return;
    let o = trOne(s, l);
    if (o != null && o != s) x.textContent = t.replace(s, o);
  });
  if (r.querySelectorAll)
    r.querySelectorAll("[placeholder],[title],[aria-label]").forEach((e) => {
      ["placeholder", "title", "aria-label"].forEach((a) => {
        let v = e.getAttribute(a);
        if (!v || !v.trim()) return;
        let o = trOne(v.trim(), l);
        if (o != null) e.setAttribute(a, o);
      });
    });
}

// =============================================================================
// MENTION SUR LES TEXTES LÉGAUX (publiés en français)
// =============================================================================
const LEGAL_NOTE = {
  en: "These legal documents are published in French, the language of the contract. Ask us for a translation if you need one.",
  es: "Estos textos legales se publican en francés, el idioma del contrato. Pídanos una traducción si la necesita.",
};
/* Les prestations regroupees en familles pour la page publique.
   La liste detaillee reste intacte pour les demandes et les devis :
   seul l'affichage public change. Une prestation ajoutee plus tard et
   absente des familles se range automatiquement dans « Sur mesure ». */

// =============================================================================
// FAMILLES DE PRESTATIONS (cartes « Nos prestations » de la page publique)
// Pour chaque famille : identifiant (lié à la photo assets/photo-<identifiant>.jpg),
// titre, phrase de présentation, puis la liste des prestations qu'elle regroupe.
// =============================================================================
const FAM = [
  [
    "veiller",
    "Veiller sur le logement",
    "Des passages réguliers, un œil sur tout ce qui peut se dégrader en votre absence, et un rapport photo après chaque passage.",
    [
      "Visite régulière du logement",
      "Visite spontanée du logement",
      "Vérification de l’état général",
      "Contrôle des équipements",
      "Aération et entretien courant",
      "Rapport de visite avec photos",
    ],
  ],
  [
    "entretenir",
    "Entretenir et préparer",
    "Un logement propre, entretenu et prêt à vivre à chacune de vos arrivées.",
    [
      "Ménage et remise en état",
      "Préparation avant arrivée",
      "Gestion du linge",
      "Petite maintenance",
    ],
  ],
  [
    "recevoir",
    "Recevoir et coordonner",
    "Nous ouvrons la porte à votre place et suivons les intervenants jusqu’au bout.",
    [
      "Gestion et suivi des clés",
      "Réception de livraisons/prestataires",
      "Présence lors d’interventions techniques",
      "Coordination de prestations extérieures",
      "Suivi des travaux et anomalies",
    ],
  ],
  [
    "valoriser",
    "Valoriser votre bien",
    "Nous préparons tout — photos, texte, prix conseillé — et nous vous le remettons en brouillon. Vous publiez vous-même votre annonce, et vous restez maître de votre bien.",
    [
      "Shooting photo professionnel",
      "Annonce prête à publier",
      "Optimisation d’une annonce existante",
      "Conseils tarifaires",
    ],
  ],
];
function famCards() {
  let used = new Set(),
    out = FAM.map(([ph, t, d, names]) => {
      let items = names.filter((n) => svcPub().some((s) => s.name == n));
      items.forEach((n) => used.add(n));
      return items.length ? [ph, t, d, items] : null;
    }).filter(Boolean);
  let reste = svcPub().filter((s) => !used.has(s.name)).map((s) => s.name);
  if (reste.length)
    out.push(["", "Sur mesure", "Une demande qui ne rentre dans aucune case ? Parlons-en.", reste]);
  return out
    .map(
      ([ph, t, d, items]) =>
        `<div class="card fam">${ph ? `<div class="ph" style="background-image:url(assets/photo-${ph}.jpg)"></div>` : ""}<div class="bd"><h3>${E(t)}</h3><p>${E(d)}</p><p class="fam-l">${items.map(E).join(" · ")}</p></div></div>`,
    )
    .join("");
}

// =============================================================================
// CALCULS : TVA, frais de coordination, montants des devis et factures
// =============================================================================
const VAT = () => D.vat || { on: false, rate: 20, inc: false };
const COO = () => D.coord || { rate: 15, min: 25, cap: 400 };
const cooFee = (w, r, mn, cap) => {
  let f = Math.max(Math.round((+w || 0) * (+r || 0)) / 100, +mn || 0);
  return +cap > 0 ? Math.min(f, +cap) : f;
};
const ttcOf = (x) => Math.round((+x.amt || 0) * (1 + (+x.vat || 0) / 100) * 100) / 100;
const tvaOf = (x) => Math.round((ttcOf(x) - (+x.amt || 0)) * 100) / 100;
const paidOf = (x) =>
  SBM
    ? (D.payments || []).filter((p) => p.inv == x.id).reduce((a, p) => a + p.amt, 0)
    : x.st == "Payée"
      ? x.amt
      : 0;
// Part d'une facture qui n'a pas encore fait l'objet d'un avoir (TTC).
const avoirMax = (v) =>
  Math.round(
    (ttcOf(v) -
      D.inv
        .filter((x) => x.kind == "avoir" && x.parent == v.id)
        .reduce((a, x) => a + ttcOf(x), 0)) *
      100,
  ) / 100;
// Statut d'une facture selon le total encaissé.
const invStatus = (v, sum) =>
  sum >= ttcOf(v) - 0.005
    ? "payee"
    : +v.dep > 0 && sum < +v.dep - 0.005
      ? "acompte_a_regler"
      : "a_regler";
const lineRow = (l) =>
  `<div class="lr" style="display:grid;grid-template-columns:1fr 60px 82px 34px;gap:6px;margin:6px 0;align-items:center"><input name="d" placeholder="Désignation" value="${E(l.d)}"><input name="q" type="number" min="0" step="0.01" value="${l.q}" placeholder="Qté"><input name="p" type="number" min="0" step="0.01" value="${l.p}" placeholder="Prix €"><button type="button" class="btn s r" onclick="this.parentNode.remove();A.tot()">✕</button></div>`;
const isReg = (b) => /^visite r[ée]guli/i.test(G("svc", b.svc).name || "");
const vUse = (h) => {
  let pl = G("plans", S.me.role == "owner" ? S.me.plan : G("users", h.owner).plan);
  if (!(+pl.visits > 0)) return null;
  let m = new Date().toISOString().slice(0, 7);
  return {
    u: D.bk.filter((b) => b.home == h.id && b.st != 5 && String(b.date).startsWith(m) && isReg(b))
      .length,
    n: pl.visits,
  };
};
const cmb = (k, id) =>
  `<button class="btn s l" onclick="A.cm('${k}','${id}')">Demander une modification</button>`;
const TL = (k, id) =>
  k == "home"
    ? G("homes", id).name
    : k == "booking"
      ? (G("svc", G("bk", id).svc).name || "Intervention") + " du " + G("bk", id).date
      : k == "quote"
        ? G("quotes", id).label
        : G("inv", id).label;
const pb = (k, id) =>
  `<button class="btn s l" onclick="A.vw('${k}','${id}')">Détail</button> <button class="btn s l" onclick="A.pdf('${k}','${id}')">PDF</button> `;

// =============================================================================
// TEXTES LÉGAUX PAR DÉFAUT (mentions légales, CGV, confidentialité)
// Modifiables aussi depuis l'espace administrateur → « Textes légaux ».
// =============================================================================
const LG = {
  mentions: {
    t: "Mentions légales",
    d: `Éditeur du site
Mata Living, nom commercial de [prénom et nom], entrepreneur individuel (EI)
Adresse professionnelle : [adresse complète]
SIRET : [à compléter dès réception du numéro d’immatriculation]
[Registre d’immatriculation et numéro, le cas échéant]
TVA non applicable, art. 293 B du CGI
Téléphone : [numéro] — Email : contact@mataliving.fr
Directrice de la publication : [prénom et nom]

Hébergement
Le site est hébergé par GitHub, Inc. (service GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis — github.com
Les données sont hébergées par Supabase, région Europe (Irlande) — supabase.com

Propriété intellectuelle
L’ensemble des contenus de ce site (textes, images, identité visuelle, structure) est la propriété de [DÉNOMINATION SOCIALE], sauf mention contraire. Toute reproduction ou représentation, totale ou partielle, sans autorisation écrite préalable est interdite.

Signaler un contenu
Pour toute question ou réclamation concernant ce site : contact@mataliving.fr`,
  },
  cgv: {
    t: "Conditions générales",
    d: `1. Objet
Les présentes conditions régissent les prestations de suivi et d’entretien de résidences secondaires fournies par [prénom et nom], entrepreneur individuel (« Mata Living »), à ses clients propriétaires.
Elles s’adressent exclusivement aux propriétaires de résidences secondaires qui ne sont pas mises en location, même de courte durée.

2. Prestations
Mata Living réalise des visites, vérifications, entretiens courants, gestion de clés, réceptions de prestataires, rapports de visite et prestations connexes, selon la formule souscrite et les demandes validées.
Mata Living n’assure aucune gestion locative au titre des présentes : ni annonces, ni réservations, ni accueil de locataires, ni encaissement de loyers.
Le client déclare que les logements inscrits ne sont pas loués. S’il décide d’en mettre un en location, il en informe Mata Living au préalable ; l’abonnement ne couvre plus ce logement à compter de sa mise en location.

3. Compte client
L’accès à l’espace client est soumis à la validation préalable de la demande par Mata Living. Les identifiants sont personnels et confidentiels ; le client est responsable de leur conservation.

4. Abonnements
L’abonnement est un prix mensuel fixe, indépendant de tout revenu tiré du logement. Aucune commission sur loyers n’est perçue.
Chaque formule donne droit à un nombre défini de logements et, selon la formule, à des visites régulières incluses par mois et par logement : [4] pour les formules Essentiel, Confort et Prestige, aucune pour la formule Ponctuelle. Les visites non utilisées ne sont pas reportées. L’abonnement est [mensuel, sans engagement / … ] et résiliable [préavis à préciser].

5. Commandes et devis
Toute prestation hors forfait fait l’objet d’un devis valable 30 jours. L’acceptation du devis par le client vaut commande et entraîne l’émission d’une facture d’acompte de 30 %.

6. Prix et paiement
Les prix sont indiqués en euros. TVA non applicable, art. 293 B du CGI. Des frais de déplacement peuvent s’appliquer selon la zone d’intervention. Le solde est exigible [à préciser : à réception de facture, sous 30 jours…].
Tout retard de paiement entraîne des pénalités au taux de [taux] et une indemnité forfaitaire de recouvrement de 40 € (art. L441-10 du Code de commerce).

7. Annulation et report
Le client peut annuler une intervention sans frais jusqu’à [délai] avant le créneau prévu. Au-delà, [conditions à préciser].

8. Droit de rétractation
Conformément aux articles L221-18 et suivants du Code de la consommation, le client consommateur dispose de 14 jours pour se rétracter d’un contrat conclu à distance. Si l’exécution commence avant la fin de ce délai à sa demande expresse, il reste redevable des prestations déjà réalisées.

9. Responsabilité
Mata Living est tenue d’une obligation de moyens. Sa responsabilité ne saurait être engagée en cas de dommage résultant d’un défaut d’information du client, d’un vice préexistant du bien ou d’un cas de force majeure. Assurance responsabilité civile professionnelle : [assureur et numéro de contrat].

10. Réclamation et médiation
Toute réclamation doit être adressée à contact@mataliving.fr. À défaut de solution amiable, le client consommateur peut saisir gratuitement le médiateur de la consommation : [nom et coordonnées du médiateur].

11. Droit applicable
Les présentes conditions sont soumises au droit français.`,
  },
  privacy: {
    t: "Politique de confidentialité",
    d: `Responsable du traitement
[DÉNOMINATION SOCIALE], [adresse] — contact@mataliving.fr

Données collectées
• Demande de compte : nom, prénom, email, téléphone, formule souhaitée.
• Compte : nom, prénom, email, téléphone, identifiant, formule souscrite.
• Logements : adresse, caractéristiques, consignes d’accès, codes, contacts d’urgence, photographies.
• Interventions : dates, prestations, rapports, photographies avant/après, remises et retours de clés.
• Facturation : devis, factures, paiements.
• Contact : les informations transmises via le formulaire de contact.
Nous ne collectons aucune donnée sensible (santé, opinions, etc.) et aucune donnée bancaire n’est saisie sur le site.

Données concernant d’autres personnes (locataires, voyageurs, proches)
Pour assurer nos prestations, nous pouvons traiter quelques informations sur des personnes autres que nos clients : le contact d’urgence indiqué par le client, le nom de la personne à qui des clés sont remises ou qui les restitue (par exemple un locataire ou un voyageur), et, de façon accidentelle, des personnes ou objets personnels visibles sur une photographie d’intervention.
Ces informations sont limitées au strict nécessaire, ne servent qu’à l’exécution de la prestation et ne sont jamais utilisées à d’autres fins. Pour ces données, Mata Living agit pour le compte du client propriétaire, qui reste responsable de l’information de ses locataires et voyageurs. Nos intervenants évitent de photographier les occupants et leurs effets personnels.
Mata Living ne gère pas les réservations locatives : nous ne recevons ni les pièces d’identité, ni les coordonnées de paiement des voyageurs. Merci de ne pas en inscrire dans les consignes ou les notes.

Finalités et bases légales
• Étude des demandes de compte (mesures précontractuelles) et exécution du contrat : gestion du compte, des logements, des interventions et de la facturation.
• Obligation légale : conservation des documents comptables.
• Intérêt légitime : sécurité du service et réponse aux demandes de contact.
Aucune décision automatisée n’est prise à votre égard, et vos données ne sont pas utilisées à des fins de prospection commerciale par des tiers.

Destinataires
Les données ne sont ni vendues ni cédées. Elles sont accessibles uniquement à Mata Living et, pour chaque intervention, à l’intervenant qui en a besoin. Elles sont traitées par nos sous-traitants techniques :
• Supabase (base de données, fichiers et connexion), hébergement en Union européenne (Irlande) ;
• GitHub (hébergement des pages du site, sans accès à vos données de compte) ;
• Resend (envoi des emails : codes d’accès, rappels)[ ; Twilio (envoi des SMS)].
Certains de ces prestataires sont des sociétés américaines. Lorsque des données peuvent être transférées hors de l’Union européenne, ce transfert est encadré par le cadre de protection des données UE–États-Unis (Data Privacy Framework) ou par les clauses contractuelles types de la Commission européenne.

Durées de conservation
• Demandes de compte refusées : 6 mois après la réponse.
• Compte et logements : pendant la durée de la relation contractuelle. À la clôture du compte, les logements, photographies, consignes, codes d’accès et coordonnées sont supprimés.
• Remises et retours de clés, rapports d’intervention : pendant la durée du contrat, puis supprimés avec le compte.
• Devis et factures : 10 ans, conformément aux obligations comptables (art. L123-22 du Code de commerce).
• Messages de contact : 3 ans à compter du dernier échange, si aucun contrat n’est conclu.

Sécurité
Les accès sont protégés par mot de passe personnel, et chaque client ne voit que ses propres données. Les échanges avec le site sont chiffrés (HTTPS). Les codes d’accès et consignes de vos logements ne sont visibles que de vous et de Mata Living. Les photographies sont stockées dans un espace privé, accessible uniquement au client concerné et à Mata Living.

Vos droits
Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité, ainsi que du droit de définir des directives sur le sort de vos données après votre décès. Vous pouvez exercer ces droits à contact@mataliving.fr, ou demander la suppression de votre compte directement depuis votre profil. Nous vous répondons dans un délai d’un mois.
Les locataires, voyageurs et autres personnes dont nous détenons des informations peuvent exercer les mêmes droits à la même adresse.
Vous pouvez introduire une réclamation auprès de la CNIL : www.cnil.fr

Cookies et stockage local
Ce site ne dépose aucun cookie publicitaire ni de mesure d’audience, et n’utilise aucun service de suivi (pas de Google Analytics, pas de pixel publicitaire). Les polices de caractères sont hébergées sur le site lui-même.
Il conserve uniquement, dans votre navigateur : un jeton de connexion, strictement nécessaire au fonctionnement de votre espace client ; la langue que vous avez choisie ; et, le temps de votre visite, un indicateur évitant de rejouer l’animation d’ouverture. Ces éléments sont strictement nécessaires ou demandés par vous : ils ne requièrent pas de consentement préalable, et c’est pourquoi aucun bandeau cookies ne s’affiche.

Mise à jour
Dernière mise à jour de cette politique : décembre 2026.`,
  },
};

// =============================================================================
// PAGES DES ESPACES CONNECTÉS (tableau de bord, logements, devis, etc.)
// =============================================================================
const V = {
  dash() {
    let b = myb(),
      r = S.me.role;
    return (
      H(r == "staff" ? "Mon planning" : "Tableau de bord") +
      `<div class="stats">${r == "admin" ? `<div class="pan stat"><b>${D.reqs.filter((x) => x.st == "En attente").length}</b><small>Demandes de compte</small></div><div class="pan stat"><b>${(D.chg || []).filter((x) => x.st == "En attente").length}</b><small>Demandes de modification</small></div><div class="pan stat"><b>${(D.delreq || []).filter((x) => x.st == "En attente").length}</b><small>Demandes de suppression</small></div><div class="pan stat"><b>${D.users.filter((u) => u.role == "owner").length}</b><small>Propriétaires</small></div>` : ""}<div class="pan stat"><b>${mine().length}</b><small>Logements</small></div>${
        r == "owner" && +G("plans", S.me.plan).visits > 0
          ? (() => {
              let t = mine().map(vUse),
                u = t.reduce((a, x) => a + x.u, 0),
                n = t.reduce((a, x) => a + x.n, 0);
              return `<div class="pan stat"><b>${u} / ${n}</b><small>Visites régulières incluses ce mois (${G("plans", S.me.plan).visits} par logement)</small></div>`;
            })()
          : ""
      }<div class="pan stat"><b>${b.filter((x) => x.st < 4).length}</b><small>Interventions à venir</small></div><div class="pan stat"><b>${b.filter((x) => x.st == 0).length}</b><small>À confirmer</small></div>${r != "staff" ? `<div class="pan stat"><b>${D.inv.filter((i) => r == "admin" || i.owner == S.me.id).filter((i) => !["Payée", "Annulée"].includes(i.st)).length}</b><small>Factures à régler</small></div>` : ""}</div><div class="pan"><h3>Prochaines interventions</h3>${tbl(["Date", "Logement", "Prestation", "Statut", ""], bkRows())}</div>`
    );
  },

  bks() {
    let L = myb(),
      M = S.cal || new Date().toISOString().slice(0, 7),
      ad = S.me.role == "admin";
    return (
      H(
        ad ? "Réservations & calendrier" : "Interventions & calendrier",
        `<button class="btn s ${S.view == "list" ? "" : "l"}" onclick="A.vmode('list')">Liste</button><button class="btn s ${S.view == "list" ? "l" : ""}" onclick="A.vmode('cal')">Calendrier</button>`,
      ) +
      (S.view == "list"
        ? `<div class="pan">${tbl(["Date", "Logement", "Prestation", "Statut", ""], bkRows())}</div>`
        : calHTML(M, L))
    );
  },
  rep() {
    let L = myb()
      .filter((b) => (b.report && b.report.trim()) || (b.photos || []).length)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
    return (
      H("Rapports de visite") +
      (L.length
        ? L.map(
            (b) =>
              `<div class="pan" style="margin-bottom:14px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${E(G("svc", b.svc).name)} — ${E(G("homes", b.home).name)}</h3><span class="smallmuted" style="font-size:12px;color:var(--mut)">${E(b.date)} à ${E(b.slot)} ${tag(ST[b.st])}</span></div><p style="white-space:pre-line">${E(b.report) || "<i>Pas de texte</i>"}</p><div class="ph">${(b.photos || []).map((ph) => `<img src="${E(ph.d)}" title="${E(ph.t)}">`).join("")}</div><div class="row" style="margin-top:8px"><button class="btn s l" onclick="A.go('bk','${b.id}')">Ouvrir l’intervention</button></div></div>`,
          ).join("")
        : '<div class="pan">Aucun rapport pour le moment.</div>')
    );
  },
  keys() {
    let ad = S.me.role == "admin",
      K = D.keyev || [];
    return (
      H(
        "Clés & accès",
        ad ? `<button class="btn" onclick="A.ke()">+ Enregistrer un mouvement</button>` : "",
      ) +
      `<div class="pan"><h3>Détenteur actuel</h3>${tbl(
        ["Logement", "Mode de remise", "Code", "Situation"],
        mine().map((h) => {
          let last = K.filter((k) => k.home == h.id)[0];
          return [
            E(h.name),
            E(h.keys),
            E(h.code),
            last
              ? last.dir == "remise"
                ? '<span class="tag w">Détenues par ' +
                  E(last.holder) +
                  " depuis le " +
                  last.date +
                  "</span>"
                : '<span class="tag ok">Restituées le ' + last.date + "</span>"
              : '<span class="tag">Aucun mouvement enregistré</span>',
          ];
        }),
      )}</div>
<br><div class="pan"><h3>Historique des remises et retours</h3>${tbl(
        ["Date", "Logement", "Mouvement", "Personne", "Note"],
        K.filter((k) => mine().some((h) => h.id == k.home)).map((k) => [
          k.date,
          E(G("homes", k.home).name),
          k.dir == "remise" ? "Remise" : "Retour",
          E(k.holder),
          E(k.note || ""),
        ]),
      )}</div>`
    );
  },
  bk() {
    let b = G("bk", S.sel),
      h = G("homes", b.home),
      r = S.me.role,
      z = G("zones", h.zone),
      stf = D.users.filter((u) => u.role == "staff");
    return (
      H("Intervention", `<button class="btn s l" onclick="A.go('bks')">← Retour</button>`) +
      `<div class="g2"><div class="pan"><h3>${E(G("svc", b.svc).name)}</h3><p>${E(b.date)} à ${E(b.slot)} ${tag(ST[b.st])}</p><p><b>${E(h.name)}</b><br>${E(h.address)}<br>Frais de déplacement : ${eur(z.fee)}</p>${r != "owner" ? `<p><b>Accès :</b> ${E(h.keys)} — code ${E(h.code)}<br><b>Consignes :</b> ${E(h.instr)} ${E(h.notes)}<br><b>Urgence :</b> ${E(h.emerg)}</p>` : ""}
${r == "admin" ? `<div class="row">${b.st == 0 ? `<button class="btn s" onclick="A.conf('${b.id}')">Valider la demande</button>` : ""}<select style="width:auto" onchange="A.asg('${b.id}',this.value)"><option value="">Attribuer…</option>${stf.map((s) => `<option value="${s.id}" ${s.id == b.staff ? "selected" : ""}>${E(s.name)}</option>`)}</select></div>` : ""}
${r == "admin" && b.st >= 1 && b.st < 4 ? `<button class="btn" onclick="A.next('${b.id}')">Passer à : ${ST[b.st + 1]}</button>` : ""}
${r == "owner" && b.st < 4 ? cmb("booking", b.id) : ""}${r == "admin" && b.st < 4 ? `<button class="btn s l" onclick="A.em('booking','${b.id}')">Modifier</button>` : ""}${r == "owner" && b.st < 2 ? `<button class="btn s r" onclick="A.del('${b.id}')">Annuler</button>` : ""}<p class="smallmuted" style="font-size:12px;color:var(--mut)">Rappels automatiques 48 h et 24 h avant (email/SMS à connecter).</p></div>
<div class="pan"><h3>Rapport & photos</h3><p>${E(b.report) || "<i>Pas encore de rapport.</i>"}</p><div class="ph">${b.photos.map((p) => `<img src="${E(p.d)}" title="${E(p.t)}">`).join("")}</div>${r == "admin" ? `<form onsubmit="A.rep(event,'${b.id}')"><label>Rapport</label><textarea name="report" rows="4">${E(b.report)}</textarea><label>Photos</label><select name="t"><option>Avant</option><option>Après</option></select><input type="file" accept="image/*" id="ph"><br><button class="btn s">Enregistrer</button></form><form onsubmit="A.iss(event,'${b.id}')"><label>Signaler un problème</label><input name="t" required placeholder="Ex : fuite sous l’évier"><br><button class="btn s r">Signaler</button></form>` : ""}</div></div>`
    );
  },
  homes() {
    if (S.wiz) return V.wiz();
    if (S.sel) return V.home();
    let ad = S.me.role == "admin",
      mine0 = () =>
        D.users
          .filter((u) => u.role == "owner")
          .map((u) => {
            let hs = D.homes.filter((h) => h.owner == u.id);
            return `<div class="pan" style="margin-bottom:14px"><h3>${E(u.name)} <span class="tag">${E(u.ident || u.email)}</span> <span class="tag">${hs.length} logement(s) · ${E(G("plans", u.plan).name || "sans formule")}</span></h3>${hs.length ? `<div class="cards">${hs.map((h) => HC(h, ad)).join("")}</div>` : '<p style="color:var(--mut)">Aucun logement</p>'}</div>`;
          })
          .join("") || '<div class="pan">Aucun client</div>';
    return (
      H(
        ad ? "Logements" : "Mes logements",
        ad ? "" : `<button class="btn" onclick="A.newHome()">+ Ajouter un logement</button>`,
      ) +
      `${
        ad
          ? mine0()
          : `<div class="cards">${mine()
              .map((h) => HC(h, ad))
              .join("")}</div>`
      }`
    );
  },
  home() {
    let h = G("homes", S.sel);
    if (!h || !h.id) return V.homes();
    return (
      H(
        h.name,
        `<button class="btn s l" onclick="A.go('homes')">← Retour</button>${S.me.role == "admin" ? `<button class="btn s" onclick="A.edit('${h.id}')">Modifier</button>` : cmb("home", h.id)}`,
      ) +
      `<div class="pan"><p>${E(h.address)}</p>${tbl(["Rubrique", "Détail"], [["Type", E(h.type + " · " + h.surface + " m² · " + h.rooms + " pièces · " + h.beds + " ch.")], ["Équipements", E(h.equip)], ["Clés", E(h.keys)], ["Code", E(h.code)], ["Consignes", E(h.instr + " " + h.notes)], ["Urgence", E(h.emerg)], ["Zone", E(G("zones", h.zone).name)], ...(vUse(h) ? [["Visites régulières incluses ce mois", vUse(h).u + " / " + vUse(h).n]] : [])])}<div class="ph">${(h.photos || []).map((p) => `<img src="${E(p)}">`).join("")}</div></div>`
    );
  },
  wiz() {
    if (!S.wiz) return V.homes();
    let w = S.wiz,
      T = ["Général", "Équipements", "Accès", "Instructions", "Urgence", "Photos"],
      s = S.step,
      F = [
        inp("name", "Nom du logement", w.name, "text", "required") +
          inp("address", "Adresse", w.address, "text", "required") +
          sel(
            "zone",
            "Zone d’intervention",
            D.zones.map((z) => [z.id, z.name]),
            w.zone,
          ) +
          sel(
            "type",
            "Type de bien",
            ["Appartement", "Maison", "Villa", "Studio", "Chalet"].map((x) => [x, x]),
            w.type,
          ) +
          inp("surface", "Superficie (m²)", w.surface, "number") +
          inp("rooms", "Pièces", w.rooms, "number") +
          inp("beds", "Chambres", w.beds, "number"),
        `<label>Caractéristiques & équipements</label><textarea name="equip" rows="6">${E(w.equip)}</textarea>`,
        sel(
          "keys",
          "Clés",
          [
            "Boîte à clés",
            "Double chez gardien",
            "Remise en main propre",
            "Mata Living détient les clés",
          ].map((x) => [x, x]),
          w.keys,
        ) + inp("code", "Code d’accès / alarme", w.code),
        `<label>Instructions particulières</label><textarea name="instr" rows="3">${E(w.instr)}</textarea><label>Notes</label><textarea name="notes" rows="3">${E(w.notes)}</textarea>`,
        inp("emerg", "Contact d’urgence (nom — téléphone)", w.emerg),
        `<label>Photos</label><input type="file" id="hp" accept="image/*" multiple><div class="ph">${(w.photos || []).map((p) => `<img src="${E(p)}">`).join("")}</div>`,
      ];
    return (
      H(w.id ? "Modifier le logement" : "Nouveau logement") +
      `<div class="steps">${T.map((t, i) => `<span class="${i == s ? "on" : ""}">${i + 1}. ${t}</span>`).join("")}</div><form class="pan" onsubmit="A.nxt(event,1)"><div class="fg">${F[s]}</div><br><div class="row">${s ? `<button type="button" class="btn l" onclick="A.nxt(null,-1)">← Précédent</button>` : `<button type="button" class="btn l" onclick="A.go('homes')">Annuler</button>`}<button class="btn">${s == 5 ? "Enregistrer le logement" : "Suivant →"}</button></div></form>`
    );
  },
  book() {
    let hs = mine(),
      pl = G("plans", S.me.plan);
    return (
      H("Demander une prestation") +
      (S.me.role == "owner" && +pl.visits > 0
        ? `<p style="color:var(--mut);font-size:13px;margin-top:-8px">Votre abonnement inclut ${pl.visits} visites régulières par mois et par logement.</p>`
        : "") +
      `<form class="pan" style="max-width:560px" onsubmit="A.book(event)">${sel(
        "home",
        "Logement",
        hs.map((h) => [h.id, h.name]),
      )}${sel(
        "svc",
        "Prestation",
        svcPub().map((s) => [s.id, s.name + " — " + eur(s.price)]),
      )}${inp("date", "Date", "", "date", "required min=" + new Date().toISOString().slice(0, 10))}${sel(
        "slot",
        "Créneau",
        SLOTS.map((x) => [x, x]),
      )}<label>Remarques</label><textarea name="notes"></textarea><br><button class="btn">Envoyer la demande</button><p style="font-size:12px;color:var(--mut)">Votre demande sera confirmée manuellement par Mata Living.</p></form>`
    );
  },
  docs() {
    let ad = S.me.role == "admin",
      q = D.quotes.filter((x) => ad || x.owner == S.me.id),
      i = D.inv.filter((x) => (ad || x.owner == S.me.id) && x.kind != "avoir"),
      av = D.inv.filter((x) => (ad || x.owner == S.me.id) && x.kind == "avoir");
    return (
      H(
        "Devis & factures",
        ad
          ? `<button class="btn" onclick="A.nq()">+ Nouveau devis</button><button class="btn l" onclick="A.ni()">+ Nouvelle facture</button>${LOCATION ? `<button class="btn l" onclick="A.com()">Facturer une commission</button>` : ""}<button class="btn l" onclick="A.coo()">Facturer une coordination</button>`
          : "",
      ) +
      `<div class="pan"><h3>Devis (valables 30 jours)</h3>${tbl(
        [
          ...(ad ? ["Client"] : []),
          "Objet",
          "Montant",
          "Émis le",
          "Valable jusqu’au",
          "Statut",
          "",
        ],
        q.map((x) => [
          ...(ad ? [E(who(x.owner))] : []),
          E(x.label),
          eur(ttcOf(x)) +
            (x.vat
              ? `<br><span class="smallmuted" style="font-size:11px;color:var(--mut)">dont ${eur(tvaOf(x))} de TVA</span>`
              : ""),
          x.date,
          new Date(+new Date(x.date) + 30 * 864e5).toISOString().slice(0, 10),
          tag(x.st),
          pb("quotes", x.id) +
            (!ad && ["En attente", "Accepté"].includes(x.st) ? cmb("quote", x.id) + " " : "") +
            (ad && ["En attente", "Accepté"].includes(x.st)
              ? `<button class="btn s r" onclick="A.cq('${x.id}')">Annuler</button> `
              : "") +
            (ad
              ? `<button class="btn s l" onclick="A.eq('${x.id}')">Modifier</button>`
              : x.st == "En attente"
                ? `<button class="btn s" onclick="A.qa('${x.id}',1)">Accepter</button> <button class="btn s r" onclick="A.qa('${x.id}',0)">Refuser</button>`
                : ""),
        ]),
      )}</div><br><div class="pan"><h3>Factures & paiements</h3>${tbl(
        [...(ad ? ["Client"] : []), "Objet", "Montant", "Acompte", "Encaissé", "Statut", ""],
        i.map((x) => [
          ...(ad ? [E(who(x.owner))] : []),
          E(x.label),
          eur(ttcOf(x)) +
            (x.vat
              ? `<br><span class="smallmuted" style="font-size:11px;color:var(--mut)">dont ${eur(tvaOf(x))} de TVA</span>`
              : ""),
          eur(x.dep),
          eur(paidOf(x)),
          tag(x.st),
          pb("inv", x.id) +
            (!ad && !["Payée", "Annulée"].includes(x.st) ? cmb("invoice", x.id) + " " : "") +
            (!["Payée", "Annulée"].includes(x.st)
              ? `<button class="btn s" onclick="A.pay('${x.id}')">${ad ? "Marquer payée" : "Payer"}</button> `
              : "") +
            (ad ? `<button class="btn s l" onclick="A.av('${x.id}')">Avoir</button>` : ""),
        ]),
      )}</div>
${
  av.length
    ? `<br><div class="pan"><h3>Avoirs</h3>${tbl(
        [...(ad ? ["Client"] : []), "Objet", "Montant", "Émis le", "Facture d’origine", ""],
        av.map((x) => [
          ...(ad ? [E(who(x.owner))] : []),
          E(x.label),
          "− " + eur(ttcOf(x)),
          x.date,
          E(G("inv", x.parent).label || "—"),
          pb("inv", x.id),
        ]),
      )}</div>`
    : ""
}${
        ad
          ? `<br><div class="pan"><h3>Paiements encaissés</h3>${tbl(
              ["Date", "Client", "Facture", "Montant", "Mode"],
              (D.payments || []).map((p) => {
                let v = G("inv", p.inv);
                return [p.date, E(who(v.owner)), E(v.label || ""), eur(p.amt), E(p.method || "")];
              }),
            )}</div>`
          : ""
      }`
    );
  },

  notif() {
    let L = myNotif(),
      nb = L.filter((n) => !n.read).length;
    return (
      H(
        "Notifications",
        nb
          ? `<button class="btn s l" onclick="A.nAll()">Tout marquer comme lu (${nb})</button>`
          : "",
      ) +
      `<div class="pan"><div class="tw"><table><tr><th>Date</th><th>Message</th><th></th></tr>${L.map((n) => `<tr class="${n.read ? "" : "unread"}"><td>${n.d}</td><td>${n.read ? "" : '<span class="dot"></span>'}${E(n.txt)}</td><td>${n.read ? "" : `<button class="btn s l" onclick="A.nRead('${n.id}')">Marquer lu</button>`}</td></tr>`).join("") || "<tr><td>Aucune notification</td></tr>"}</table></div></div>`
    );
  },
  prof() {
    let a = S.me.role == "admin";
    return (
      H(a ? "Paiements & intégrations" : "Profil") +
      `<form class="pan" style="max-width:520px" onsubmit="A.prof(event)">${inp("name", "Nom", S.me.name)}${inp("phone", "Téléphone", S.me.phone || "")}${inp("email", "Email", S.me.email, "email")}${inp("pw", "Mot de passe", S.me.pw, "password")}<br><button class="btn">Enregistrer</button></form>${
        a
          ? `<form class="pan" style="margin-top:14px;max-width:520px" onsubmit="A.vats(event)"><h3>TVA</h3><p style="font-size:13px;color:var(--mut)">Tant que vous êtes en franchise, laissez « non assujettie » : vos documents porteront la mention de l’article 293 B du CGI. Le taux est figé sur chaque devis et chaque facture au moment de son émission, donc rien ne change rétroactivement.</p>${sel(
              "on",
              "Régime",
              [
                ["false", "Non assujettie (franchise en base)"],
                ["true", "Assujettie à la TVA"],
              ],
              String(VAT().on),
            )}${inp("rate", "Taux (%)", VAT().rate, "number", "min=0 max=100 step=0.1")}${sel(
              "inc",
              "Les prix que je saisis sont…",
              [
                ["false", "hors taxes (HT)"],
                ["true", "toutes taxes comprises (TTC)"],
              ],
              String(VAT().inc),
            )}<br><button class="btn">Enregistrer</button></form>
<form class="pan" style="margin-top:14px;max-width:520px" onsubmit="A.coos2(event)"><h3>Coordination de travaux</h3><p style="font-size:13px;color:var(--mut)">Vos honoraires quand vous faites intervenir un prestataire extérieur. L’artisan facture directement le client : seuls vos honoraires entrent dans votre chiffre d’affaires. Le minimum évite qu’une petite intervention ne paie pas votre déplacement.</p>${inp("rate", "Taux sur le montant des travaux (%)", COO().rate, "number", "min=0 max=100 step=0.1")}${inp("min", "Honoraires minimum (€)", COO().min, "number", "min=0 step=0.01")}${inp("cap", "Honoraires plafond (€) — 0 pour aucun", COO().cap, "number", "min=0 step=0.01")}<br><button class="btn">Enregistrer</button></form>
<div class="pan" style="margin-top:14px;max-width:520px"><h3>Services externes</h3><p style="font-size:13px;margin:0">Envoi des emails : <b>Resend</b>, configuré côté serveur (clé et expéditeur dans Supabase → Edge Functions → Secrets). Paiement en ligne : <b>Stripe, non connecté</b>, les règlements se saisissent à la main. SMS : <b>Twilio, non connecté</b>, facultatif.</p></div>
<form class="pan" style="margin-top:14px;max-width:520px" onsubmit="A.co(event)"><h3>Mentions de l’entreprise (devis & factures PDF)</h3><label>Raison sociale, adresse, SIRET, TVA, IBAN…</label><textarea name="co" rows="5">${E(D.co)}</textarea><br><button class="btn">Enregistrer</button></form>`
          : ""
      }${
        S.me.role == "owner"
          ? (() => {
              let dr = (D.delreq || []).find((x) => x.owner == S.me.id && x.st == "En attente");
              return `<div class="pan" style="margin-top:14px;max-width:520px;border-color:#d9b9b0"><h3>Supprimer mon compte</h3>${dr ? `<p>Votre demande de suppression du ${dr.date} est en cours de traitement par Mata Living.</p>` : `<p style="font-size:13px;color:var(--mut)">Vous pouvez demander la suppression de votre compte et de vos données personnelles (logements, photos, contacts, accès). Les devis et factures sont conservés pendant la durée légale. Votre demande sera traitée par Mata Living.</p><form onsubmit="A.dr(event)"><label>Motif (facultatif)</label><textarea name="reason" rows="2"></textarea><br><button class="btn r">Demander la suppression de mon compte</button></form>`}</div>`;
            })()
          : ""
      }`
    );
  },
  reqs() {
    return (
      H("Demandes de compte") +
      `<div class="pan">${tbl(
        ["Date", "Nom", "Email / Tél.", "Abonnement demandé", "Statut", "Formule & action"],
        D.reqs.map((r) => [
          r.date,
          E(r.name),
          E(r.email) + "<br>" + E(r.phone || ""),
          E(G("plans", r.plan).name || "—"),
          tag(r.st),
          r.st == "En attente"
            ? `<div class="row"><select id="pl${r.id}" style="width:auto">${D.plans.map((p) => `<option value="${p.id}" ${p.id == r.plan ? "selected" : ""}>${p.name} (${p.max})</option>`)}</select><button class="btn s" onclick="A.rq('${r.id}',1)">Valider</button><button class="btn s r" onclick="A.rq('${r.id}',0)">Refuser</button></div>`
            : "",
        ]),
      )}</div>`
    );
  },
  ctc() {
    let L = (D.msgs || []).filter((m) => m.prof == S.me.id);
    return (
      H("Contacter Mata Living") +
      `<form class="pan" style="max-width:560px" onsubmit="A.ctcs(event)"><p style="margin:0 0 4px;font-size:13px;color:var(--mut)">Une question générale ? Écrivez-nous. Pour une demande portant sur un logement, une intervention ou un devis précis, utilisez plutôt le bouton « Demander une modification » sur l’élément concerné.</p>${inp("name", "Nom", S.me.name, "text", "required")}${inp("email", "Email de réponse", S.me.email || "", "email", "required")}${inp("phone", "Téléphone (facultatif)", S.me.phone || "", "tel")}<label>Votre message</label><textarea name="body" rows="5" required minlength="5"></textarea><br><button class="btn">Envoyer</button></form>
${
  L.length
    ? `<br><div class="pan"><h3>Mes messages envoyés</h3>${tbl(
        ["Date", "Message", "Statut"],
        L.map((m) => [
          m.date,
          `<div style="white-space:pre-line;max-width:460px">${E(m.body)}</div>`,
          m.handled ? tag("Traité") : tag("En attente"),
        ]),
      )}</div>`
    : ""
}`
    );
  },
  msg() {
    let L = D.msgs || [];
    return (
      H("Messages reçus") +
      `<div class="pan">${tbl(
        ["Date", "Nom", "Coordonnées", "Message", "", ""],
        L.map((m) => [
          m.date,
          E(m.name) +
            (m.prof
              ? '<br><span class="tag">client ' + E(G("users", m.prof).ident || "") + "</span>"
              : ""),
          E(m.email) + (m.phone ? "<br>" + E(m.phone) : ""),
          `<div style="white-space:pre-line;max-width:420px">${E(m.body)}</div>`,
          m.handled ? tag("Traité") : tag("Nouveau"),
          `<div class="row"><a class="btn s g" style="text-decoration:none" href="mailto:${E(m.email)}?subject=${encodeURIComponent("Votre message — Mata Living")}">Répondre</a>${m.handled ? "" : `<button class="btn s l" onclick="A.mh('${m.id}')">Marquer traité</button>`}</div>`,
        ]),
      )}</div>`
    );
  },
  legal() {
    return (
      H("Textes légaux") +
      `<div class="pan" style="margin-bottom:14px;border-color:var(--go)"><p style="margin:0;font-size:13px">Ces textes sont des <b>modèles</b> rédigés avec des mentions entre crochets à compléter. Faites-les relire par un professionnel du droit avant d’ouvrir le site à de vrais clients. Ils s’affichent en bas de la page publique.</p></div>${["mentions", "cgv", "privacy"].map((k) => `<form class="pan" style="margin-bottom:14px" onsubmit="A.lsv(event,'${k}')"><h3>${E(LG[k].t)}</h3><textarea name="v" rows="12">${E((D.legal && D.legal[k]) || LG[k].d)}</textarea><div class="row" style="margin-top:10px"><button class="btn">Enregistrer</button><button type="button" class="btn s l" onclick="A.lg('${k}')">Aperçu public</button></div></form>`).join("")}`
    );
  },
  del_() {
    let L = D.delreq || [],
      att = L.filter((x) => x.st == "En attente");
    return (
      H("Demandes de suppression de compte") +
      `<div class="pan" style="margin-bottom:14px;border-color:var(--go)"><p style="margin:0;font-size:13px">Supprimer un compte efface définitivement les <b>logements, photos, consignes, codes d’accès, email et téléphone</b> du client, et bloque sa connexion. Ses <b>devis et factures sont conservés</b> (obligation légale), avec son nom. Cette action est irréversible.</p></div><div class="pan">${tbl(
        ["Date", "Client", "Logements", "Motif", "Statut", ""],
        L.map((r) => [
          r.date,
          E(who(r.owner)),
          D.homes.filter((h) => h.owner == r.owner).length,
          E(r.reason || "—"),
          tag(r.st),
          r.st == "En attente"
            ? `<div class="row"><button class="btn s r" onclick="A.dd('${r.id}')">Supprimer le compte</button><button class="btn s l" onclick="A.dn('${r.id}')">Refuser</button></div>`
            : "",
        ]),
      )}</div>${att.length ? "" : '<p style="color:var(--mut);font-size:13px">Aucune demande en attente. Un client fait sa demande depuis son profil.</p>'}`
    );
  },
  chg() {
    let ad = S.me.role == "admin",
      KL = { home: "Logement", booking: "Intervention", quote: "Devis", invoice: "Facture" },
      L = ad ? D.chg : D.chg.filter((x) => x.owner == S.me.id);
    return (
      H(ad ? "Demandes de modification" : "Mes demandes de modification") +
      `<div class="pan">${tbl(
        ad
          ? ["Date", "Client", "Élément", "Demande", "Statut", ""]
          : ["Date", "Élément", "Demande", "Statut", "Réponse"],
        L.map((x) =>
          ad
            ? [
                x.date,
                E(who(x.owner)),
                KL[x.kind] + " · " + E(x.tl || ""),
                E(x.msg),
                tag(x.st),
                `<div class="row"><button class="btn s l" onclick="A.co2('${x.id}')">Ouvrir</button>${x.st == "En attente" ? `<button class="btn s" onclick="A.cr('${x.id}',1)">Traitée</button><button class="btn s r" onclick="A.cr('${x.id}',0)">Refuser</button>` : ""}</div>`,
              ]
            : [x.date, KL[x.kind] + " · " + E(x.tl || ""), E(x.msg), tag(x.st), E(x.reply || "")],
        ),
      )}</div>`
    );
  },
  users() {
    return (
      H("Propriétaires") +
      `<div class="pan">${tbl(
        ["Nom", "Identifiant", "Email", "Formule", "Logements", "Accès"],
        D.users
          .filter((u) => u.role == "owner")
          .map((u) => [
            E(u.name),
            E(u.ident || "—"),
            E(u.email),
            `<select onchange="A.plan('${u.id}',this.value)">${D.plans.map((p) => `<option value="${p.id}" ${p.id == u.plan ? "selected" : ""}>${p.name} (${p.max})</option>`)}</select>`,
            D.homes.filter((h) => h.owner == u.id).length,
            `<button class="btn s l" onclick="A.nc('${u.id}')">Nouveau code</button> <button class="btn s l" onclick="A.em('owner','${u.id}')">Modifier</button>`,
          ]),
      )}</div>`
    );
  },
  svc() {
    let off = D.svcOff || [];
    return (
      H(
        "Prestations & tarifs",
        `<button class="btn" onclick="A.add('svc',{name:'Nouvelle prestation',price:0})">+ Ajouter</button>`,
      ) +
      `<div class="pan">${tbl(
        ["Prestation", "Tarif (€)", ""],
        D.svc.map((s) => [
          `<input value="${E(s.name)}" onchange="A.set('svc','${s.id}','name',this.value)">`,
          `<input type="number" style="width:90px" value="${s.price}" onchange="A.set('svc','${s.id}','price',+this.value)">`,
          `<button class="btn s r" onclick="A.svcOff('${s.id}')">Retirer</button>`,
        ]),
      )}
<p style="font-size:12px;color:var(--mut);margin:12px 0 0">Retirer une prestation la masque partout : page publique, formulaire de demande et devis. Les interventions passées qui l’utilisaient restent intactes.</p></div>
${
  off.length
    ? `<br><div class="pan"><h3>Prestations retirées (${off.length})</h3>${tbl(
        ["Prestation", "Tarif (€)", ""],
        off.map((s) => [
          E(s.name),
          eur(s.price),
          `<button class="btn s l" onclick="A.svcOn('${s.id}')">Rétablir</button>`,
        ]),
      )}</div>`
    : ""
}`
    );
  },
  zones() {
    return (
      H(
        "Zones & frais de déplacement",
        `<button class="btn" onclick="A.add('zones',{name:'Nouvelle zone',fee:0})">+ Ajouter</button>`,
      ) +
      `<div class="pan">${tbl(
        ["Zone", "Frais (€)"],
        D.zones.map((s) => [
          `<input value="${E(s.name)}" onchange="A.set('zones','${s.id}','name',this.value)">`,
          `<input type="number" style="width:90px" value="${s.fee}" onchange="A.set('zones','${s.id}','fee',+this.value)">`,
        ]),
      )}</div>`
    );
  },
  plans() {
    return (
      H(
        "Abonnements",
        `<button class="btn" onclick="A.add('plans',{name:'Nouvelle formule',max:1,price:0,visits:1,com:0})">+ Ajouter</button>`,
      ) +
      `<div class="pan">${tbl(
        [
          "Formule",
          "Limite logements",
          "Prix/mois (€)",
          "Visites régulières incluses / mois / logement",
          ...(LOCATION ? ["Commission sur loyers (%)"] : []),
        ],
        D.plans.map((s) => [
          `<input value="${E(s.name)}" onchange="A.set('plans','${s.id}','name',this.value)">`,
          `<input type="number" style="width:90px" value="${s.max}" onchange="A.set('plans','${s.id}','max',+this.value)">`,
          `<input type="number" style="width:90px" value="${s.price}" onchange="A.set('plans','${s.id}','price',+this.value)">`,
          `<input type="number" min="0" style="width:90px" value="${s.visits ?? 1}" onchange="A.set('plans','${s.id}','visits',+this.value)">`,
          ...(LOCATION
            ? [
                `<input type="number" min="0" max="100" step="0.01" style="width:90px" value="${+s.com || 0}" onchange="A.set('plans','${s.id}','com',+this.value)">`,
              ]
            : []),
        ]),
      )}</div>${LOCATION ? `<p style="font-size:13px;color:var(--mut);max-width:620px">La commission s’ajoute à l’abonnement. Elle se facture depuis « Devis & factures », bouton « Facturer une commission » : vous saisissez les loyers que le client vous déclare pour le mois, et la facture est créée. Mettez 0 pour ne pas en afficher sur le site.</p>` : ""}`
    );
  },
  staff() {
    return (
      H(
        "Collaborateurs & prestataires (annuaire, sans accès au site)",
        `<button class="btn" onclick="A.ns()">+ Ajouter</button>`,
      ) +
      `<div class="pan">${tbl(
        ["Nom", "Email", "Zone", ""],
        D.users
          .filter((u) => u.role == "staff")
          .map((u) => [
            E(u.name),
            E(u.email),
            E(G("zones", u.zone).name),
            `<button class="btn s l" onclick="A.em('collab','${u.id}')">Modifier</button>`,
          ]),
      )}</div><br><div class="pan"><h3>Problèmes signalés</h3>${tbl(
        ["Date", "Intervention", "Problème"],
        D.issues.map((i) => [i.d, i.b, E(i.t)]),
      )}</div>`
    );
  },
};
Object.assign(A, {
  conf(id) {
    if (SBM) return A.sbs(id, 1);
    let b = G("bk", id);
    b.st = 1;
    notify(G("homes", b.home).owner, "Votre intervention du " + b.date + " est confirmée.");
    save();
    toast("Demande validée");
    render();
  },
  asg(id, s) {
    if (SBM)
      return api("/rest/v1/bookings?id=eq." + id, {
        m: "PATCH",
        b: { collaborator_id: s || null },
      }).then((r) => toast(r.ok ? "Attribution enregistrée" : "Erreur " + r.s));
    G("bk", id).staff = s;
    if (s) notify(s, "Nouvelle mission attribuée.");
    save();
  },
  next(id) {
    if (SBM) return A.sbs(id, G("bk", id).st + 1);
    let b = G("bk", id);
    b.st++;
    notify(G("homes", b.home).owner, "Statut : " + ST[b.st]);
    save();
    render();
  },
  del(id) {
    if (SBM) return A.sbs(id, 5, 1);
    D.bk = D.bk.filter((b) => b.id != id);
    save();
    A.go("bks");
  },
  async rep(e, id) {
    if (SBM) return A.sbrp(e, id);
    let f = fd(e),
      b = G("bk", id);
    b.report = f.report;
    let x = $("#ph").files[0];
    if (x) b.photos.push({ t: f.t, d: await rd(x) });
    notify(G("homes", b.home).owner, "Rapport disponible pour votre intervention.");
    save();
    toast("Rapport enregistré");
    render();
  },
  iss(e, id) {
    if (SBM) return A.sbi(e, id);
    let f = fd(e);
    D.issues.unshift({ b: id, t: f.t, d: new Date().toISOString().slice(0, 10) });
    notify("admin", "Problème signalé : " + f.t);
    save();
    e.target.reset();
    toast("Problème signalé");
  },
  newHome() {
    let u = S.me,
      p = G("plans", u.plan);
    if (mine().length >= p.max)
      return toast("Limite de " + p.max + " logement(s) atteinte (formule " + p.name + ")");
    S.wiz = { zone: (D.zones[0] || {}).id, type: "Appartement", photos: [], keys: "Boîte à clés" };
    S.step = 0;
    render();
  },
  edit(id) {
    S.wiz = { ...G("homes", id) };
    S.step = 0;
    S.v = "homes";
    render();
  },
  async nxt(e, d) {
    let w = S.wiz;
    if (e) {
      e.preventDefault();
      Object.assign(w, fd(e));
      let hp = $("#hp");
      if (hp && hp.files.length)
        w.photos = [...(w.photos || []), ...(await Promise.all([...hp.files].map(rd)))];
    } else Object.assign(w, Object.fromEntries(new FormData(document.querySelector("form"))));
    if (e && S.step == 5) {
      if (SBM) return A.sbh(w);
      if (w.id) Object.assign(G("homes", w.id), w);
      else D.homes.push({ ...w, id: uid(), owner: S.me.id });
      save();
      toast("Logement enregistré");
      return A.go("homes");
    }
    S.step += d;
    render();
  },
  book(e) {
    let f0 = new FormData(e.target),
      h0 = f0.get("home"),
      s0 = f0.get("svc"),
      d0 = f0.get("date"),
      sl0 = f0.get("slot"),
      pl = G("plans", S.me.plan),
      hv = D.homes.find((x) => x.id == h0);
    if (
      S.me.role == "owner" &&
      +pl.visits > 0 &&
      hv &&
      /^visite r[ée]guli/i.test(G("svc", s0).name || "")
    ) {
      let v = vUse(hv);
      if (
        v &&
        v.u >= v.n &&
        !confirm(
          "Vous avez déjà utilisé vos " +
            v.n +
            " visites régulières incluses ce mois pour « " +
            hv.name +
            " ».\n\nCette visite supplémentaire pourra vous être facturée en supplément.\n\nConfirmer la demande ?",
        )
      ) {
        e.preventDefault();
        return;
      }
    }
    if (
      busy(d0, sl0).length &&
      !confirm(
        "Le créneau du " +
          d0 +
          " à " +
          sl0 +
          " est déjà pris par une autre intervention.\n\nEnvoyer quand même la demande ?",
      )
    ) {
      e.preventDefault();
      return;
    }
    if (SBM) return A.sbb(e);
    let f = fd(e);
    D.bk.push({ id: uid(), ...f, st: 0, staff: "", photos: [], report: "" });
    notify("admin", "Nouvelle demande de " + S.me.name);
    save();
    toast("Demande envoyée, en attente de confirmation");
    A.go("bks");
  },
  nq() {
    A.modal(
      `<h3>Nouveau devis</h3><form onsubmit="A.sq(event)">${sel(
        "owner",
        "Propriétaire",
        D.users.filter((u) => u.role == "owner").map((u) => [u.id, u.name]),
      )}${inp("label", "Objet")}${inp("amt", "Montant (€)", "", "number")}<br><button class="btn">Créer</button></form>`,
    );
  },
  sq(e) {
    let f = fd(e);
    if (SBM) return A.ssq(f);
    D.quotes.push({
      id: uid(),
      ...f,
      amt: +f.amt,
      date: new Date().toISOString().slice(0, 10),
      st: "En attente",
    });
    notify(f.owner, "Nouveau devis : " + f.label);
    save();
    A.modal();
    render();
  },
  eq(id) {
    let q = G("quotes", id);
    if (q.st != "En attente") return toast("Seul un devis en attente peut être modifié");
    A.modal(
      `<h3>Modifier le devis</h3><form onsubmit="A.uq(event,'${id}')">${inp("label", "Objet", q.label)}${inp("amt", "Montant (€)", q.amt, "number")}<br><button class="btn">Enregistrer</button></form>`,
    );
  },
  uq(e, id) {
    if (SBM) return A.squ(e, id);
    let f = fd(e),
      q = G("quotes", id);
    q.label = f.label;
    q.amt = +f.amt;
    save();
    A.modal();
    render();
  },
  qa(id, ok) {
    if (SBM) return A.sqa(id, ok);
    let q = G("quotes", id);
    q.st = ok ? "Accepté" : "Refusé";
    if (ok)
      D.inv.push({
        id: uid(),
        date: new Date().toISOString().slice(0, 10),
        owner: q.owner,
        quote: q.id,
        label: q.label,
        amt: q.amt,
        lines: q.lines,
        note: q.note,
        vat: q.vat || 0,
        dep: Math.round(ttcOf(q) * 30) / 100,
        st: "Acompte à régler",
      });
    notify("admin", "Devis " + q.st.toLowerCase() + " : " + q.label);
    save();
    render();
  },
  pay(id) {
    if (SBM) return A.sbpay(id);
    if (S.me.role != "admin" && !D.pay.stripe)
      return toast("Paiement en ligne non configuré (clé Stripe requise). Contactez Mata Living.");
    G("inv", id).st = "Payée";
    save();
    render();
  },
  prof(e) {
    if (SBM) return A.sbp(fd(e));
    Object.assign(S.me, fd(e));
    save();
    toast("Profil enregistré");
  },
  plan(u, p) {
    if (SBM)
      return api("/rest/v1/profiles?id=eq." + u, { m: "PATCH", b: { plan_id: p } }).then((r) =>
        toast(r.ok ? "Formule mise à jour" : "Erreur " + r.s),
      );
    G("users", u).plan = p;
    save();
  },
  set(k, i, f, v) {
    if (SBM)
      return api("/rest/v1/" + TB[k][0] + "?id=eq." + i, {
        m: "PATCH",
        b: { [TB[k][1][f]]: v },
      }).then((r) => {
        toast(r.ok ? "Enregistré" : "Erreur " + r.s);
        G(k, i)[f] = v;
      });
    G(k, i)[f] = v;
    save();
  },
  add(k, o) {
    if (SBM) {
      let row = {};
      for (let [a, v] of Object.entries(o))
        row[TB[k][1][a]] = a == "name" ? v + " " + (D[k].length + 1) : v;
      return api("/rest/v1/" + TB[k][0], {
        m: "POST",
        h: { Prefer: "return=minimal" },
        b: row,
      }).then(async (r) => {
        if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
        await loadPub();
        render();
      });
    }
    D[k].push({ id: uid(), ...o });
    save();
    render();
  },
  mailDraft(u) {
    let url = location.href.split("#")[0].split("?")[0];
    return {
      subject: "Bienvenue chez Mata Living — vos accès personnels",
      body: `Bonjour ${u.name},\n\nNous avons le plaisir de vous confirmer la validation de votre demande de compte Mata Living.\n\nVoici vos accès personnels :\n\n• Identifiant : ${u.ident}\n• Code provisoire : ${u.pw}\n\nVous pouvez vous connecter ici : ${url}\n\nÀ votre première connexion, vous serez invité à choisir votre mot de passe personnel. Pour votre sécurité, ne communiquez jamais ce code à un tiers.\n\nNous restons à votre entière disposition pour toute question.\n\nBien cordialement,\nL’équipe Mata Living`,
    };
  },
  mailOK() {
    let m = D.mail || {};
    return m.sid && m.tid && m.key;
  },
  async send(to, name, subject, body) {
    try {
      let r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: D.mail.sid,
          template_id: D.mail.tid,
          user_id: D.mail.key,
          template_params: {
            to_email: to,
            to_name: name,
            subject,
            message: body,
            message_html: E(body).replace(/\n/g, "<br>"),
          },
        }),
      });
      if (!r.ok) throw new Error(await r.text());
      return "ok";
    } catch (e) {
      return e.message || "erreur réseau";
    }
  },
  async acc(u, t = "Compte créé") {
    let d = A.mailDraft(u),
      ok = A.mailOK();
    window.__acc = d.body;
    A.modal(
      `<h3 class="ser" style="font-size:28px">${t}</h3><p>${E(u.name)} — ${E(u.email)}</p><div id="ms" class="tag ${ok ? "w" : "no"}" style="margin-bottom:8px">${ok ? "Envoi de l’email en cours…" : "Envoi automatique non configuré (Paiements & intégrations)"}</div><label>Objet</label><input readonly value="${E(d.subject)}"><label>Email rédigé</label><textarea readonly rows="12">${E(d.body)}</textarea><div class="row" style="margin-top:10px"><button class="btn s" onclick="navigator.clipboard&&navigator.clipboard.writeText(window.__acc).then(()=>toast('Copié'),()=>toast('Copie impossible'))">Copier</button><a class="btn s g" style="text-decoration:none" href="mailto:${E(u.email)}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}">Ouvrir dans ma messagerie</a><button class="btn s l" onclick="A.modal();render()">Fermer</button></div>`,
    );
    if (ok) {
      let r = await A.send(u.email, u.name, d.subject, d.body),
        m = $("#ms");
      if (m) {
        m.className = "tag " + (r == "ok" ? "ok" : "no");
        m.textContent =
          r == "ok"
            ? "✓ Email envoyé à " + u.email
            : "✗ Échec de l’envoi : " + r + " — utilisez la messagerie ci-dessous";
      }
    }
  },
  nc(id) {
    if (SBM) return A.sbn(id);
    let u = G("users", id);
    if (
      !confirm(
        "Générer un nouveau code provisoire pour " +
          u.name +
          " ? L’ancien mot de passe ne fonctionnera plus.",
      )
    )
      return;
    if (!u.ident) u.ident = "ML-" + (1000 + Math.floor(Math.random() * 9000));
    u.pw =
      Math.random().toString(36).slice(2, 6).toUpperCase() +
      Math.floor(1000 + Math.random() * 9000);
    u.temp = true;
    save();
    A.acc(u, "Nouveau code généré");
  },
  co(e) {
    D.co = fd(e).co;
    if (SBM)
      return api("/rest/v1/settings", {
        m: "POST",
        h: { Prefer: "resolution=merge-duplicates,return=minimal" },
        b: { key: "company", value: D.co },
      }).then((r) =>
        toast(r.ok ? "Mentions enregistrées" : "Erreur : lancez etape4.sql (" + r.s + ")"),
      );
    save();
    toast("Mentions enregistrées");
  },
  pdf(k, id) {
    let x = G(k, id),
      o = x.owner == S.me.id ? S.me : G("users", x.owner),
      q = k == "quotes",
      av = !q && x.kind == "avoir",
      ref =
        (q ? "DEV-" : av ? "AVO-" : "FAC-") +
        (x.num
          ? String(x.date || new Date().toISOString()).slice(0, 4) +
            "-" +
            String(x.num).padStart(4, "0")
          : String(x.id).toUpperCase()),
      fr = (d) => new Date(d).toLocaleDateString(LOC[S.lang] || "fr-FR"),
      dt = q ? x.date : x.date || new Date().toISOString().slice(0, 10),
      paid = !q && x.st == "Payée",
      dep = +x.dep || 0,
      hs = D.homes.filter((h) => h.owner == x.owner).map((h) => h.address)[0] || "";
    document.querySelector("#pdf")?.remove();
    window.__t = document.title;
    document.title = (q ? "Devis " : av ? "Avoir " : "Facture ") + ref;
    let d = document.createElement("div");
    d.id = "pdf";
    d.innerHTML = `<div class="noprint row" style="max-width:780px;margin:0 auto 12px"><button class="btn" onclick="print()">Enregistrer en PDF / Imprimer</button><button class="btn l" onclick="A.pdfx()">Fermer</button><span style="font-size:12px;color:var(--mut)">Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».</span></div><div class="doc"><div style="display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap"><div><img class="mk" src="assets/logo.png" alt="Mata Living"><div class="eb" style="margin-top:6px">Présence & résidences</div></div><div style="text-align:right"><h2 class="ser" style="font-size:38px;margin:0;letter-spacing:.08em">${q ? "DEVIS" : av ? "AVOIR" : "FACTURE"}</h2><div>N° ${ref}</div><div>Date : ${fr(dt)}</div>${q ? `<div>Valable jusqu’au : ${fr(+new Date(x.date) + 30 * 864e5)}</div>` : ""}${av ? `<div>Facture d’origine : ${E(G("inv", x.parent).label || "")}</div>` : ""}</div></div><hr style="border:0;border-top:1px solid var(--ln);margin:22px 0"><div class="eb">${q ? "Établi pour" : av ? "Avoir au bénéfice de" : "Facturé à"}</div><p style="margin:4px 0 22px"><b>${E(o.name)}</b><br>${E(o.email || "")}${o.phone ? "<br>" + E(o.phone) : ""}${hs ? "<br>" + E(hs) : ""}</p>${x.lines && x.lines.length ? `<div class="eb" style="margin-bottom:4px">${E(x.label)}</div><table><tr><th>Désignation</th><th style="text-align:right">Qté</th><th style="text-align:right">Prix unit. HT</th><th style="text-align:right">Montant HT</th></tr>${x.lines.map((l) => `<tr><td>${E(l.d)}</td><td style="text-align:right">${l.q}</td><td style="text-align:right">${eur(l.p)}</td><td style="text-align:right">${eur(l.q * l.p)}</td></tr>`).join("")}</table>` : `<table><tr><th>Désignation</th><th style="text-align:right">Montant HT</th></tr><tr><td>${E(x.label)}</td><td style="text-align:right">${eur(x.amt)}</td></tr></table>`}${av && x.reason ? `<p style="margin-top:14px;font-size:13px"><b>Motif :</b> ${E(x.reason)}</p>` : ""}${x.note ? `<p style="margin-top:14px;font-size:13px;white-space:pre-line">${E(x.note)}</p>` : ""}<div style="margin:18px 0 0 auto;max-width:320px">${x.vat ? `<div class="row" style="justify-content:space-between;color:var(--mut)"><span>Total HT</span><span>${eur(x.amt)}</span></div><div class="row" style="justify-content:space-between;color:var(--mut)"><span>TVA ${x.vat} %</span><span>${eur(tvaOf(x))}</span></div>` : ""}<div class="row" style="justify-content:space-between"><b>${av ? "Montant de l’avoir" : "Total"}${x.vat ? " TTC" : ""}</b><b style="font-size:18px">${av ? "− " : ""}${eur(ttcOf(x))}</b></div>${q ? `<div class="row" style="justify-content:space-between;color:var(--mut)"><span>Acompte à l’acceptation (30 %)</span><span>${eur(Math.round(ttcOf(x) * 30) / 100)}</span></div>` : `${av ? "" : `${dep ? `<div class="row" style="justify-content:space-between;color:var(--mut)"><span>Acompte (30 %)</span><span>${eur(dep)}</span></div>` : ""}<div class="row" style="justify-content:space-between"><span>Reste à régler</span><b>${eur(Math.max(0, ttcOf(x) - paidOf(x)))}</b></div>${paid ? '<div style="color:#3d5a2a;margin-top:6px"><b>Facture acquittée</b></div>' : ""}`}`}</div>${x.vat ? "" : '<p style="margin-top:14px;font-size:12px">TVA non applicable, art. 293 B du CGI.</p>'}${q ? '<p style="margin-top:26px;font-size:13px;color:var(--mut)">Devis valable 30 jours. Pour l’accepter, répondez depuis votre espace Mata Living.</p>' : ""}<hr style="border:0;border-top:1px solid var(--ln);margin:30px 0 10px"><div style="font-size:11px;color:var(--mut);white-space:pre-line">${E(D.co)}</div></div>`;
    document.body.appendChild(d);
    i18n(d);
    scrollTo(0, 0);
  },
  pdfx() {
    document.querySelector("#pdf")?.remove();
    document.title = window.__t || document.title;
  },
  mc(e) {
    D.mail = fd(e);
    save();
    toast("Configuration enregistrée");
  },
  async tm() {
    if (!A.mailOK()) return toast("Enregistrez d’abord la configuration");
    toast("Envoi du test…");
    let r = await A.send(
      S.me.email,
      S.me.name,
      "Test Mata Living",
      "Ceci est un email de test envoyé depuis Mata Living.",
    );
    toast(r == "ok" ? "Email de test envoyé à " + S.me.email : "Échec : " + r);
  },
  rq(id, ok) {
    if (SBM) return A.sbq(id, ok);
    let r = G("reqs", id);
    if (ok) {
      let ident = "ML-" + (1000 + Math.floor(Math.random() * 9000)),
        code =
          Math.random().toString(36).slice(2, 6).toUpperCase() +
          Math.floor(1000 + Math.random() * 9000),
        plan = $("#pl" + id).value;
      D.users.push({
        id: uid(),
        role: "owner",
        name: r.name,
        phone: r.phone,
        email: r.email,
        ident,
        pw: code,
        temp: true,
        plan,
      });
      r.st = "Validée";
      notify(D.users.at(-1).id, "Bienvenue chez Mata Living !");
      save();
      A.acc(D.users.at(-1));
      return;
    }
    r.st = "Refusée";
    save();
    render();
  },
  ns() {
    A.modal(
      `<h3>Nouveau collaborateur</h3><form onsubmit="A.ss(event)">${inp("name", "Nom")}${inp("email", "Email", "", "email")}${sel(
        "zone",
        "Zone",
        D.zones.map((z) => [z.id, z.name]),
      )}<br><button class="btn">Créer</button></form>`,
    );
  },
  ss(e) {
    if (SBM) return A.sbk(fd(e));
    D.users.push({ id: uid(), role: "staff", ...fd(e) });
    save();
    A.modal();
    render();
  },
});

// =============================================================================
// ÉCHANGES AVEC SUPABASE (connexion, lecture et enregistrement des données)
// =============================================================================
async function refresh() {
  if (!T.r) return false;
  let r = await fetch(SB.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: SB.key, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: T.r }),
    }),
    j = await r.json().catch(() => null);
  if (!r.ok || !j.access_token) {
    T.a = T.r = null;
    LS.s("mataRT", "");
    return false;
  }
  T.a = j.access_token;
  T.r = j.refresh_token;
  T.uid = j.user.id;
  LS.s("mataRT", T.r);
  return true;
}
async function api(path, o = {}) {
  let go = async () => {
    let h = { apikey: SB.key, "Content-Type": "application/json", ...(o.h || {}) };
    if (T.a) h.Authorization = "Bearer " + T.a;
    let r = await fetch(SB.url + path, {
        method: o.m || "GET",
        headers: h,
        body: o.b ? JSON.stringify(o.b) : undefined,
      }),
      j = null;
    try {
      j = await r.json();
    } catch (e) {}
    return { ok: r.ok, s: r.status, j };
  };
  let r;
  try {
    r = await go();
  } catch (e) {
    return { ok: false, s: 0, j: { message: "réseau indisponible" } };
  }
  if (r.s == 401 && T.r && !o.nr && (await refresh())) r = await go();
  return r;
}
const SDB = ["demande", "confirmee", "en_route", "sur_place", "terminee", "annulee"];
const fn = (b) => api("/functions/v1/admin-accounts", { m: "POST", b });
async function signPaths(l) {
  let ps = [...new Set(l.flat())],
    m = {};
  if (!ps.length) return m;
  let r = await api("/storage/v1/object/sign/photos", {
    m: "POST",
    b: { expiresIn: 3600, paths: ps },
  });
  (Array.isArray(r.j) ? r.j : []).forEach((x) => {
    if (x.signedURL)
      m[x.path] = SB.url + (x.signedURL.startsWith("/storage") ? "" : "/storage/v1") + x.signedURL;
  });
  return m;
}
async function upl(path, blob) {
  try {
    let r = await fetch(SB.url + "/storage/v1/object/photos/" + path, {
      method: "POST",
      headers: {
        apikey: SB.key,
        Authorization: "Bearer " + T.a,
        "Content-Type": blob.type || "image/jpeg",
      },
      body: blob,
    });
    return r.ok;
  } catch (e) {
    return false;
  }
}
async function loadMe() {
  let r = await api("/rest/v1/profiles?id=eq." + T.uid + "&select=*"),
    p = r.j && r.j[0];
  if (!p) {
    toast("Compte sans profil : contactez Mata Living.");
    A.out();
    return false;
  }
  S.me = {
    id: p.id,
    role: p.role,
    name: ((p.first_name || "") + " " + (p.last_name || "")).trim() || p.email || p.ident,
    email: p.email,
    phone: p.phone,
    ident: p.ident,
    plan: p.plan_id,
    temp: p.must_change_password,
  };
  await loadData();
  return true;
}
async function loadData() {
  let m = S.me;
  if (!m) return;
  let n = await api("/rest/v1/notifications?select=*&order=created_at.desc&limit=50");
  D.notif = (n.j || []).map((x) => ({
    id: x.id,
    to: x.for_admin ? "admin" : x.user_id,
    txt: x.body,
    d: String(x.created_at).slice(0, 10),
    read: !!x.read_at,
  }));
  let hr = await api("/rest/v1/homes?select=*&order=created_at"),
    hs = Array.isArray(hr.j) ? hr.j : [],
    sm = await signPaths(hs.map((h) => h.photos || []));
  D.homes = hs.map((h) => ({
    id: h.id,
    owner: h.owner_id,
    name: h.name,
    address: h.address,
    zone: h.zone_id,
    type: h.type,
    surface: h.surface,
    rooms: h.rooms,
    beds: h.bedrooms,
    equip: h.equipment,
    keys: h.key_mode,
    code: h.access_code,
    instr: h.instructions,
    notes: h.notes,
    emerg: h.emergency_contact,
    pp: h.photos || [],
    photos: (h.photos || []).map((x) => sm[x]).filter(Boolean),
  }));
  let bk = await api("/rest/v1/bookings?select=*&order=date,slot"),
    bp = await api("/rest/v1/booking_photos?select=*&order=created_at"),
    pa = Array.isArray(bp.j) ? bp.j : [],
    sm2 = await signPaths([pa.map((x) => x.path)]);
  D.bk = (Array.isArray(bk.j) ? bk.j : []).map((b) => ({
    id: b.id,
    home: b.home_id,
    svc: b.service_id,
    date: b.date,
    slot: b.slot,
    st: SDB.indexOf(b.status),
    staff: b.collaborator_id || "",
    notes: b.notes,
    report: b.report || "",
    photos: pa
      .filter((x) => x.booking_id == b.id && sm2[x.path])
      .map((x) => ({ t: x.kind == "avant" ? "Avant" : "Après", d: sm2[x.path] })),
  }));
  let qs = await api("/rest/v1/quotes?select=*&order=issued_on.desc"),
    iv = await api("/rest/v1/invoices?select=*&order=created_at.desc"),
    py = await api("/rest/v1/payments?select=*&order=paid_at"),
    stg = await api("/rest/v1/settings?key=eq.company&select=value"),
    td = new Date().toISOString().slice(0, 10);
  D.quotes = (Array.isArray(qs.j) ? qs.j : []).map((x) => ({
    id: x.id,
    owner: x.owner_id,
    label: x.label,
    amt: +x.amount,
    date: x.issued_on,
    num: x.number,
    lines: x.lines || [],
    note: x.note,
    vat: +x.vat_rate || 0,
    st:
      x.status == "en_attente" && x.valid_until < td
        ? "Expiré"
        : {
            en_attente: "En attente",
            accepte: "Accepté",
            refuse: "Refusé",
            expire: "Expiré",
            annule: "Annulé",
          }[x.status],
  }));
  D.inv = (Array.isArray(iv.j) ? iv.j : []).map((x) => ({
    id: x.id,
    owner: x.owner_id,
    label: x.label,
    amt: +x.amount,
    dep: +x.deposit,
    date: String(x.created_at).slice(0, 10),
    num: x.number,
    lines: x.lines || [],
    note: x.note,
    vat: +x.vat_rate || 0,
    kind: x.kind || "facture",
    parent: x.parent_id,
    reason: x.reason,
    period: x.period,
    rent: x.rent_base,
    works: x.works_base,
    prov: x.provider,
    st: {
      acompte_a_regler: "Acompte à régler",
      a_regler: "À régler",
      payee: "Payée",
      annulee: "Annulée",
    }[x.status],
    quote: x.quote_id,
  }));
  D.payments = (Array.isArray(py.j) ? py.j : []).map((x) => ({
    id: x.id,
    inv: x.invoice_id,
    amt: +x.amount,
    method: x.method,
    date: String(x.paid_at).slice(0, 10),
  }));
  if (Array.isArray(stg.j) && stg.j[0]) D.co = stg.j[0].value;
  let kv = await api("/rest/v1/key_events?select=*&order=occurred_on.desc,created_at.desc");
  D.keyev = (Array.isArray(kv.j) ? kv.j : []).map((x) => ({
    id: x.id,
    home: x.home_id,
    dir: x.direction,
    holder: x.holder,
    date: x.occurred_on,
    note: x.note,
  }));
  let cm = await api("/rest/v1/contact_messages?select=*&order=created_at.desc");
  D.msgs = (Array.isArray(cm.j) ? cm.j : []).map((x) => ({
    id: x.id,
    name: x.name,
    email: x.email,
    phone: x.phone,
    body: x.body,
    handled: x.handled,
    prof: x.profile_id,
    date: String(x.created_at).slice(0, 10),
  }));
  let cr = await api("/rest/v1/change_requests?select=*&order=created_at.desc");
  D.chg = (Array.isArray(cr.j) ? cr.j : []).map((x) => ({
    id: x.id,
    owner: x.profile_id,
    kind: x.kind,
    tid: x.target_id,
    tl: x.target_label,
    msg: x.message,
    reply: x.admin_reply,
    date: String(x.created_at).slice(0, 10),
    st: { en_attente: "En attente", traitee: "Traitée", refusee: "Refusée" }[x.status],
  }));
  let dq = await api("/rest/v1/deletion_requests?select=*&order=created_at.desc");
  D.delreq = (Array.isArray(dq.j) ? dq.j : []).map((x) => ({
    id: x.id,
    owner: x.profile_id,
    reason: x.reason,
    date: String(x.created_at).slice(0, 10),
    st: { en_attente: "En attente", traitee: "Traitée", refusee: "Refusée" }[x.status],
  }));
  if (m.role == "admin") {
    let so = await api("/rest/v1/services?select=*&active=eq.false&order=name");
    D.svcOff = (Array.isArray(so.j) ? so.j : []).map((x) => ({
      id: x.id,
      name: x.name,
      price: +x.price,
    }));
    let q = await api("/rest/v1/account_requests?select=*&order=created_at.desc");
    D.reqs = (q.j || []).map((r) => ({
      id: r.id,
      name: r.first_name + " " + r.last_name,
      email: r.email,
      phone: r.phone,
      plan: r.plan_id,
      date: String(r.created_at).slice(0, 10),
      st: { en_attente: "En attente", validee: "Validée", refusee: "Refusée" }[r.status],
    }));
    let u = await api("/rest/v1/profiles?role=eq.owner&select=*");
    D.gh = {};
    (u.j || [])
      .filter((p) => p.deleted_at)
      .forEach(
        (p) =>
          (D.gh[p.id] =
            ((p.first_name || "") + " " + (p.last_name || "")).trim() + " (compte supprimé)"),
      );
    D.users = (u.j || [])
      .filter((p) => !p.deleted_at)
      .map((p) => ({
        id: p.id,
        role: "owner",
        name: ((p.first_name || "") + " " + (p.last_name || "")).trim(),
        email: p.email,
        phone: p.phone,
        ident: p.ident,
        plan: p.plan_id,
      }));
    let cb = await api("/rest/v1/collaborators?select=*&order=name"),
      is = await api("/rest/v1/issues?select=*&order=created_at.desc");
    D.users = [
      ...D.users,
      ...(Array.isArray(cb.j) ? cb.j : []).map((c) => ({
        id: c.id,
        role: "staff",
        name: c.name,
        email: c.email,
        zone: c.zone_id,
      })),
    ];
    D.issues = (Array.isArray(is.j) ? is.j : []).map((i) => ({
      d: String(i.created_at).slice(0, 10),
      b: String(i.booking_id || "").slice(0, 6),
      t: i.body,
    }));
  }
}
async function loadPub() {
  let g = async (q) => (await api("/rest/v1/" + q)).j,
    [p, sv, z] = await Promise.all([
      g("plans?select=*&order=price_month"),
      g("services?select=*&active=eq.true&order=name"),
      g("zones?select=*&order=name"),
    ]);
  if (Array.isArray(p) && p.length)
    D.plans = p.map((x) => ({
      id: x.id,
      name: x.name,
      max: x.max_homes,
      price: +x.price_month,
      visits: x.visits_included,
      com: +x.commission_rate || 0,
    }));
  if (Array.isArray(sv) && sv.length)
    D.svc = sv.map((x) => ({ id: x.id, name: x.name, price: +x.price }));
  if (Array.isArray(z) && z.length)
    D.zones = z.map((x) => ({ id: x.id, name: x.name, fee: +x.travel_fee }));
  let st = await g("settings?select=key,value");
  D.legal = {};
  D.vat = { on: false, rate: 20, inc: false };
  D.coord = { rate: 15, min: 25, cap: 400 };
  (Array.isArray(st) ? st : []).forEach((x) => {
    if (x.key == "company" && x.value) D.co = x.value;
    if (x.key.startsWith("legal_") && x.value) D.legal[x.key.slice(6)] = x.value;
    if (x.key == "vat_enabled") D.vat.on = x.value == "true";
    if (x.key == "vat_rate") D.vat.rate = +x.value || 20;
    if (x.key == "prices_include_vat") D.vat.inc = x.value == "true";
    if (x.key == "coord_rate") D.coord.rate = +x.value || 0;
    if (x.key == "coord_min") D.coord.min = +x.value || 0;
    if (x.key == "coord_cap") D.coord.cap = +x.value || 0;
  });
}
async function boot() {
  render();
  await loadPub();
  if (T.r && (await refresh()) && (await loadMe()) && S.me.temp) setTimeout(() => A.chg(), 50);
  render();
}

// =============================================================================
// SUITE DES ACTIONS (fonctionnalités ajoutées au fil des étapes)
// =============================================================================
const TB = {
  svc: ["services", { name: "name", price: "price" }],
  zones: ["zones", { name: "name", fee: "travel_fee" }],
  plans: [
    "plans",
    {
      name: "name",
      max: "max_homes",
      price: "price_month",
      visits: "visits_included",
      com: "commission_rate",
    },
  ],
};
const who = (id) => G("users", id).name || (D.gh || {})[id] || "—";
Object.assign(A, {
  async coos2(e) {
    e.preventDefault();
    let f = fd(e),
      c = { rate: +f.rate || 0, min: +f.min || 0, cap: +f.cap || 0 };
    if (c.cap > 0 && c.cap < c.min)
      return toast("Le plafond ne peut pas être inférieur au minimum");
    if (!SBM) {
      D.coord = c;
      return toast("Coordination enregistrée");
    }
    for (let [k, v] of [
      ["coord_rate", String(c.rate)],
      ["coord_min", String(c.min)],
      ["coord_cap", String(c.cap)],
    ]) {
      let r = await api("/rest/v1/settings", {
        m: "POST",
        h: { Prefer: "resolution=merge-duplicates,return=minimal" },
        b: { key: k, value: v },
      });
      if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    }
    D.coord = c;
    toast("Coordination enregistrée");
    render();
  },
  coo() {
    let os = D.users.filter((u) => u.role == "owner"),
      c = COO();
    if (!os.length) return toast("Aucun client enregistré");
    A.modal(`<h3>Facturer une coordination de travaux</h3>
<p style="font-size:13px;color:var(--mut)">Vous ne facturez que vos honoraires. Le prestataire facture ses travaux directement au client : son montant sert uniquement de base de calcul et reste écrit sur la facture, pour que tout soit clair.</p>
<form onsubmit="A.coo3(event)">${sel(
      "owner",
      "Client",
      os.map((o) => [o.id, o.name]),
    )}
${inp("prov", "Prestataire intervenu", "", "text", "required")}
${inp("desc", "Nature des travaux", "", "text", "required")}
${inp("works", "Montant des travaux facturé par le prestataire (€)", "", "number", 'required min=0.01 step=0.01 oninput="A.coo2()"')}
${inp("rate", "Taux (%)", c.rate, "number", 'required min=0 step=0.1 oninput="A.coo2()"')}
${inp("min", "Minimum (€)", c.min, "number", 'required min=0 step=0.01 oninput="A.coo2()"')}
${inp("cap", "Plafond (€) — 0 pour aucun", c.cap, "number", 'required min=0 step=0.01 oninput="A.coo2()"')}
<p style="margin:4px 0 0">Vos honoraires : <b id="ct">—</b></p>
<br><button class="btn">Créer la facture</button></form>`);
    A.coo2();
  },
  coo2() {
    let g = (n) => +($("#m [name=" + n + "]") || {}).value || 0,
      v = VAT(),
      w = g("works"),
      pc = Math.round(w * g("rate")) / 100,
      ht = cooFee(w, g("rate"), g("min"), g("cap")),
      e = $("#ct");
    if (!e) return;
    if (!(ht > 0)) return (e.textContent = "—");
    let note =
      ht > pc
        ? `minimum appliqué — le taux donnait ${eur(pc)}`
        : ht < pc
          ? `plafond appliqué — le taux donnait ${eur(pc)}`
          : "";
    e.innerHTML =
      (v.on
        ? eur(Math.round(ht * (1 + v.rate / 100) * 100) / 100) + " TTC (" + eur(ht) + " HT)"
        : eur(ht)) +
      (note ? ` <span style="font-size:12px;color:var(--mut);font-weight:400">${note}</span>` : "");
  },
  async coo3(e) {
    e.preventDefault();
    let f = fd(e),
      w = +f.works,
      rate = +f.rate,
      mn = +f.min,
      cap = +f.cap,
      v = VAT(),
      vr = v.on ? v.rate : 0;
    let ht = cooFee(w, rate, mn, cap),
      pc = Math.round(w * rate) / 100;
    if (!(ht > 0)) return toast("Les honoraires calculés sont nuls");
    let lib = "Coordination de travaux — " + f.prov,
      today = new Date().toISOString().slice(0, 10),
      det =
        "Coordination et suivi : " +
        f.desc +
        " — " +
        String(rate).replace(".", ",") +
        " % de " +
        eur(w) +
        " de travaux" +
        (ht > pc
          ? " (minimum de " + eur(mn) + " appliqué)"
          : ht < pc
            ? " (plafond de " + eur(cap) + " appliqué)"
            : ""),
      lines = [{ d: det, q: 1, p: ht }],
      note =
        "Les travaux, d’un montant de " +
        eur(w) +
        ", sont facturés directement au client par " +
        f.prov +
        ". Mata Living ne facture que sa prestation de coordination.";
    if (!SBM) {
      D.inv.push({
        id: uid(),
        date: today,
        owner: f.owner,
        label: lib,
        amt: ht,
        vat: vr,
        dep: 0,
        lines,
        note,
        works: w,
        prov: f.prov,
        st: "À régler",
      });
      save();
      A.modal();
      return render();
    }
    let r = await api("/rest/v1/invoices", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: {
        owner_id: f.owner,
        label: lib,
        amount: ht,
        deposit: 0,
        status: "a_regler",
        lines,
        note,
        vat_rate: vr,
        works_base: w,
        provider: f.prov,
      },
    });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    A.modal();
    await loadData();
    toast("Coordination facturée");
    render();
  },
  com() {
    let m = new Date(),
      prev = new Date(m.getFullYear(), m.getMonth() - 1, 1),
      per = prev.getFullYear() + "-" + String(prev.getMonth() + 1).padStart(2, "0");
    let os = D.users.filter((u) => u.role == "owner");
    if (!os.length) return toast("Aucun client enregistré");
    A.modal(`<h3>Facturer une commission sur loyers</h3>
<p style="font-size:13px;color:var(--mut)">La commission rémunère vos prestations de présence et de coordination ; le loyer déclaré par le client sert de base de calcul. Une période déjà facturée ne peut pas l’être deux fois.</p>
<form onsubmit="A.coms(event)">${sel(
      "owner",
      "Client",
      os.map((o) => [o.id, o.name]),
    )}
${inp("period", "Période (mois)", per, "month", "required")}
${inp("rent", "Loyers perçus sur la période (€)", "", "number", 'required min=0.01 step=0.01 oninput="A.comt()"')}
${inp("rate", "Taux de commission (%)", "", "number", 'required min=0 step=0.01 oninput="this.dataset.touched=1;A.comt()"')}
<p style="margin:4px 0 0">Commission : <b id="ct">—</b></p>
<br><button class="btn">Créer la facture</button></form>`);
    let sl = $("#m [name=owner]");
    if (sl) sl.onchange = A.comr;
    A.comr();
  },
  comr() {
    let f = $("#m [name=owner]");
    if (!f) return;
    let o = G("users", f.value) || {},
      pl = G("plans", o.plan) || {};
    let i = $("#m [name=rate]");
    if (i && !i.dataset.touched) i.value = +pl.com || 0;
    A.comt();
  },
  comt() {
    let g = (n) => +($("#m [name=" + n + "]") || {}).value || 0,
      v = VAT(),
      ht = Math.round(g("rent") * g("rate")) / 100,
      e = $("#ct");
    if (!e) return;
    e.textContent =
      ht > 0
        ? v.on
          ? eur(Math.round(ht * (1 + v.rate / 100) * 100) / 100) + " TTC (" + eur(ht) + " HT)"
          : eur(ht)
        : "—";
  },
  async coms(e) {
    e.preventDefault();
    let f = fd(e),
      rent = +f.rent,
      rate = +f.rate,
      v = VAT(),
      vr = v.on ? v.rate : 0;
    let ht = Math.round(rent * rate) / 100;
    if (!(ht > 0)) return toast("La commission calculée est nulle");
    let per = f.period,
      lib = "Commission sur loyers — " + per,
      today = new Date().toISOString().slice(0, 10),
      lines = [
        {
          d:
            "Prestations de présence et de coordination — " +
            String(rate).replace(".", ",") +
            " % de " +
            eur(rent) +
            " de loyers perçus sur " +
            per,
          q: 1,
          p: ht,
        },
      ];
    if (!SBM) {
      if (D.inv.some((x) => x.owner == f.owner && x.period == per && x.kind != "avoir"))
        return toast("Cette période est déjà facturée pour ce client");
      D.inv.push({
        id: uid(),
        date: today,
        owner: f.owner,
        label: lib,
        amt: ht,
        vat: vr,
        dep: 0,
        lines,
        period: per,
        rent,
        st: "À régler",
      });
      save();
      A.modal();
      return render();
    }
    let r = await api("/rest/v1/invoices", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: {
        owner_id: f.owner,
        label: lib,
        amount: ht,
        deposit: 0,
        status: "a_regler",
        lines,
        vat_rate: vr,
        period: per,
        rent_base: rent,
      },
    });
    if (!r.ok) {
      let msg = (r.j && r.j.message) || "";
      return toast(
        /duplicate|unique/i.test(msg)
          ? "Cette période est déjà facturée pour ce client"
          : "Erreur : " + (msg || r.s),
      );
    }
    A.modal();
    await loadData();
    toast("Commission facturée");
    render();
  },
  pick(n) {
    n = +n || 1;
    let v = $("#npv"),
      cs = [...document.querySelectorAll(".card.pl")];
    if (v) v.textContent = n + (n > 1 ? " logements" : " logement") + (n >= 12 ? " ou plus" : "");
    if (!cs.length) return;
    let maxs = cs.map((c) => +c.dataset.max || 0),
      ok = maxs.filter((m) => m >= n),
      // la plus petite limite qui suffit ; toutes les formules qui ont cette limite sont recommandées
      best = ok.length ? Math.min(...ok) : Math.max(...maxs);
    cs.forEach((c, i) => c.classList.toggle("reco", maxs[i] == best));
    if (v && S.lang != "fr") i18n(v);
  },
  lang(v) {
    if (!LOC[v]) return;
    S.lang = v;
    try {
      localStorage.setItem("mataLang", v);
    } catch (e) {}
    render();
  },
  av(id) {
    let v = G("inv", id),
      max = avoirMax(v);
    if (!(max > 0)) return toast("Cette facture est déjà entièrement couverte par des avoirs.");
    A.modal(
      `<h3>Émettre un avoir</h3><p style="font-size:13px;color:var(--mut)">Un avoir corrige une facture déjà émise sans la supprimer, comme l’exige la comptabilité. Il porte son propre numéro et référence la facture d’origine.</p><p style="font-size:13px"><b>${E(v.label)}</b> — ${eur(max)} TTC</p><form onsubmit="A.avs(event,'${id}')">${inp("amt", "Montant de l’avoir (€ TTC)", max.toFixed(2), "number", "required min=0.01 step=0.01 max=" + max)}${inp("reason", "Motif", "", "text", "required")}<br><button class="btn r">Émettre l’avoir</button></form>`,
    );
  },
  async avs(e, id) {
    e.preventDefault();
    let f = fd(e),
      v = G("inv", id),
      ttc = +f.amt,
      max = avoirMax(v);
    if (!(ttc > 0) || ttc > max + 0.001)
      return toast("Montant invalide : il ne peut pas dépasser " + eur(max));
    let vr = v.vat || 0,
      ht = Math.round((ttc / (1 + vr / 100)) * 100) / 100,
      full = Math.abs(ttc - max) < 0.005,
      today = new Date().toISOString().slice(0, 10);
    if (
      !confirm(
        "Émettre un avoir de " +
          eur(ttc) +
          " sur « " +
          v.label +
          " » ?" +
          (full ? "\n\nLa facture d’origine sera marquée annulée." : ""),
      )
    )
      return;
    if (!SBM) {
      D.inv.push({
        id: uid(),
        date: today,
        owner: v.owner,
        label: "Avoir sur " + v.label,
        amt: ht,
        vat: vr,
        dep: 0,
        lines: v.lines,
        note: null,
        reason: f.reason,
        kind: "avoir",
        parent: v.id,
        st: "Payée",
      });
      if (full) v.st = "Annulée";
      save();
      A.modal();
      return render();
    }
    let r = await api("/rest/v1/invoices", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: {
        owner_id: v.owner,
        label: "Avoir sur " + v.label,
        amount: ht,
        deposit: 0,
        status: "payee",
        lines: v.lines,
        note: v.note || null,
        vat_rate: vr,
        kind: "avoir",
        parent_id: v.id,
        reason: f.reason,
      },
    });
    if (!r.ok)
      return toast(
        "Erreur : " +
          ((r.j && r.j.message) || r.s) +
          (r.s == 400 ? " (avez-vous lancé etape14 ?)" : ""),
      );
    if (full) await api("/rest/v1/invoices?id=eq." + id, { m: "PATCH", b: { status: "annulee" } });
    A.modal();
    await loadData();
    toast("Avoir émis");
    render();
  },
  async vats(e) {
    e.preventDefault();
    let f = fd(e),
      v = { on: f.on == "true", rate: +f.rate || 0, inc: f.inc == "true" };
    if (v.on && !(v.rate > 0)) return toast("Indiquez un taux supérieur à 0.");
    if (!SBM) {
      D.vat = v;
      return toast("TVA enregistrée");
    }
    for (let [k, val] of [
      ["vat_enabled", String(v.on)],
      ["vat_rate", String(v.rate)],
      ["prices_include_vat", String(v.inc)],
    ]) {
      let r = await api("/rest/v1/settings", {
        m: "POST",
        h: { Prefer: "resolution=merge-duplicates,return=minimal" },
        b: { key: k, value: val },
      });
      if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    }
    D.vat = v;
    toast(v.on ? "TVA activée au taux de " + v.rate + " %" : "Franchise en base enregistrée");
    render();
  },
  async svcOff(id) {
    let x = G("svc", id);
    if (
      !confirm(
        "Retirer « " +
          x.name +
          " » ?\n\nElle disparaîtra de la page publique et des formulaires. Vous pourrez la rétablir à tout moment, et les interventions passées ne sont pas touchées.",
      )
    )
      return;
    if (!SBM) {
      D.svc = D.svc.filter((y) => y.id != id);
      (D.svcOff = D.svcOff || []).push(x);
      save();
      return render();
    }
    let r = await api("/rest/v1/services?id=eq." + id, { m: "PATCH", b: { active: false } });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    await loadPub();
    await loadData();
    toast("Prestation retirée");
    render();
  },
  async svcOn(id) {
    let x = (D.svcOff || []).find((y) => y.id == id);
    if (!SBM) {
      D.svcOff = (D.svcOff || []).filter((y) => y.id != id);
      D.svc.push(x);
      save();
      return render();
    }
    let r = await api("/rest/v1/services?id=eq." + id, { m: "PATCH", b: { active: true } });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    await loadPub();
    await loadData();
    toast("Prestation rétablie");
    render();
  },
  async ctcs(e) {
    e.preventDefault();
    let f = fd(e);
    if (!SBM) {
      e.target.reset();
      return toast("Message envoyé");
    }
    let b = e.target.querySelector("button");
    b.disabled = true;
    b.textContent = "Envoi…";
    let r = await api("/rest/v1/contact_messages", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: {
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone || null,
        body: f.body.trim(),
      },
    });
    b.disabled = false;
    b.textContent = "Envoyer";
    if (!r.ok) return toast("Envoi impossible : " + ((r.j && r.j.message) || r.s));
    e.target.reset();
    await loadData();
    toast("Message envoyé à Mata Living");
    render();
  },
  forgot() {
    A.modal(
      `<h2 class="ser" style="font-size:30px;margin:0 0 8px">Mot de passe oublié</h2><p style="font-size:13px;color:var(--mut)">Saisissez votre identifiant <b>ML-xxxx</b> ou l’email de votre compte. Vous recevrez un code de vérification par email.</p><form onsubmit="A.fq(event)">${inp("login", "Identifiant ou email", "", "text", "required")}<br><button class="btn" style="width:100%">Recevoir un code</button></form><p style="font-size:12px"><a href="#" onclick="A.authForm(0);return false">← Retour à la connexion</a></p>`,
    );
  },
  async fq(e) {
    e.preventDefault();
    let login = fd(e).login.trim();
    if (!SBM) return toast("Réinitialisation indisponible en mode démonstration");
    let btn = e.target.querySelector("button");
    btn.disabled = true;
    btn.textContent = "Envoi…";
    await api("/functions/v1/password-reset", { m: "POST", b: { action: "request", login } });
    A.fc(login);
  },
  fc(login) {
    A.modal(
      `<h2 class="ser" style="font-size:30px;margin:0 0 8px">Nouveau mot de passe</h2><p style="font-size:13px;color:var(--mut)">Si un compte correspond à <b>${E(login)}</b>, un code de vérification vient d’être envoyé à son adresse email. Il est valable 30 minutes.<br><br>Votre mot de passe actuel reste valable tant que vous n’avez pas validé ce formulaire.</p><form onsubmit="A.fs(event,'${E(login).replace(/'/g, "&#39;")}')">${inp("code", "Code reçu par email", "", "text", "required autocomplete=one-time-code")}${inp("password", "Nouveau mot de passe (8 caractères minimum)", "", "password", "required minlength=8")}<br><button class="btn" style="width:100%">Changer mon mot de passe</button></form><p style="font-size:12px"><a href="#" onclick="A.forgot();return false">Je n’ai pas reçu de code</a> · <a href="#" onclick="A.authForm(0);return false">Retour à la connexion</a></p>`,
    );
  },
  async fs(e, login) {
    e.preventDefault();
    let f = fd(e),
      btn = e.target.querySelector("button");
    btn.disabled = true;
    btn.textContent = "Vérification…";
    let r = await api("/functions/v1/password-reset", {
      m: "POST",
      b: { action: "confirm", login, code: f.code, password: f.password },
    });
    btn.disabled = false;
    btn.textContent = "Changer mon mot de passe";
    if (!r.ok) return toast((r.j && r.j.error) || "Erreur " + r.s);
    toast("Mot de passe modifié. Vous pouvez vous connecter.");
    A.authForm(0);
    setTimeout(() => {
      let i = $("#m [name=email]");
      if (i && r.j && r.j.ident) i.value = r.j.ident;
    }, 60);
  },
  vmode(v) {
    S.view = v;
    render();
  },
  mv(d) {
    let [y, m] = (S.cal || new Date().toISOString().slice(0, 7)).split("-").map(Number),
      n = new Date(Date.UTC(y, m - 1 + d, 1));
    S.cal = n.toISOString().slice(0, 7);
    render();
  },
  async nRead(id) {
    let n = D.notif.find((x) => x.id == id);
    if (n) n.read = true;
    render();
    if (SBM)
      await api("/rest/v1/notifications?id=eq." + id, {
        m: "PATCH",
        b: { read_at: new Date().toISOString() },
      });
    else save();
  },
  async nAll() {
    let L = myNotif().filter((n) => !n.read);
    L.forEach((n) => (n.read = true));
    render();
    if (!SBM) return save();
    for (let n of L)
      await api("/rest/v1/notifications?id=eq." + n.id, {
        m: "PATCH",
        b: { read_at: new Date().toISOString() },
      });
  },
  ke() {
    A.modal(
      `<h3>Mouvement de clés</h3><form onsubmit="A.kes(event)">${sel(
        "home",
        "Logement",
        D.homes.map((h) => [h.id, h.name + " — " + who(h.owner)]),
      )}${sel("dir", "Mouvement", [
        ["remise", "Remise des clés (Mata Living les reçoit)"],
        ["retour", "Retour des clés (restituées au propriétaire)"],
      ])}${inp("holder", "Personne concernée", "", "text", "required")}${inp("date", "Date", new Date().toISOString().slice(0, 10), "date", "required")}<label>Note (facultatif)</label><textarea name="note" rows="2"></textarea><br><button class="btn">Enregistrer</button></form>`,
    );
  },
  async kes(e) {
    e.preventDefault();
    let f = fd(e);
    if (!SBM) {
      (D.keyev = D.keyev || []).unshift({
        id: uid(),
        home: f.home,
        dir: f.dir,
        holder: f.holder,
        date: f.date,
        note: f.note,
      });
      save();
      A.modal();
      return render();
    }
    let r = await api("/rest/v1/key_events", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: {
        home_id: f.home,
        direction: f.dir,
        holder: f.holder,
        occurred_on: f.date,
        note: f.note || null,
      },
    });
    if (!r.ok)
      return toast(
        "Erreur : " + ((r.j && r.j.message) || r.s) + (r.s == 404 ? " — lancez etape10.sql" : ""),
      );
    A.modal();
    await loadData();
    toast("Mouvement enregistré");
    render();
  },
  lg(k) {
    S.lg = k;
    if (k) S.v = "";
    render();
    scrollTo(0, 0);
  },
  async ct(e) {
    e.preventDefault();
    let f = fd(e);
    if (!SBM) {
      e.target.reset();
      return toast("Message envoyé");
    }
    let r = await api("/rest/v1/contact_messages", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: {
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone || null,
        body: f.body.trim(),
      },
    });
    if (!r.ok) return toast("Envoi impossible : " + ((r.j && r.j.message) || r.s));
    e.target.reset();
    toast("Message envoyé. Nous vous répondrons rapidement.");
  },
  async mh(id) {
    if (!SBM) {
      let m = D.msgs.find((x) => x.id == id);
      m.handled = true;
      return render();
    }
    let r = await api("/rest/v1/contact_messages?id=eq." + id, {
      m: "PATCH",
      b: { handled: true },
    });
    if (!r.ok) return toast("Erreur " + r.s);
    await loadData();
    render();
  },
  async lsv(e, k) {
    e.preventDefault();
    let v = fd(e).v;
    if (!SBM) {
      (D.legal = D.legal || {})[k] = v;
      return toast("Texte enregistré");
    }
    let r = await api("/rest/v1/settings", {
      m: "POST",
      h: { Prefer: "resolution=merge-duplicates,return=minimal" },
      b: { key: "legal_" + k, value: v },
    });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    (D.legal = D.legal || {})[k] = v;
    toast("Texte enregistré");
  },
  cm(k, id) {
    A.modal(
      `<h3>Demande de modification</h3><p style="font-size:13px;color:var(--mut)">${E(TL(k, id))}</p><form onsubmit="A.cs(event,'${k}','${id}')"><label>Que souhaitez-vous modifier ?</label><textarea name="msg" rows="4" required minlength="3"></textarea><br><button class="btn">Envoyer la demande</button></form>`,
    );
  },
  async cs(e, k, id) {
    e.preventDefault();
    let msg = fd(e).msg.trim(),
      tl = TL(k, id);
    if (!SBM) {
      D.chg.unshift({
        id: uid(),
        owner: S.me.id,
        kind: k,
        tid: id,
        tl,
        msg,
        date: new Date().toISOString().slice(0, 10),
        st: "En attente",
      });
      notify("admin", "Demande de modification : " + tl);
      save();
      A.modal();
      toast("Demande envoyée à Mata Living");
      return render();
    }
    let r = await api("/rest/v1/change_requests", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: { profile_id: S.me.id, kind: k, target_id: id, target_label: tl, message: msg },
    });
    if (!r.ok)
      return toast("Erreur : " + ((r.j && r.j.message) || r.s) + " (avez-vous lancé etape8.sql ?)");
    A.modal();
    await loadData();
    toast("Demande envoyée à Mata Living");
    render();
  },
  co2(id) {
    let x = D.chg.find((y) => y.id == id);
    x.kind == "home"
      ? A.go("homes", x.tid)
      : x.kind == "booking"
        ? A.go("bk", x.tid)
        : A.go("docs");
  },
  cr(id, ok) {
    A.modal(
      `<h3>${ok ? "Marquer comme traitée" : "Refuser la demande"}</h3><form onsubmit="A.crs(event,'${id}',${ok})"><label>Réponse au client (facultatif)</label><textarea name="reply" rows="3"></textarea><br><button class="btn">Valider</button></form>`,
    );
  },
  async crs(e, id, ok) {
    e.preventDefault();
    let reply = fd(e).reply.trim(),
      x = D.chg.find((y) => y.id == id);
    if (!SBM) {
      x.st = ok ? "Traitée" : "Refusée";
      x.reply = reply;
      notify(
        x.owner,
        "Votre demande de modification « " +
          x.tl +
          " » a été " +
          (ok ? "traitée" : "refusée") +
          (reply ? " : " + reply : ""),
      );
      save();
      A.modal();
      return render();
    }
    let r = await api("/rest/v1/change_requests?id=eq." + id, {
      m: "PATCH",
      b: {
        status: ok ? "traitee" : "refusee",
        admin_reply: reply || null,
        processed_at: new Date().toISOString(),
      },
    });
    if (!r.ok) return toast("Erreur " + r.s);
    A.modal();
    await loadData();
    toast("Réponse envoyée au client");
    render();
  },
  ei(id) {
    let v = G("inv", id);
    toast(
      "Une facture émise ne se modifie pas : émettez un avoir sur « " +
        v.label +
        " », puis une nouvelle facture.",
    );
  },
  em(k, id) {
    let h = "";
    if (k == "booking") {
      let b = G("bk", id);
      h =
        sel(
          "home",
          "Logement",
          D.homes.map((x) => [x.id, x.name + " — " + who(x.owner)]),
          b.home,
        ) +
        sel(
          "svc",
          "Prestation",
          D.svc.map((x) => [x.id, x.name]),
          b.svc,
        ) +
        inp("date", "Date", b.date, "date", "required") +
        sel(
          "slot",
          "Créneau",
          ["09:00", "11:00", "14:00", "16:00"].map((x) => [x, x]),
          b.slot,
        ) +
        '<label>Remarques</label><textarea name="notes" rows="2">' +
        E(b.notes || "") +
        "</textarea>";
    } else if (k == "owner") {
      let u = G("users", id);
      h =
        inp("name", "Nom complet", u.name, "text", "required") +
        inp("phone", "Téléphone", u.phone || "") +
        inp("email", "Email de contact", u.email || "", "email");
    } else {
      let u = G("users", id);
      h =
        inp("name", "Nom", u.name, "text", "required") +
        inp("email", "Email", u.email || "", "email") +
        sel(
          "zone",
          "Zone",
          D.zones.map((z) => [z.id, z.name]),
          u.zone,
        );
    }
    A.modal(
      `<h3>Modifier</h3><form onsubmit="A.es(event,'${k}','${id}')">${h}<br><button class="btn">Enregistrer</button></form>`,
    );
  },
  async es(e, k, id) {
    e.preventDefault();
    let f = fd(e),
      r;
    if (k == "booking") {
      if (
        busy(f.date, f.slot, id).length &&
        !confirm("Le créneau du " + f.date + " à " + f.slot + " est déjà occupé. Continuer ?")
      )
        return;
      if (!SBM) {
        Object.assign(G("bk", id), {
          home: f.home,
          svc: f.svc,
          date: f.date,
          slot: f.slot,
          notes: f.notes,
        });
        save();
        A.modal();
        return render();
      }
      r = await api("/rest/v1/bookings?id=eq." + id, {
        m: "PATCH",
        b: {
          home_id: f.home,
          service_id: f.svc,
          date: f.date,
          slot: f.slot,
          notes: f.notes || null,
        },
      });
    } else if (k == "owner") {
      let [a, ...c] = f.name.trim().split(" ");
      if (!SBM) {
        Object.assign(G("users", id), { name: f.name, phone: f.phone, email: f.email });
        save();
        A.modal();
        return render();
      }
      r = await api("/rest/v1/profiles?id=eq." + id, {
        m: "PATCH",
        b: {
          first_name: a,
          last_name: c.join(" "),
          phone: f.phone || null,
          email: f.email || null,
        },
      });
    } else {
      if (!SBM) {
        Object.assign(G("users", id), { name: f.name, email: f.email, zone: f.zone });
        save();
        A.modal();
        return render();
      }
      r = await api("/rest/v1/collaborators?id=eq." + id, {
        m: "PATCH",
        b: { name: f.name, email: f.email || null, zone_id: f.zone || null },
      });
    }
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    A.modal();
    await loadData();
    toast("Modifications enregistrées");
    render();
  },
  async cq(id) {
    let q = G("quotes", id),
      iv = D.inv.filter((i) => i.quote == id);
    if (iv.some((i) => paidOf(i) > 0 || i.st == "Payée"))
      return toast("Annulation impossible : un paiement a déjà été reçu sur la facture liée.");
    if (
      !confirm("Annuler ce devis" + (iv.length ? " et la facture d’acompte associée" : "") + " ?")
    )
      return;
    if (!SBM) {
      q.st = "Annulé";
      iv.forEach((i) => (i.st = "Annulée"));
      notify(q.owner, "Devis annulé : " + q.label);
      save();
      return render();
    }
    let r = await api("/rest/v1/quotes?id=eq." + id, { m: "PATCH", b: { status: "annule" } });
    if (!r.ok)
      return toast("Erreur : " + ((r.j && r.j.message) || r.s) + " (avez-vous lancé etape6.sql ?)");
    if (iv.length)
      await api("/rest/v1/invoices?quote_id=eq." + id, { m: "PATCH", b: { status: "annulee" } });
    await loadData();
    toast("Devis annulé");
    render();
  },
  async dr(e) {
    e.preventDefault();
    if (!confirm("Confirmez-vous votre demande de suppression de compte ?")) return;
    let reason = fd(e).reason || null;
    if (!SBM) {
      (D.delreq = D.delreq || []).push({
        id: uid(),
        owner: S.me.id,
        reason,
        date: new Date().toISOString().slice(0, 10),
        st: "En attente",
      });
      save();
      toast("Demande envoyée");
      return render();
    }
    let r = await api("/rest/v1/deletion_requests", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: { profile_id: S.me.id, reason },
    });
    if (!r.ok)
      return toast(
        r.s == 409 ? "Une demande est déjà en cours." : "Erreur : " + ((r.j && r.j.message) || r.s),
      );
    await loadData();
    toast("Demande envoyée à Mata Living");
    render();
  },
  async dd(id) {
    let r = D.delreq.find((x) => x.id == id);
    if (
      !confirm(
        "Supprimer définitivement le compte de " +
          who(r.owner) +
          " ?\n\nSeront effacés : logements, photos, consignes, codes d’accès, email et téléphone. Sa connexion sera bloquée.\nSeront conservés : devis et factures (obligation légale).\n\nCette action est irréversible.",
      )
    )
      return;
    if (!SBM) {
      let hs = D.homes.filter((h) => h.owner == r.owner).map((h) => h.id);
      D.bk = D.bk.filter((b) => !hs.includes(b.home));
      D.homes = D.homes.filter((h) => h.owner != r.owner);
      (D.gh = D.gh || {})[r.owner] = G("users", r.owner).name + " (compte supprimé)";
      D.users = D.users.filter((u) => u.id != r.owner);
      r.st = "Traitée";
      save();
      return render();
    }
    toast("Suppression en cours…");
    let x = await fn({ action: "delete_account", profile_id: r.owner, request_id: id });
    if (!x.ok) return toast("Erreur : " + ((x.j && (x.j.error || x.j.message)) || x.s));
    await loadData();
    toast("Compte supprimé");
    render();
  },
  async dn(id) {
    let r = D.delreq.find((x) => x.id == id);
    if (!confirm("Refuser cette demande de suppression ?")) return;
    if (!SBM) {
      r.st = "Refusée";
      save();
      return render();
    }
    let x = await api("/rest/v1/deletion_requests?id=eq." + id, {
      m: "PATCH",
      b: { status: "refusee", processed_at: new Date().toISOString() },
    });
    toast(x.ok ? "Demande refusée" : "Erreur " + x.s);
    await loadData();
    render();
  },
  async ssq(f) {
    let r = await api("/rest/v1/quotes", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: { owner_id: f.owner, label: f.label, amount: +f.amt || 0 },
    });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    A.modal();
    await loadData();
    toast("Devis créé");
    render();
  },
  async squ(e, id) {
    let f = fd(e),
      q = G("quotes", id);
    if (q.st != "En attente") return toast("Seul un devis en attente peut être modifié");
    let r = await api("/rest/v1/quotes?id=eq." + id, {
      m: "PATCH",
      b: { label: f.label, amount: +f.amt || 0 },
    });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    A.modal();
    await loadData();
    toast("Devis modifié");
    render();
  },
  async sqa(id, ok) {
    let r = await api("/rest/v1/rpc/respond_quote", { m: "POST", b: { p_id: id, p_accept: !!ok } });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    await loadData();
    toast(ok ? "Devis accepté : facture d’acompte créée" : "Devis refusé");
    render();
  },
  tot() {
    let t = 0;
    document.querySelectorAll("#m .lr").forEach((r) => {
      let i = r.querySelectorAll("input");
      t += (+i[1].value || 0) * (+i[2].value || 0);
    });
    t = Math.round(t * 100) / 100;
    let v = VAT(),
      e = $("#tt");
    if (!e) return;
    setTimeout(() => i18n(e), 0);
    if (!v.on) return (e.textContent = eur(t));
    let ht = v.inc ? Math.round((t / (1 + v.rate / 100)) * 100) / 100 : t,
      tv = Math.round(((ht * v.rate) / 100) * 100) / 100;
    e.innerHTML =
      eur(ht + tv) +
      ` <span style="font-size:12px;color:var(--mut);font-weight:400">TTC — ${eur(ht)} HT + ${eur(tv)} de TVA à ${v.rate} %</span>`;
  },
  addLine() {
    $("#ln").insertAdjacentHTML("beforeend", lineRow({ d: "", q: 1, p: "" }));
    A.tot();
  },
  ed(t, k, o) {
    A.modal(
      `<h3>${t}</h3><form oninput="A.tot()" onsubmit="A.sv(event,'${k}','${o.id || ""}')">${o.owners ? sel("owner", "Client", o.owners) : ""}${inp("label", "Objet", o.label || "", "text", "required")}<label>Détail des prestations</label><div id="ln">${(o.lines && o.lines.length ? o.lines : [{ d: "", q: 1, p: "" }]).map(lineRow).join("")}</div><button type="button" class="btn s l" onclick="A.addLine()">+ Ajouter une ligne</button><label>Notes / détails complémentaires (facultatif)</label><textarea name="note" rows="3">${E(o.note || "")}</textarea>${o.dep ? inp("dep", "Acompte demandé (€, facultatif)", o.depv || "", "number", "min=0 step=0.01") : ""}<p style="margin:12px 0 0">Total : <b id="tt">0,00 €</b></p><br><button class="btn">${o.btn}</button></form>`,
    );
    $("#m .pan").style.maxWidth = "640px";
    A.tot();
  },
  nq() {
    A.ed("Nouveau devis", "q", {
      owners: D.users.filter((u) => u.role == "owner").map((u) => [u.id, u.name]),
      btn: "Créer le devis",
    });
  },
  ni() {
    A.ed("Nouvelle facture", "i", {
      owners: D.users.filter((u) => u.role == "owner").map((u) => [u.id, u.name]),
      dep: 1,
      btn: "Créer la facture",
    });
  },
  eq(id) {
    let q = G("quotes", id);
    if (q.st != "En attente") return toast("Seul un devis en attente peut être modifié");
    A.ed("Modifier le devis", "qe", {
      id,
      label: q.label,
      note: q.note,
      lines: q.lines && q.lines.length ? q.lines : [{ d: q.label, q: 1, p: q.amt }],
      btn: "Enregistrer",
    });
  },
  vw(k, id) {
    let x = G(k, id),
      ls = x.lines && x.lines.length ? x.lines : [{ d: x.label, q: 1, p: x.amt }];
    A.modal(
      `<h3>${E(x.label)}</h3>${tbl(
        ["Désignation", "Qté", "Prix unit.", "Montant"],
        ls.map((l) => [E(l.d), l.q, eur(l.p), eur(l.q * l.p)]),
      )}${x.note ? `<p style="white-space:pre-line;font-size:13px">${E(x.note)}</p>` : ""}${x.vat ? `<p style="font-size:13px;margin-bottom:0">Total HT : ${eur(x.amt)}<br>TVA ${x.vat} % : ${eur(tvaOf(x))}</p>` : ""}<p><b>Total${x.vat ? " TTC" : ""} : ${eur(ttcOf(x))}</b></p>${x.vat ? "" : '<p style="font-size:11px;color:var(--mut);margin-top:-8px">TVA non applicable, art. 293 B du CGI.</p>'}<button class="btn s l" onclick="A.modal()">Fermer</button>`,
    );
    $("#m .pan").style.maxWidth = "640px";
  },
  async sv(e, k, id) {
    e.preventDefault();
    let fm = new FormData(e.target),
      f = Object.fromEntries(fm),
      d = fm.getAll("d"),
      q = fm.getAll("q"),
      pr = fm.getAll("p"),
      lines = d.map((x, i) => ({ d: x.trim(), q: +q[i] || 0, p: +pr[i] || 0 })).filter((l) => l.d),
      brut = Math.round(lines.reduce((a, l) => a + l.q * l.p, 0) * 100) / 100,
      V = VAT(),
      vr =
        k == "qe"
          ? G("quotes", id).vat || 0
          : k == "ie"
            ? G("inv", id).vat || 0
            : V.on
              ? V.rate
              : 0,
      amt = vr && V.inc ? Math.round((brut / (1 + vr / 100)) * 100) / 100 : brut,
      ttc = Math.round(amt * (1 + vr / 100) * 100) / 100,
      dep = +f.dep || 0,
      today = new Date().toISOString().slice(0, 10);
    if (k == "ie") return A.ei(id);
    if (!lines.length) return toast("Ajoutez au moins une ligne de détail");
    if (dep > ttc) return toast("L’acompte dépasse le montant TTC");
    if (!SBM) {
      if (k == "q") {
        D.quotes.push({
          id: uid(),
          owner: f.owner,
          label: f.label,
          amt,
          vat: vr,
          lines,
          note: f.note,
          date: today,
          st: "En attente",
        });
        notify(f.owner, "Nouveau devis : " + f.label);
      } else if (k == "qe") {
        Object.assign(G("quotes", id), { label: f.label, amt, lines, note: f.note });
      } else if (k == "ie") {
        Object.assign(G("inv", id), {
          label: f.label,
          amt,
          dep,
          lines,
          note: f.note,
          st: dep ? "Acompte à régler" : "À régler",
        });
      } else
        D.inv.push({
          id: uid(),
          date: today,
          owner: f.owner,
          label: f.label,
          amt,
          vat: vr,
          dep,
          lines,
          note: f.note,
          st: dep ? "Acompte à régler" : "À régler",
        });
      save();
      A.modal();
      return render();
    }
    let r =
      k == "q"
        ? await api("/rest/v1/quotes", {
            m: "POST",
            h: { Prefer: "return=minimal" },
            b: {
              owner_id: f.owner,
              label: f.label,
              amount: amt,
              lines,
              note: f.note || null,
              vat_rate: vr,
            },
          })
        : k == "ie"
          ? await api("/rest/v1/invoices?id=eq." + id, {
              m: "PATCH",
              b: {
                label: f.label,
                amount: amt,
                deposit: dep,
                status: dep ? "acompte_a_regler" : "a_regler",
                lines,
                note: f.note || null,
              },
            })
          : k == "qe"
            ? await api("/rest/v1/quotes?id=eq." + id, {
                m: "PATCH",
                b: { label: f.label, amount: amt, lines, note: f.note || null },
              })
            : await api("/rest/v1/invoices", {
                m: "POST",
                h: { Prefer: "return=minimal" },
                b: {
                  owner_id: f.owner,
                  label: f.label,
                  amount: amt,
                  deposit: dep,
                  status: dep ? "acompte_a_regler" : "a_regler",
                  lines,
                  note: f.note || null,
                  vat_rate: vr,
                },
              });
    if (!r.ok)
      return toast(
        "Erreur : " +
          ((r.j && r.j.message) || r.s) +
          (r.s == 400 ? " (avez-vous lancé etape5.sql ?)" : ""),
      );
    A.modal();
    await loadData();
    toast(
      k == "i"
        ? "Facture créée"
        : k == "ie"
          ? "Facture modifiée"
          : k == "q"
            ? "Devis créé"
            : "Devis modifié",
    );
    render();
  },
  sbpay(id) {
    if (S.me.role != "admin")
      return toast(
        "Paiement en ligne bientôt disponible : contactez Mata Living pour régler par virement.",
      );
    let v = G("inv", id),
      left = Math.max(0, ttcOf(v) - paidOf(v));
    A.modal(
      `<h3>Enregistrer un paiement</h3><p style="font-size:13px;color:var(--mut)">${E(v.label)} — reste ${eur(left)}</p><form onsubmit="A.sbpy(event,'${id}')">${inp("amt", "Montant reçu (€)", left.toFixed(2), "number", "required min=0.01 step=0.01")}${sel(
        "method",
        "Mode de paiement",
        ["Virement", "Chèque", "Espèces", "Carte"].map((x) => [x, x]),
      )}<br><button class="btn">Enregistrer</button></form>`,
    );
  },
  async sbpy(e, id) {
    let f = fd(e),
      v = G("inv", id),
      amt = +f.amt;
    if (!(amt > 0)) return toast("Montant invalide");
    let left = Math.round((ttcOf(v) - paidOf(v)) * 100) / 100;
    if (amt > left + 0.005)
      return toast("Le montant dépasse le reste à régler (" + eur(left) + ")");
    let r = await api("/rest/v1/payments", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: { invoice_id: id, amount: amt, method: f.method },
    });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    let sum = paidOf(v) + amt,
      ns = invStatus(v, sum),
      u = await api("/rest/v1/invoices?id=eq." + id, { m: "PATCH", b: { status: ns } });
    A.modal();
    await loadData();
    if (!u.ok) {
      render();
      return toast("Paiement enregistré, mais le statut de la facture n’a pas été mis à jour.");
    }
    toast(ns == "payee" ? "Facture soldée" : "Paiement enregistré");
    render();
  },
  async sbs(id, n, own) {
    let r = await api("/rest/v1/bookings?id=eq." + id, { m: "PATCH", b: { status: SDB[n] } });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    await loadData();
    toast("Statut mis à jour");
    own ? A.go("bks") : render();
  },
  async sbb(e) {
    let f = fd(e),
      r = await api("/rest/v1/bookings", {
        m: "POST",
        h: { Prefer: "return=minimal" },
        b: {
          home_id: f.home,
          service_id: f.svc,
          date: f.date,
          slot: f.slot,
          notes: f.notes || null,
        },
      });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    await loadData();
    toast("Demande envoyée, en attente de confirmation");
    A.go("bks");
  },
  async sbrp(e, id) {
    let f = fd(e),
      b = G("bk", id),
      x = $("#ph").files[0],
      r = await api("/rest/v1/bookings?id=eq." + id, { m: "PATCH", b: { report: f.report } });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    if (x) {
      let ext = (x.type.split("/")[1] || "jpg").replace("jpeg", "jpg"),
        pa = G("homes", b.home).owner + "/bookings/" + id + "/" + uid() + uid() + "." + ext;
      if (!(await upl(pa, x))) return toast("Échec de l’envoi de la photo");
      let q = await api("/rest/v1/booking_photos", {
        m: "POST",
        h: { Prefer: "return=minimal" },
        b: { booking_id: id, kind: f.t == "Avant" ? "avant" : "apres", path: pa },
      });
      if (!q.ok) return toast("Erreur photo : " + ((q.j && q.j.message) || q.s));
    }
    await loadData();
    toast("Rapport enregistré");
    render();
  },
  async sbi(e, id) {
    let f = fd(e),
      r = await api("/rest/v1/issues", {
        m: "POST",
        h: { Prefer: "return=minimal" },
        b: { booking_id: id, body: f.t },
      });
    toast(r.ok ? "Problème signalé" : "Erreur " + r.s);
    if (r.ok) {
      e.target.reset();
      await loadData();
    }
  },
  async sbk(f) {
    let r = await api("/rest/v1/collaborators", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: { name: f.name, email: f.email || null, zone_id: f.zone || null },
    });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    A.modal();
    await loadData();
    render();
  },
  async sbh(w) {
    toast("Enregistrement…");
    let own = w.owner || S.me.id,
      paths = [...(w.pp || [])];
    for (let d of (w.photos || []).filter((x) => String(x).startsWith("data:"))) {
      let b = await (await fetch(d)).blob(),
        ext = (b.type.split("/")[1] || "jpg").replace("jpeg", "jpg"),
        pa = own + "/homes/" + uid() + uid() + "." + ext;
      if (await upl(pa, b)) paths.push(pa);
      else return toast("Échec de l’envoi d’une photo");
    }
    let row = {
      name: w.name,
      address: w.address,
      zone_id: w.zone || null,
      type: w.type,
      surface: +w.surface || null,
      rooms: +w.rooms || null,
      bedrooms: +w.beds || null,
      equipment: w.equip || null,
      key_mode: w.keys || null,
      access_code: w.code || null,
      instructions: w.instr || null,
      notes: w.notes || null,
      emergency_contact: w.emerg || null,
      photos: paths,
    };
    let r = w.id
      ? await api("/rest/v1/homes?id=eq." + w.id, { m: "PATCH", b: row })
      : await api("/rest/v1/homes", {
          m: "POST",
          h: { Prefer: "return=minimal" },
          b: { ...row, owner_id: S.me.id },
        });
    if (!r.ok) return toast("Erreur : " + ((r.j && (r.j.message || r.j.error)) || r.s));
    await loadData();
    toast("Logement enregistré");
    A.go("homes");
  },
  async sbl(e, p) {
    e = e.trim();
    let em = e.includes("@") ? e : e.toLowerCase() + "@acces.mata-living.invalid",
      r = await api("/auth/v1/token?grant_type=password", {
        m: "POST",
        b: { email: em, password: p },
        nr: 1,
      });
    if (!r.ok || !r.j.access_token)
      return toast("Identifiant ou mot de passe incorrect (ou demande pas encore validée).");
    T.a = r.j.access_token;
    T.r = r.j.refresh_token;
    T.uid = r.j.user.id;
    LS.s("mataRT", T.r);
    if (!(await loadMe())) return;
    S.v = "dash";
    A.modal();
    render();
    if (S.me.temp) A.chg();
  },
  async sbr(f) {
    let r = await api("/rest/v1/account_requests", {
      m: "POST",
      h: { Prefer: "return=minimal" },
      b: {
        first_name: f.first.trim(),
        last_name: f.last.trim(),
        email: f.email.trim(),
        phone: f.phone.trim(),
        plan_id: f.plan || null,
      },
    });
    if (r.ok) {
      A.modal();
      toast("Demande envoyée. Mata Living vous recontactera après validation.");
    } else
      toast(
        r.s == 409
          ? "Une demande est déjà en attente pour cet email."
          : "Envoi impossible : " + ((r.j && r.j.message) || r.s),
      );
  },
  async sbq(id, ok) {
    if (!ok) {
      let r = await api("/rest/v1/account_requests?id=eq." + id, {
        m: "PATCH",
        b: { status: "refusee", processed_at: new Date().toISOString() },
      });
      toast(r.ok ? "Demande refusée" : "Erreur " + r.s);
      await loadData();
      return render();
    }
    let pl = $("#pl" + id).value;
    toast("Création du compte…");
    let r = await fn({ action: "approve", request_id: id, plan_id: pl });
    if (!r.ok) return toast("Erreur : " + ((r.j && (r.j.error || r.j.message)) || r.s));
    await loadData();
    A.accSB(r.j, "Compte créé");
  },
  async sbn(id) {
    if (
      !confirm("Générer un nouveau code provisoire ? L’ancien mot de passe ne fonctionnera plus.")
    )
      return;
    let r = await fn({ action: "reset", profile_id: id });
    if (!r.ok) return toast("Erreur : " + ((r.j && (r.j.error || r.j.message)) || r.s));
    A.accSB(r.j, "Nouveau code généré");
  },
  accSB(j, t) {
    window.__acc = j.body;
    A.modal(
      `<h3 class="ser" style="font-size:28px">${t}</h3><p>Identifiant : <b>${E(j.ident)}</b><br>Code provisoire : <b>${E(j.code)}</b></p><div class="tag ${j.emailSent ? "ok" : "no"}" style="margin-bottom:8px">${j.emailSent ? "✓ Email envoyé à " + E(j.email) : "✗ Email non envoyé (" + E(j.emailError || "service d’envoi non configuré") + ") — transmettez ces accès au client"}</div><label>Objet</label><input readonly value="${E(j.subject)}"><label>Email rédigé</label><textarea readonly rows="10">${E(j.body)}</textarea><div class="row" style="margin-top:10px"><button class="btn s" onclick="navigator.clipboard&&navigator.clipboard.writeText(window.__acc).then(()=>toast('Copié'),()=>toast('Copie impossible'))">Copier</button><a class="btn s g" style="text-decoration:none" href="mailto:${E(j.email)}?subject=${encodeURIComponent(j.subject)}&body=${encodeURIComponent(j.body)}">Ouvrir dans ma messagerie</a><button class="btn s l" onclick="A.modal();render()">Fermer</button></div>`,
    );
  },
  async sbc(pw) {
    let r = await api("/auth/v1/user", { m: "PUT", b: { password: pw } });
    if (!r.ok) return toast("Erreur : " + ((r.j && (r.j.msg || r.j.message)) || r.s));
    await api("/rest/v1/profiles?id=eq." + S.me.id, {
      m: "PATCH",
      b: { must_change_password: false },
    });
    S.me.temp = false;
    A.modal();
    toast("Mot de passe enregistré");
  },
  async sbp(f) {
    if (f.pw && f.pw.length < 8) return toast("Mot de passe : 8 caractères minimum");
    let [a, ...b] = f.name.trim().split(" ");
    let r = await api("/rest/v1/profiles?id=eq." + S.me.id, {
      m: "PATCH",
      b: { first_name: a, last_name: b.join(" "), phone: f.phone },
    });
    if (!r.ok) return toast("Erreur : " + ((r.j && r.j.message) || r.s));
    S.me.name = f.name.trim();
    S.me.phone = f.phone;
    if (f.pw) {
      let q = await api("/auth/v1/user", { m: "PUT", b: { password: f.pw } });
      if (!q.ok)
        return toast(
          "Profil enregistré, mais le mot de passe n’a pas été changé : " +
            ((q.j && (q.j.msg || q.j.message)) || q.s),
        );
    }
    toast("Profil enregistré");
  },
});

// =============================================================================
// DÉMARRAGE : langue, animations, affichage de la page
// =============================================================================
S.lang = (() => {
  try {
    return localStorage.getItem("mataLang") || "fr";
  } catch (e) {
    return "fr";
  }
})();
let _io = null,
  _ih = null,
  _sc = null,
  _raf = 0;
// Ouverture : le logo s'affiche en grand, puis rejoint sa place dans l'en-tête.
// Une seule fois par session, jamais si le visiteur a demandé moins d'animations.
function intro() {
  let o = $("#intro");
  if (!o) return;
  let skip = () => {
    o.classList.add("gone");
    document.body.classList.remove("introing");
  };
  let seen = (() => {
    try {
      return sessionStorage.getItem("mataIntro");
    } catch (e) {
      return 1;
    }
  })();
  if (seen || matchMedia("(prefers-reduced-motion:reduce)").matches || !$(".top .brand .mk"))
    return skip();
  try {
    sessionStorage.setItem("mataIntro", "1");
  } catch (e) {}
  document.body.classList.add("introing");
  requestAnimationFrame(() => o.classList.add("go"));
  setTimeout(() => {
    let m = $("#intro .im"),
      t = $(".top .brand .mk");
    if (!m || !t) return skip();
    o.classList.add("lift");
    let a = m.getBoundingClientRect(),
      b = t.getBoundingClientRect(),
      sc = b.height / a.height;
    m.animate(
      [
        { transform: "none" },
        {
          transform: `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px,${b.top + b.height / 2 - (a.top + a.height / 2)}px) scale(${sc})`,
        },
      ],
      { duration: 820, easing: "cubic-bezier(.68,0,.22,1)", fill: "forwards" },
    );
    setTimeout(() => o.classList.add("fade"), 180);
    setTimeout(() => {
      m.style.opacity = "0";
      m.style.transition = "opacity .22s ease";
      document.body.classList.remove("introing");
    }, 660);
    setTimeout(skip, 950);
  }, 1150);
}
function anim() {
  if (_sc) {
    removeEventListener("scroll", _sc);
    _sc = null;
  }
  if (_io) {
    _io.disconnect();
    _io = null;
  }
  if (_ih) {
    _ih.disconnect();
    _ih = null;
  }
  let bar = $("#prog");
  if (bar) bar.style.width = "0";
  let th = $("#thread");
  if (th) {
    th.innerHTML = "";
    th.classList.remove("on");
  }
  if (!(S.lg || !S.me)) return;
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  // apparition au défilement, en cascade dans chaque groupe
  let cib = [...document.querySelectorAll(".sec > *")]
    .filter((e) => !e.classList.contains("cards"))
    .concat([...document.querySelectorAll(".cards > .card, .foot > *")]);
  cib.forEach((e) => e.classList.add("rv"));
  _io = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        let el = e.target,
          i = [...el.parentNode.children].indexOf(el);
        el.style.transitionDelay = Math.min(i, 6) * 70 + "ms";
        el.classList.add("in");
        _io.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
  );
  cib.forEach((e) => _io.observe(e));
  // barre de progression, en-tête qui se resserre, léger parallaxe sur le logo
  // titres découpés mot à mot, révélés en cascade, avec leur propre déclencheur
  let hs = $$(".sec h2, .pin h2, .hero h1");
  hs.forEach((h) => {
    h.innerHTML = h.innerHTML.replace(
      /(^|>)([^<]+)/g,
      (m, a, txt) =>
        a +
        txt
          .split(/(\s+)/)
          .map((w) => (/^\s+$/.test(w) ? w : w ? `<span class="wd">${w}</span>` : ""))
          .join(""),
    );
    $$(".wd", h).forEach((w, i) => (w.style.transitionDelay = Math.min(i, 10) * 55 + "ms"));
  });
  _ih = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("wdgo");
          _ih.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
  );
  hs.forEach((h) => {
    if (h.closest(".hero")) h.classList.add("wdgo");
    else _ih.observe(h);
  });
  // les cartes suivent légèrement la souris
  if (matchMedia("(hover:hover) and (min-width:900px)").matches)
    $$(".sec .cards > .card").forEach((c) => {
      c.classList.add("tilt");
      c.onpointermove = (e) => {
        let r = c.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-5px)`;
      };
      c.onpointerleave = () => (c.style.transform = "");
    });
  // fil conducteur : un repère par section, relié au suivant
  let secs = [];
  if (th) {
    secs = [
      ["pres", "Présentation"],
      ["conf", "Garanties"],
      ["presta", "Prestations"],
      ["fonc", "Fonctionnement"],
      ["form", "Formules"],
      ["contact", "Contact"],
    ]
      .map(([id, lab]) => {
        let el = document.getElementById(id);
        if (!el) return null;
        let a = document.createElement("a");
        a.href = "#" + id;
        a.innerHTML = "<span>" + lab + "</span>";
        th.appendChild(a);
        return { el, a };
      })
      .filter(Boolean);
    if (secs.length) setTimeout(() => th.classList.add("on"), 400);
  }
  let top = $(".top"),
    vis = $(".vis img"),
    pin = $(".pin"),
    fill = $(".track i"),
    steps = $$(".flow .card");
  let run = () => {
    _raf = 0;
    let y = scrollY,
      h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
    if (top) top.classList.toggle("cond", y > 60);
    if (vis) {
      let r = vis.parentNode.getBoundingClientRect();
      vis.style.transform =
        "translate(-50%,-50%) translateY(" +
        (-((r.top + r.height / 2 - innerHeight / 2) / innerHeight) * 20).toFixed(1) +
        "px)";
    }
    if (pin && steps.length) {
      let r = pin.getBoundingClientRect(),
        span = r.height - innerHeight,
        p = span > 8 ? Math.min(1, Math.max(0, -r.top / span)) : 1,
        act = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999));
      if (fill)
        fill.style.width = (span > 8 ? Math.round(((act + 1) / steps.length) * 100) : 100) + "%";
      steps.forEach((c, i) => c.classList.toggle("on", span > 8 ? i <= act : true));
    }
    if (secs.length) {
      let mid = innerHeight * 0.42,
        cur = -1;
      secs.forEach((x, i) => {
        if (x.el.getBoundingClientRect().top <= mid) cur = i;
      });
      secs.forEach((x, i) => {
        x.a.classList.toggle("act", i == cur);
        x.a.classList.toggle("done", i < cur);
      });
    }
  };
  _sc = () => {
    if (!_raf) _raf = requestAnimationFrame(run);
  };
  addEventListener("scroll", _sc, { passive: true });
  run();
}
let _page = "";
function paint() {
  $("#root").innerHTML = S.lg || !S.me ? pub() : app();
  i18n();
  anim();
  if ($("#np")) A.pick($("#np").value);
}
function render() {
  let key = S.lg ? "lg:" + S.lg : S.me ? "app:" + (S.v || "") : "pub",
    turn = _page && _page.split(":")[0] != key.split(":")[0],
    calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
  _page = key;
  if (!turn || calme) {
    paint();
    return scrollTo(0, 0);
  }
  if (document.startViewTransition) {
    document.startViewTransition(() => {
      paint();
      scrollTo(0, 0);
    });
    return;
  }
  let r = $("#root");
  r.classList.remove("turn");
  paint();
  scrollTo(0, 0);
  void r.offsetWidth;
  r.classList.add("turn");
}
SBM ? boot() : render();
intro();

(function () {
  let L = [],
    i = 0;
  const lb = document.createElement("div");
  lb.id = "lb";
  lb.innerHTML =
    '<button class="x" aria-label="Fermer">✕</button><button class="p" aria-label="Précédent">‹</button><img alt=""><button class="n" aria-label="Suivant">›</button><div class="c"></div>';
  document.body.appendChild(lb);
  const im = lb.querySelector("img"),
    c = lb.querySelector(".c"),
    show = () => {
      im.src = L[i].src;
      c.textContent = (L[i].title ? L[i].title + " · " : "") + (i + 1) + " / " + L.length;
      lb.classList.toggle("one", L.length < 2);
    },
    close = () => lb.classList.remove("on"),
    go = (d) => {
      i = (i + d + L.length) % L.length;
      show();
    };
  document.addEventListener("click", (e) => {
    let t = e.target;
    if (t.matches && t.matches(".ph img")) {
      L = [...t.parentElement.querySelectorAll("img")];
      i = L.indexOf(t);
      show();
      lb.classList.add("on");
    } else if (t === lb || t.classList.contains("x")) close();
    else if (t.classList.contains("p")) go(-1);
    else if (t.classList.contains("n")) go(1);
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("on")) return;
    if (e.key == "Escape") close();
    if (e.key == "ArrowLeft") go(-1);
    if (e.key == "ArrowRight") go(1);
  });
  let sx = 0;
  lb.addEventListener(
    "touchstart",
    (e) => {
      sx = e.touches[0].clientX;
    },
    { passive: true },
  );
  lb.addEventListener("touchend", (e) => {
    let d = e.changedTouches[0].clientX - sx;
    if (Math.abs(d) > 50 && L.length > 1) go(d < 0 ? 1 : -1);
  });
})();
