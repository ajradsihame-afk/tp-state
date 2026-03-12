// Importation du Hook useState depuis React
// Ce Hook permet de gérer un état interne dans un composant fonctionnel
import { useState } from 'react';

// Déclaration du composant fonctionnel Compteur
// Ce composant va afficher un nombre et permettre de l'incrémenter
function Compteur() {

  // Initialisation d'un état nommé "compte"
  // La valeur initiale est 0 et la fonction setCompte permet de modifier cet état
  const [compte, setCompte] = useState(0);

  // Fonction appelée lorsque l'utilisateur clique sur le bouton
  // Elle augmente la valeur du compteur de 1
  function incrementer() {
    setCompte(compte + 1);
  }

  // Partie interface utilisateur (JSX)
  // Elle affiche le nombre de clics et un bouton pour augmenter ce nombre
  return (
    <div>
      {/* Affichage dynamique du nombre de clics enregistrés */}
      <p>Vous avez cliqué {compte} fois.</p>

      {/* Bouton qui déclenche la fonction incrementer lors d'un clic */}
      <button onClick={incrementer}>Incrémenter</button>
    </div>
  );
}

// Exportation du composant pour pouvoir l'utiliser dans d'autres fichiers
export default Compteur;