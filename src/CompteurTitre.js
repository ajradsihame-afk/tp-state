// Importation de useState et useEffect
import { useState, useEffect } from 'react';

// Composant compteur qui modifie le titre du document à chaque clic
function CompteurTitre() {

  // État pour suivre le nombre de clics
  const [compte, setCompte] = useState(0);

  // useEffect exécuté à chaque modification de "compte"
  // Met à jour le titre de la page pour refléter le nombre de clics
  useEffect(() => {
    document.title = `Clics : ${compte}`;
  }, [compte]);

  // Interface affichée dans le navigateur
  return (
    <div>
      {/* Affiche le nombre actuel de clics */}
      <p>Vous avez cliqué {compte} fois</p>

      {/* Bouton pour incrémenter le compteur */}
      <button onClick={() => setCompte(compte + 1)}>Cliquer</button>
    </div>
  );
}

export default CompteurTitre;