/* ============================================================
   OUTILS COMMUNS
   ============================================================ */

// Met un texte en minuscules, sans accents ni ponctuation
function normaliser(texte) {
  return texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// Même chose, sans espaces : "Dani Alves" devient "danialves"
function cle(texte) {
  return normaliser(texte).replace(/ /g, "");
}

// Nombre de fautes entre deux mots (pour tolérer une faute de frappe)
function distance(a, b) {
  let precedent = [];
  for (let j = 0; j <= b.length; j++) precedent[j] = j;
  for (let i = 1; i <= a.length; i++) {
    const courant = [i];
    for (let j = 1; j <= b.length; j++) {
      courant[j] = Math.min(
        precedent[j] + 1,
        courant[j - 1] + 1,
        precedent[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    precedent = courant;
  }
  return precedent[b.length];
}

// Vérifie si la saisie correspond à une des réponses acceptées
function correspond(saisie, reponses, tolerant) {
  const s = cle(saisie);
  if (!s) return false;
  return reponses.some(function (r) {
    if (s === r) return true;
    return tolerant && r.length >= 6 && Math.abs(s.length - r.length) <= 1 && distance(s, r) <= 1;
  });
}

// Réponses acceptées pour un joueur : nom complet, nom de famille, + extras
function reponsesPour(nom, extras) {
  const mots = normaliser(nom).split(" ");
  const liste = [cle(nom), mots[mots.length - 1]];
  (extras || []).forEach(function (e) { liste.push(cle(e)); });
  return Array.from(new Set(liste));
}

function nomCourt(nom) {
  const mots = nom.split(" ");
  return mots[mots.length - 1];
}

function formaterTemps(secondes) {
  const m = Math.floor(secondes / 60);
  const s = secondes % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function melanger(tableau) {
  const t = tableau.slice();
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = t[i];
    t[i] = t[j];
    t[j] = temp;
  }
  return t;
}

function personne(nom, groupe, extras) {
  return { nom: nom, groupe: groupe, cles: reponsesPour(nom, extras) };
}

function club(nom, groupe, alias) {
  const liste = [cle(nom)].concat((alias || []).map(cle));
  return { nom: nom, groupe: groupe, cles: Array.from(new Set(liste)) };
}

/* ============================================================
   DONNÉES DU JEU 1 : CITEZ-LES TOUS
   Pour ajouter un thème : copiez un bloc et changez les noms.
   ============================================================ */
const G_BO_1 = "Premier sacre entre 2000 et 2009";
const G_BO_2 = "Premier sacre depuis 2010";

const THEMES = [
  {
    id: "ballon-dor",
    titre: "Ballon d'Or depuis 2000",
    consigne: "Citez tous les joueurs qui ont remporté le Ballon d'Or entre 2000 et 2025. Attention : deux Ronaldo se cachent dans la liste.",
    duree: 180,
    niveau: "Moyen",
    items: [
      personne("Luis Figo", G_BO_1),
      personne("Michael Owen", G_BO_1),
      personne("Ronaldo Nazário", G_BO_1, ["Ronaldo", "R9"]),
      personne("Pavel Nedvěd", G_BO_1),
      personne("Andriy Shevchenko", G_BO_1, ["Chevtchenko"]),
      personne("Ronaldinho", G_BO_1),
      personne("Fabio Cannavaro", G_BO_1),
      personne("Kaká", G_BO_1),
      personne("Cristiano Ronaldo", G_BO_1, ["CR7"]),
      personne("Lionel Messi", G_BO_1),
      personne("Luka Modrić", G_BO_2),
      personne("Karim Benzema", G_BO_2),
      personne("Rodri", G_BO_2),
      personne("Ousmane Dembélé", G_BO_2)
    ]
  },
  {
    id: "ldc-clubs",
    titre: "Vainqueurs de la Ligue des champions",
    consigne: "Citez les 11 clubs différents qui ont gagné la Ligue des champions entre 2000 et 2025.",
    duree: 120,
    niveau: "Facile",
    items: [
      club("Real Madrid", "Espagne", ["Real"]),
      club("FC Barcelone", "Espagne", ["Barcelone", "Barca", "Barcelona"]),
      club("Bayern Munich", "Allemagne", ["Bayern", "Bayern Munchen"]),
      club("AC Milan", "Italie", ["Milan"]),
      club("Inter Milan", "Italie", ["Inter", "Internazionale"]),
      club("FC Porto", "Portugal", ["Porto"]),
      club("Liverpool", "Angleterre"),
      club("Manchester United", "Angleterre", ["Man United", "Man Utd", "United"]),
      club("Chelsea", "Angleterre"),
      club("Manchester City", "Angleterre", ["Man City", "City"]),
      club("Paris Saint-Germain", "France", ["PSG", "Paris", "Paris SG"])
    ]
  },
  {
    id: "france-2018",
    titre: "France championne du monde 2018",
    consigne: "Citez les 23 joueurs du groupe de l'équipe de France sacrée en Russie.",
    duree: 300,
    niveau: "Moyen",
    items: [
      personne("Hugo Lloris", "Gardiens"),
      personne("Steve Mandanda", "Gardiens"),
      personne("Alphonse Areola", "Gardiens"),
      personne("Benjamin Pavard", "Défenseurs"),
      personne("Raphaël Varane", "Défenseurs"),
      personne("Samuel Umtiti", "Défenseurs"),
      personne("Lucas Hernandez", "Défenseurs"),
      personne("Presnel Kimpembe", "Défenseurs"),
      personne("Djibril Sidibé", "Défenseurs"),
      personne("Adil Rami", "Défenseurs"),
      personne("Benjamin Mendy", "Défenseurs"),
      personne("N'Golo Kanté", "Milieux"),
      personne("Paul Pogba", "Milieux"),
      personne("Blaise Matuidi", "Milieux"),
      personne("Corentin Tolisso", "Milieux"),
      personne("Steven Nzonzi", "Milieux"),
      personne("Thomas Lemar", "Milieux"),
      personne("Kylian Mbappé", "Attaquants"),
      personne("Antoine Griezmann", "Attaquants"),
      personne("Olivier Giroud", "Attaquants"),
      personne("Ousmane Dembélé", "Attaquants"),
      personne("Nabil Fekir", "Attaquants"),
      personne("Florian Thauvin", "Attaquants")
    ]
  },
  {
    id: "france-1998",
    titre: "France championne du monde 1998",
    consigne: "Citez les 22 joueurs du groupe de l'équipe de France sacrée à domicile.",
    duree: 300,
    niveau: "Difficile",
    items: [
      personne("Fabien Barthez", "Gardiens"),
      personne("Bernard Lama", "Gardiens"),
      personne("Lionel Charbonnier", "Gardiens"),
      personne("Laurent Blanc", "Défenseurs"),
      personne("Vincent Candela", "Défenseurs"),
      personne("Marcel Desailly", "Défenseurs"),
      personne("Frank Leboeuf", "Défenseurs"),
      personne("Bixente Lizarazu", "Défenseurs"),
      personne("Lilian Thuram", "Défenseurs"),
      personne("Christian Karembeu", "Milieux"),
      personne("Didier Deschamps", "Milieux"),
      personne("Youri Djorkaeff", "Milieux"),
      personne("Emmanuel Petit", "Milieux"),
      personne("Patrick Vieira", "Milieux"),
      personne("Zinedine Zidane", "Milieux", ["Zizou"]),
      personne("Alain Boghossian", "Milieux"),
      personne("Robert Pirès", "Milieux"),
      personne("Bernard Diomède", "Milieux"),
      personne("Stéphane Guivarc'h", "Attaquants"),
      personne("Thierry Henry", "Attaquants"),
      personne("Christophe Dugarry", "Attaquants"),
      personne("David Trezeguet", "Attaquants")
    ]
  }
];

/* ============================================================
   ONGLETS : Citez-les tous / Compos
   ============================================================ */
const ongletCiter = document.getElementById("onglet-citer");
const ongletCompo = document.getElementById("onglet-compo");
const panneauCiter = document.getElementById("panneau-citer");
const panneauCompo = document.getElementById("panneau-compo");

function afficherOnglet(nom) {
  const citer = nom === "citer";
  ongletCiter.setAttribute("aria-selected", citer ? "true" : "false");
  ongletCompo.setAttribute("aria-selected", citer ? "false" : "true");
  panneauCiter.hidden = !citer;
  panneauCompo.hidden = citer;
}

ongletCiter.addEventListener("click", function () { afficherOnglet("citer"); });
ongletCompo.addEventListener("click", function () { afficherOnglet("compo"); });

/* ============================================================
   JEU 1 : CITEZ-LES TOUS
   ============================================================ */
const menuCiter = document.getElementById("menu-citer");
const choixThemes = document.getElementById("choix-themes");
const jeuCiter = document.getElementById("jeu-citer");
const citerTitre = document.getElementById("citer-titre");
const citerConsigne = document.getElementById("citer-consigne");
const citerScore = document.getElementById("citer-score");
const citerChrono = document.getElementById("citer-chrono");
const citerSaisie = document.getElementById("citer-saisie");
const citerDemarrer = document.getElementById("citer-demarrer");
const citerMessage = document.getElementById("citer-message");
const citerGrille = document.getElementById("citer-grille");
const citerAbandon = document.getElementById("citer-abandon");
const citerRejouer = document.getElementById("citer-rejouer");
const citerRetour = document.getElementById("citer-retour");

let theme = null;
let trouves = new Set();
let cases = new Map();
let enCours = false;
let finTemps = 0;
let minuteur = null;
let attente = null;

// ----- Records (gardés dans le navigateur de chaque joueur) -----
function lireRecords() {
  try {
    return JSON.parse(localStorage.getItem("footcom-records") || "{}");
  } catch (e) {
    return {};
  }
}

function ecrireRecord(id, score) {
  try {
    const records = lireRecords();
    if (!records[id] || score > records[id]) {
      records[id] = score;
      localStorage.setItem("footcom-records", JSON.stringify(records));
    }
  } catch (e) {
    // stockage indisponible : on ignore
  }
}

// ----- Menu des thèmes -----
function afficherMenuThemes() {
  const records = lireRecords();
  choixThemes.innerHTML = "";
  THEMES.forEach(function (t) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "carte-choix";

    const titre = document.createElement("span");
    titre.className = "titre";
    titre.textContent = t.titre;

    const infos = document.createElement("span");
    infos.className = "infos-carte";
    infos.textContent = t.items.length + " réponses · " + formaterTemps(t.duree) + " · " + t.niveau;

    bouton.appendChild(titre);
    bouton.appendChild(infos);

    if (records[t.id] !== undefined) {
      const record = document.createElement("span");
      record.className = "record";
      record.textContent = "Record : " + records[t.id] + " / " + t.items.length;
      bouton.appendChild(record);
    }

    bouton.addEventListener("click", function () { ouvrirTheme(t); });
    choixThemes.appendChild(bouton);
  });
}

// ----- Ouverture d'un thème (avant le chrono) -----
function ouvrirTheme(t) {
  arreterMinuteur();
  theme = t;
  trouves = new Set();
  enCours = false;

  menuCiter.hidden = true;
  jeuCiter.hidden = false;

  citerTitre.textContent = t.titre;
  citerConsigne.textContent = t.consigne;
  citerScore.textContent = "0 / " + t.items.length;
  citerChrono.textContent = formaterTemps(t.duree);
  citerChrono.classList.remove("urgence");
  citerSaisie.value = "";
  citerSaisie.disabled = true;
  citerMessage.textContent = "Lisez la consigne, puis lancez le chrono.";

  citerDemarrer.hidden = false;
  citerAbandon.hidden = true;
  citerRejouer.hidden = true;

  afficherGrille();
}

function afficherGrille() {
  citerGrille.innerHTML = "";
  cases = new Map();
  const groupes = [];

  theme.items.forEach(function (item) {
    let g = groupes.find(function (x) { return x.nom === item.groupe; });
    if (!g) {
      g = { nom: item.groupe, items: [] };
      groupes.push(g);
    }
    g.items.push(item);
  });

  groupes.forEach(function (g) {
    const bloc = document.createElement("div");
    bloc.className = "groupe";

    const titre = document.createElement("h3");
    titre.textContent = g.nom + " (" + g.items.length + ")";

    const liste = document.createElement("ul");
    liste.className = "cases";

    g.items.forEach(function (item) {
      const li = document.createElement("li");
      li.className = "case vide";
      li.textContent = "?";
      cases.set(item, li);
      liste.appendChild(li);
    });

    bloc.appendChild(titre);
    bloc.appendChild(liste);
    citerGrille.appendChild(bloc);
  });
}

// ----- Chrono -----
function demarrer() {
  enCours = true;
  finTemps = Date.now() + theme.duree * 1000;
  citerSaisie.disabled = false;
  citerSaisie.focus();
  citerDemarrer.hidden = true;
  citerAbandon.hidden = false;
  citerMessage.textContent = "C'est parti ! Tapez un nom.";
  minuteur = setInterval(tick, 250);
  tick();
}

function tick() {
  const reste = Math.max(0, Math.ceil((finTemps - Date.now()) / 1000));
  citerChrono.textContent = formaterTemps(reste);
  citerChrono.classList.toggle("urgence", reste <= 30);
  if (reste === 0) terminer("temps");
}

function arreterMinuteur() {
  clearInterval(minuteur);
  clearTimeout(attente);
  minuteur = null;
}

// ----- Recherche d'un joueur dans la liste -----
function trouverItem(texte, tolerant) {
  let item = theme.items.find(function (i) {
    return !trouves.has(i) && correspond(texte, i.cles, false);
  });
  if (!item && tolerant) {
    item = theme.items.find(function (i) {
      return !trouves.has(i) && correspond(texte, i.cles, true);
    });
  }
  return item;
}

function dejaTrouve(texte) {
  return theme.items.find(function (i) {
    return trouves.has(i) && correspond(texte, i.cles, false);
  });
}

function valider(item) {
  trouves.add(item);
  citerSaisie.value = "";
  const li = cases.get(item);
  li.textContent = item.nom;
  li.className = "case trouve";
  citerScore.textContent = trouves.size + " / " + theme.items.length;
  citerMessage.textContent = "Bravo : " + item.nom;
  if (trouves.size === theme.items.length) terminer("complet");
}

// Validation automatique pendant la frappe
citerSaisie.addEventListener("input", function () {
  clearTimeout(attente);
  if (!enCours) return;
  const texte = citerSaisie.value;
  const s = cle(texte);
  if (!s) return;

  const item = trouverItem(texte, false);
  if (!item) return;

  // Si le texte peut encore devenir un nom plus long (ex : "inter" puis "inter milan"),
  // on attend un instant avant de valider.
  const peutAllongerr = theme.items.some(function (i) {
    return !trouves.has(i) && i.cles.some(function (c) {
      return c.length > s.length && c.indexOf(s) === 0;
    });
  });

  if (peutAllongerr) {
    attente = setTimeout(function () {
      const it = trouverItem(citerSaisie.value, false);
      if (it && enCours) valider(it);
    }, 700);
  } else {
    valider(item);
  }
});

// Touche Entrée : validation avec tolérance aux fautes de frappe
citerSaisie.addEventListener("keydown", function (evenement) {
  if (evenement.key !== "Enter" || !enCours) return;
  evenement.preventDefault();
  clearTimeout(attente);

  const texte = citerSaisie.value;
  if (!cle(texte)) return;

  const item = trouverItem(texte, true);
  if (item) {
    valider(item);
  } else if (dejaTrouve(texte)) {
    citerMessage.textContent = "Déjà trouvé !";
    citerSaisie.select();
  } else {
    citerMessage.textContent = "Pas dans la liste. Essayez encore.";
    citerSaisie.select();
  }
});

// ----- Fin de partie -----
function terminer(raison) {
  if (!enCours) return;
  enCours = false;
  arreterMinuteur();

  const tempsPris = Math.min(theme.duree, Math.max(0, Math.round(theme.duree - (finTemps - Date.now()) / 1000)));
  const total = theme.items.length;
  const score = trouves.size;

  citerSaisie.disabled = true;
  citerAbandon.hidden = true;
  citerRejouer.hidden = false;

  // Affiche les réponses manquantes en rouge
  theme.items.forEach(function (item) {
    if (!trouves.has(item)) {
      const li = cases.get(item);
      li.textContent = item.nom;
      li.className = "case manque";
    }
  });

  ecrireRecord(theme.id, score);

  let texte;
  if (raison === "complet") {
    texte = "Parfait ! Les " + total + " réponses en " + formaterTemps(tempsPris) + ".";
  } else {
    const part = score / total;
    let appreciation = "Il faut s'entraîner, retentez.";
    if (part >= 0.7) appreciation = "Très belle performance !";
    else if (part >= 0.4) appreciation = "Pas mal, vous avez les bases.";
    texte = (raison === "temps" ? "Temps écoulé. " : "Partie terminée. ") + score + " / " + total + ". " + appreciation + " En rouge : les réponses manquées.";
  }
  citerMessage.textContent = texte;
}

citerDemarrer.addEventListener("click", demarrer);
citerAbandon.addEventListener("click", function () { terminer("abandon"); });
citerRejouer.addEventListener("click", function () {
  ouvrirTheme(theme);
  demarrer();
});
citerRetour.addEventListener("click", function () {
  arreterMinuteur();
  enCours = false;
  jeuCiter.hidden = true;
  menuCiter.hidden = false;
  afficherMenuThemes();
});

/* ============================================================
   JEU 2 : COMPOS À COMPLÉTER
   Chaque ligne va du gardien (en bas) jusqu'aux attaquants (en haut),
   et de gauche à droite sur l'écran.
   Format d'un joueur : ["Nom complet", "Poste"]
   ============================================================ */
const POSTES = {
  G: "Gardien",
  DG: "Défenseur gauche",
  DC: "Défenseur central",
  DD: "Défenseur droit",
  MDef: "Milieu défensif",
  MG: "Milieu gauche",
  MC: "Milieu central",
  MD: "Milieu droit",
  MO: "Milieu offensif",
  AG: "Ailier gauche",
  AD: "Ailier droit",
  AC: "Attaquant",
  BU: "Buteur"
};

const COMPOS = [
  {
    id: "fra-cro-2018",
    titre: "France – Croatie",
    detail: "Finale de la Coupe du monde 2018 · 4-2 · 4-2-3-1",
    lignes: [
      [["Hugo Lloris", "G"]],
      [["Lucas Hernandez", "DG"], ["Samuel Umtiti", "DC"], ["Raphaël Varane", "DC"], ["Benjamin Pavard", "DD"]],
      [["N'Golo Kanté", "MDef"], ["Paul Pogba", "MDef"]],
      [["Blaise Matuidi", "MG"], ["Antoine Griezmann", "MO"], ["Kylian Mbappé", "MD"]],
      [["Olivier Giroud", "BU"]]
    ]
  },
  {
    id: "fra-bre-1998",
    titre: "France – Brésil",
    detail: "Finale de la Coupe du monde 1998 · 3-0 · 4-2-3-1",
    lignes: [
      [["Fabien Barthez", "G"]],
      [["Bixente Lizarazu", "DG"], ["Frank Leboeuf", "DC"], ["Marcel Desailly", "DC"], ["Lilian Thuram", "DD"]],
      [["Emmanuel Petit", "MDef"], ["Didier Deschamps", "MDef"]],
      [["Youri Djorkaeff", "MG"], ["Zinedine Zidane", "MO"], ["Christian Karembeu", "MD"]],
      [["Stéphane Guivarc'h", "BU"]]
    ]
  },
  {
    id: "bar-man-2011",
    titre: "FC Barcelone – Manchester United",
    detail: "Finale de la Ligue des champions 2011 · 3-1 · 4-3-3",
    lignes: [
      [["Víctor Valdés", "G"]],
      [["Éric Abidal", "DG"], ["Gerard Piqué", "DC"], ["Javier Mascherano", "DC"], ["Dani Alves", "DD"]],
      [["Andrés Iniesta", "MC"], ["Sergio Busquets", "MDef"], ["Xavi", "MC"]],
      [["David Villa", "AG"], ["Lionel Messi", "AC"], ["Pedro", "AD"]]
    ]
  },
  {
    id: "ita-fra-2006",
    titre: "Italie – France",
    detail: "Finale de la Coupe du monde 2006 · 1-1, 5-3 aux tirs au but · 4-4-1-1",
    lignes: [
      [["Gianluigi Buffon", "G"]],
      [["Fabio Grosso", "DG"], ["Fabio Cannavaro", "DC"], ["Marco Materazzi", "DC"], ["Gianluca Zambrotta", "DD"]],
      [["Simone Perrotta", "MG"], ["Andrea Pirlo", "MC"], ["Gennaro Gattuso", "MC"], ["Mauro Camoranesi", "MD"]],
      [["Francesco Totti", "MO"]],
      [["Luca Toni", "BU"]]
    ]
  }
];

const menuCompo = document.getElementById("menu-compo");
const choixCompos = document.getElementById("choix-compos");
const jeuCompo = document.getElementById("jeu-compo");
const compoTitre = document.getElementById("compo-titre");
const compoDetail = document.getElementById("compo-detail");
const compoScore = document.getElementById("compo-score");
const terrain = document.getElementById("terrain");
const compoMessage = document.getElementById("compo-message");
const compoVerifier = document.getElementById("compo-verifier");
const compoSolution = document.getElementById("compo-solution");
const compoNouvelle = document.getElementById("compo-nouvelle");
const compoRetour = document.getElementById("compo-retour");
const boutonsNiveau = document.querySelectorAll(".niveau");

let compo = null;
let niveauCaches = 8;
let joueurs = [];

// ----- Menu des compos -----
function afficherMenuCompos() {
  choixCompos.innerHTML = "";
  COMPOS.forEach(function (c) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "carte-choix";

    const titre = document.createElement("span");
    titre.className = "titre";
    titre.textContent = c.titre;

    const infos = document.createElement("span");
    infos.className = "infos-carte";
    infos.textContent = c.detail;

    bouton.appendChild(titre);
    bouton.appendChild(infos);
    bouton.addEventListener("click", function () { ouvrirCompo(c); });
    choixCompos.appendChild(bouton);
  });
}

boutonsNiveau.forEach(function (b) {
  b.addEventListener("click", function () {
    niveauCaches = Number(b.dataset.cache);
    boutonsNiveau.forEach(function (autre) {
      autre.setAttribute("aria-pressed", autre === b ? "true" : "false");
    });
  });
});

// ----- Ouverture et dessin d'une compo -----
function ouvrirCompo(c) {
  compo = c;
  menuCompo.hidden = true;
  jeuCompo.hidden = false;
  compoTitre.textContent = c.titre;
  compoDetail.textContent = c.detail;
  dessinerCompo();
}

function dessinerCompo() {
  terrain.innerHTML = '<div class="surface surface-haut"></div><div class="surface surface-bas"></div>';
  joueurs = [];

  const nbLignes = compo.lignes.length;
  compo.lignes.forEach(function (ligne, i) {
    const y = 88 - i * (76 / (nbLignes - 1));
    ligne.forEach(function (j, k) {
      joueurs.push({
        nom: j[0],
        poste: j[1],
        cles: reponsesPour(j[0], j[2]),
        x: ((k + 1) / (ligne.length + 1)) * 100,
        y: y,
        cache: false,
        ok: false,
        input: null
      });
    });
  });

  // Choix au hasard des joueurs à cacher
  const nb = Math.min(niveauCaches, joueurs.length);
  const indices = melanger(joueurs.map(function (_, i) { return i; })).slice(0, nb);
  indices.forEach(function (i) { joueurs[i].cache = true; });

  joueurs.forEach(creerJoueur);

  compoVerifier.disabled = false;
  compoSolution.disabled = false;
  compoMessage.textContent = "Complétez la compo. Les bonnes réponses se valident toutes seules.";
  majScoreCompo();
}

function creerJoueur(j) {
  const element = document.createElement("div");
  element.className = "joueur" + (j.cache ? " cache" : "");
  element.style.left = j.x + "%";
  element.style.top = j.y + "%";

  const bulle = document.createElement("span");
  bulle.className = "bulle";
  bulle.textContent = j.poste;
  bulle.title = POSTES[j.poste];
  element.appendChild(bulle);

  if (!j.cache) {
    const nom = document.createElement("span");
    nom.className = "nom";
    nom.textContent = nomCourt(j.nom);
    element.appendChild(nom);
  } else {
    const input = document.createElement("input");
    input.type = "text";
    input.autocomplete = "off";
    input.autocapitalize = "off";
    input.spellcheck = false;
    input.setAttribute("aria-label", POSTES[j.poste] + " : saisissez le nom");

    input.addEventListener("input", function () {
      input.classList.remove("faux");
      if (correspond(input.value, j.cles, false)) validerJoueur(j);
    });
    input.addEventListener("keydown", function (evenement) {
      if (evenement.key === "Enter") {
        evenement.preventDefault();
        verifierCompo();
      }
    });

    j.input = input;
    element.appendChild(input);
  }

  terrain.appendChild(element);
}

function validerJoueur(j) {
  j.ok = true;
  j.input.value = nomCourt(j.nom);
  j.input.disabled = true;
  j.input.classList.remove("faux");
  j.input.classList.add("ok");
  majScoreCompo();

  const caches = joueurs.filter(function (x) { return x.cache; });
  if (caches.every(function (x) { return x.ok; })) {
    compoMessage.textContent = "Compo complète, bravo !";
  }
}

function majScoreCompo() {
  const caches = joueurs.filter(function (x) { return x.cache; });
  const trouvesCompo = caches.filter(function (x) { return x.ok; });
  compoScore.textContent = trouvesCompo.length + " / " + caches.length;
}

// ----- Vérifier (accepte une petite faute de frappe) -----
function verifierCompo() {
  let erreurs = 0;
  let vides = 0;

  joueurs.forEach(function (j) {
    if (!j.cache || j.ok) return;
    const valeur = j.input.value.trim();
    if (!valeur) {
      vides++;
    } else if (correspond(valeur, j.cles, true)) {
      validerJoueur(j);
    } else {
      j.input.classList.add("faux");
      erreurs++;
    }
  });

  const caches = joueurs.filter(function (x) { return x.cache; });
  if (caches.every(function (x) { return x.ok; })) {
    compoMessage.textContent = "Compo complète, bravo !";
  } else if (erreurs > 0) {
    compoMessage.textContent = erreurs + " réponse(s) à corriger (en rouge). " + vides + " case(s) encore vide(s).";
  } else {
    compoMessage.textContent = vides + " case(s) encore vide(s).";
  }
}

// ----- Solution -----
function voirSolution() {
  const caches = joueurs.filter(function (x) { return x.cache; });
  const avant = caches.filter(function (x) { return x.ok; }).length;

  joueurs.forEach(function (j) {
    if (j.cache && !j.ok) {
      j.input.value = j.nom;
      j.input.disabled = true;
      j.input.classList.remove("faux");
      j.input.classList.add("revele");
    }
  });

  compoVerifier.disabled = true;
  compoSolution.disabled = true;
  compoMessage.textContent = "Solution affichée (en jaune). Vous en aviez trouvé " + avant + " sur " + caches.length + ".";
}

compoVerifier.addEventListener("click", verifierCompo);
compoSolution.addEventListener("click", voirSolution);
compoNouvelle.addEventListener("click", dessinerCompo);
compoRetour.addEventListener("click", function () {
  jeuCompo.hidden = true;
  menuCompo.hidden = false;
});

/* ============================================================
   DÉMARRAGE
   ============================================================ */
afficherMenuThemes();
afficherMenuCompos();