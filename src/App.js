// Importation des composants créés pour chaque exercice
import TexteDynamique from './TexteDynamique';
import FormulaireInscription from './FormulaireInscription';
import CompteurTitre from './CompteurTitre';

// Composant principal qui regroupe tous les exercices
function App() {
  return (
    <div>
      <h2>Exercice 1 : Texte dynamique</h2>
      <TexteDynamique />

      <h2>Exercice 2 : Formulaire d'inscription</h2>
      <FormulaireInscription />

      <h2>Exercice 3 : Compteur avec effet</h2>
      <CompteurTitre />
    </div>
  );
}

export default App;