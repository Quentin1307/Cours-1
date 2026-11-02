// Collez ici l'URL de votre application Web Google (celle qui finit par /exec)
const URL_INSCRIPTION = "https://script.google.com/macros/s/AKfycbxNtbP0pccm28kZA5ue2GbBxZUV_msz1YT_NT5ounJz1i1Fsn9gKMxUgQtgZzD3ZPqAMA/exec";

const formulaire = document.getElementById("formulaire");
const erreur = document.getElementById("erreur");
const succes = document.getElementById("succes");
const bouton = formulaire.querySelector("button[type='submit']");

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();

  const prenom = document.getElementById("prenom").value.trim();
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const formation = document.getElementById("formation").value.trim();
  const equipe = document.getElementById("equipe").value.trim();
  const accord = document.getElementById("accord").checked;

  const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!prenom || !nom) {
    afficherErreur("Indiquez votre prénom et votre nom.");
    return;
  }
  if (!emailValide) {
    afficherErreur("Indiquez une adresse e-mail valide, par exemple prenom@exemple.fr.");
    return;
  }
  if (!accord) {
    afficherErreur("Cochez la case pour accepter d'être contacté par e-mail.");
    return;
  }

  erreur.hidden = true;
  bouton.disabled = true;
  bouton.textContent = "Envoi en cours...";

  const donnees = new URLSearchParams({ prenom, nom, email, formation, equipe });

  fetch(URL_INSCRIPTION, {
    method: "POST",
    mode: "no-cors", // nécessaire pour envoyer vers Google
    body: donnees
  })
    .then(function () {
      succes.textContent = "Merci " + prenom + ", votre inscription est enregistrée ! Vous recevrez un e-mail avec la date et le lieu.";
      succes.hidden = false;
      formulaire.reset();
    })
    .catch(function () {
      afficherErreur("L'envoi a échoué. Vérifiez votre connexion et réessayez.");
    })
    .finally(function () {
      bouton.disabled = false;
      bouton.textContent = "Envoyer mon inscription";
    });
});

function afficherErreur(texte) {
  erreur.textContent = texte;
  erreur.hidden = false;
}
