// Importation du Hook useState depuis la bibliothèque React.
// Ce Hook permet de créer et gérer un état dans un composant fonctionnel.
import { useState } from 'react';

// Déclaration du composant MessageBouton.
// Ce composant affiche un message qui change lorsqu'on clique sur un bouton.
function MessageBouton() {

  // Création d'un état appelé "message".
  // La valeur initiale est un texte invitant l'utilisateur à cliquer.
  // setMessage servira à modifier ce message plus tard.
  const [message, setMessage] = useState('Cliquez sur le bouton');

  // Fonction exécutée lorsque l'utilisateur appuie sur le bouton.
  // Elle modifie le texte affiché en remplaçant l'ancien message.
  function changerMessage() {
    setMessage('Vous avez cliqué sur le bouton !');
  }

  // Structure de l'interface (JSX) affichée dans le navigateur.
  return (
    <div>
      {/* Affichage dynamique du message contenu dans l'état */}
      <p>{message}</p>

      {/* Bouton qui déclenche la fonction changerMessage lors d'un clic */}
      <button onClick={changerMessage}>Cliquer</button>
    </div>
  );
}

// Exportation du composant afin qu'il puisse être utilisé dans App.js
export default MessageBouton;