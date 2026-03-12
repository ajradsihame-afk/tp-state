// On importe le Hook useState de React.
// Il sert à mémoriser une valeur qui peut changer pendant l'utilisation du composant.
import { useState } from 'react';

// Composant chargé de gérer un petit formulaire permettant
// à l'utilisateur de saisir son nom.
function FormulaireNom() {

  // Création d'une variable d'état appelée "nom".
  // Au départ, elle est vide car aucun texte n'a encore été saisi.
  const [nom, setNom] = useState('');

  // Cette fonction est déclenchée chaque fois que l'utilisateur
  // modifie le contenu du champ de texte.
  // Elle récupère la valeur actuelle et met à jour l'état.
  function handleChange(event) {
    setNom(event.target.value);
  }

  // Fonction exécutée lors de l'envoi du formulaire.
  // On empêche le rechargement automatique de la page,
  // puis on affiche la valeur saisie par l'utilisateur.
  function handleSubmit(event) {
    event.preventDefault();
    alert(`Le nom saisi est : ${nom}`);
  }

  // Interface affichée dans le navigateur.
  // Elle contient un champ texte et un bouton pour valider la saisie.
  return (
    <form onSubmit={handleSubmit}>
      
      {/* Zone de saisie du nom */}
      <label>
        Nom :
        <input
          type="text"
          value={nom}
          onChange={handleChange}
          placeholder="Entrez votre nom"
        />
      </label>

      {/* Bouton qui déclenche l'envoi du formulaire */}
      <button type="submit">Soumettre</button>

    </form>
  );
}

// Export du composant pour pouvoir l'utiliser ailleurs dans l'application
export default FormulaireNom;