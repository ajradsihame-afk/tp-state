// Importation de useState pour gérer l'état des champs du formulaire
import { useState } from 'react';

// Composant de formulaire d'inscription
function FormulaireInscription() {

  // État pour le prénom et l'email
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');

  // Fonction exécutée à chaque modification du champ prénom
  function handlePrenomChange(event) {
    setPrenom(event.target.value);
  }

  // Fonction exécutée à chaque modification du champ email
  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  // Fonction exécutée lors de la soumission du formulaire
  function handleSubmit(event) {
    event.preventDefault(); // empêche le rechargement de la page
    alert(`Prénom : ${prenom}\nEmail : ${email}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Champ pour saisir le prénom */}
      <label>
        Prénom :
        <input type="text" value={prenom} onChange={handlePrenomChange} />
      </label>

      {/* Champ pour saisir l'email */}
      <label>
        Email :
        <input type="email" value={email} onChange={handleEmailChange} />
      </label>

      {/* Bouton pour soumettre le formulaire */}
      <button type="submit">S'inscrire</button>
    </form>
  );
}

export default FormulaireInscription;