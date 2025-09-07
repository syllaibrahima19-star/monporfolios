let image = document.getElementById("monprofil-img");
image.addEventListener("mouseover", function () {
	image.style.border = "10px solid"
})
image.addEventListener("mouseout", function () {
	image.style.border = "none"
})

function afficherDonnees() {
  // Récupérer les valeurs des champs du formulaire
  const nomInput = document.getElementById('form-code');
  const prenomInput = document.getElementById('form-libelle');
  const nom = nomInput.value;
  const prenom = prenomInput.value;

  // Afficher les données dans une section spécifique de la page
  const resultatDiv = document.getElementById('resultat');
  resultatDiv.innerHTML = `
    <h2>Données saisies :</h2>
    <p><strong>Nom :</strong> ${nom}</p>
    <p><strong>prenom :</strong> ${prenom}</p>
  `;
}