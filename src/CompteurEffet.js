// Importation de deux Hooks React :
// useState pour gérer une donnée dynamique,
// et useEffect pour exécuter une action après le rendu du composant.
import { useState, useEffect } from 'react';

// Définition du composant CompteurEffet.
// Il permet d'incrémenter un compteur et d'observer les changements dans la console.
function CompteurEffet() {

  // Création d'un état nommé "compte".
  // La valeur initiale du compteur est fixée à 0.
  const [compte, setCompte] = useState(0);

  // useEffect s'exécute après chaque modification de la variable "compte".
  // Ici on affiche simplement la nouvelle valeur dans la console du navigateur.
  useEffect(() => {
    console.log(`Valeur actuelle du compteur : ${compte}`);
  }, [compte]); // dépendance : l'effet se déclenche uniquement lorsque "compte" change

  // Fonction qui sera appelée lors du clic sur le bouton
  // afin d'augmenter la valeur du compteur.
  function augmenterCompteur() {
    setCompte(compte + 1);
  }

  // Partie interface utilisateur affichée dans le navigateur.
  return (
    <div>

      {/* Bouton permettant d'incrémenter le compteur */}
      <button onClick={augmenterCompteur}>
        Incrémenter avec effet
      </button>

    </div>
  );
}

// Export du composant pour pouvoir l'utiliser dans d'autres fichiers de l'application
export default CompteurEffet;