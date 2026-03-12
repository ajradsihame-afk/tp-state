// Importation de useState pour gérer un texte qui change dynamiquement
import { useState } from 'react';

// Composant qui modifie le texte affiché à chaque clic
function TexteDynamique() {

  // État contenant les messages à afficher
  const messages = ["Premier clic", "Deuxième clic", "Troisième clic"];
  // État pour suivre l'indice du message actuel
  const [indice, setIndice] = useState(0);

  // Fonction appelée au clic sur le bouton
  // Passe au message suivant, et revient au début si fin de la liste
  function changerTexte() {
    setIndice((prevIndice) => (prevIndice + 1) % messages.length);
  }

  // Interface utilisateur
  return (
    <div>
      {/* Affichage du message actuel */}
      <p>{messages[indice]}</p>

      {/* Bouton pour déclencher le changement de texte */}
      <button onClick={changerTexte}>Changer le texte</button>
    </div>
  );
}

export default TexteDynamique;