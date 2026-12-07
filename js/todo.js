
// Sélection des éléments de la page
const bienvenue = document.querySelector("#bienvenue");
const formTache = document.querySelector("#form-tache");
const champTache = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");


const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (!username) {
  // Pas de nom dans l'URL : retour à la page de connexion
  window.location.href = "login.html";
} else {
  bienvenue.textContent = `Bienvenue, ${username} !`;
}


let taches = [];          // tableau des tâches
let filtreActif = "toutes"; // filtre choisi : toutes, afaire ou terminees


async function chargerTaches() {
  try {
    const reponse = await fetch("data/taches.json");
    if (!reponse.ok) {
      throw new Error("Erreur HTTP : " + reponse.status);
    }
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    message.textContent = "Impossible de charger les tâches.";
    message.classList.add("erreur");
  } finally {
    // Dans tous les cas, on cache le texte de chargement
    chargement.hidden = true;
  }
}


function afficherTaches() {
  liste.innerHTML = ""; // on vide la liste

  // Étape 12 : on ne garde que les tâches à afficher selon le filtre
  const tachesAffichees = taches.filter(tache => {
    if (filtreActif === "afaire") return !tache.terminee;
    if (filtreActif === "terminees") return tache.terminee;
    return true; // "toutes"
  });

  tachesAffichees.forEach(tache => {
    const li = document.createElement("li");

   
    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    caseACocher.dataset.index = taches.indexOf(tache);

   
    const span = document.createElement("span");
    span.textContent = tache.texte;

    if (tache.terminee) {
      li.classList.add("terminee");
    }

    li.appendChild(caseACocher);
    li.appendChild(span);
    liste.appendChild(li);
  });

  // Étape 11 : compter les tâches terminées avec reduce
  const nbTerminees = taches.reduce(
    (total, t) => (t.terminee ? total + 1 : total),
    0
  );
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}


formTache.addEventListener("submit", (e) => {
  e.preventDefault();

  const texte = champTache.value.trim();

  // Champ vide : on ne fait rien
  if (texte === "") return;

  // Recherche d'un doublon (comparaison en majuscules)
  const existe = taches.find(
    t => t.texte.toUpperCase() === texte.toUpperCase()
  );

  if (existe) {
    message.textContent = "Cette tâche existe déjà.";
    message.classList.add("erreur");
    return;
  }

  // Ajout de la nouvelle tâche
  taches.push({ texte: texte, terminee: false });
  champTache.value = "";
  afficherTaches();

  // Message de confirmation effacé après 2 secondes
  message.classList.remove("erreur");
  message.textContent = "Tâche ajoutée ✔";
  setTimeout(() => {
    message.textContent = "";
  }, 2000);
});


liste.addEventListener("change", (e) => {
  if (e.target.type === "checkbox") {
    const index = e.target.dataset.index;
    taches[index].terminee = e.target.checked;
    afficherTaches();
  }
});

// ---------- Étape 12 : filtrer les tâches ----------

boutonsFiltre.forEach(bouton => {
  bouton.addEventListener("click", () => {
    // On mémorise le filtre choisi
    filtreActif = bouton.dataset.filtre;

    // On déplace la classe "actif" sur le bouton cliqué
    boutonsFiltre.forEach(b => b.classList.remove("actif"));
    bouton.classList.add("actif");

    afficherTaches();
  });
});


chargerTaches();