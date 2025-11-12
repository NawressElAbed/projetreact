import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from './components/Sidebar/Sidebar'
import MainDash from './components/MainDash/MainDash'
import RightSide from './components/RightSide/RightSide'
import DashboardMedecin from './components/DashboardMedecin/DashoardMedecin'
import SidebarMedecin from './components/DashboardMedecin/SidebarMedecin/SidebarMedecin'
import SidebarReceptionniste from './components/DashboardReceptionniste/SidebarReceptionniste/SidebarReceptionniste'
import DashboardReceptionniste from './components/DashboardReceptionniste/DashboardReceptionniste'
import SidebarPatient from './components/DashboardPatient/SidebarPatient/SidebarPatient'
import DashboardPatient from './components/DashboardPatient/DashboardPatient'
import Login from './components/Login/Login'
import FormulaireClinique from './components/GestionClinique/FormulaireClinique/FormulaireClinique'
import FormulaireHoraireOuverture from './components/GestionClinique/FormulaireClinique/FormulaireHoraireOuverture/FormulaireHoraireOuverture'
import FormulaireAdministrative from './components/GestionClinique/FormulaireClinique/FormulaireAdministrative/FormulaireAdministrative'
import FormulaireTechnique from './components/GestionClinique/FormulaireClinique/FormulaireTechnique/FormulaireTechnique'
import GestionServices from './components/GestionServices/GestionServices'
import Consultation from './components/Consultation/Consultation'
import InfoPersonnelles from './components/GestionStaff/InfoPersonnelles/InfoPersonnelles'
import InfoProfessionnelles from './components/GestionStaff/InfoProfessionnelles/InfoProfessionnelles'
import Coordonnees from './components/GestionStaff/Coordonnees/Coordonnees'
import Agenda from './components/GestionAgenda/GestionAgenda'
import InfosPratiques from './components/GestionAgenda/InfosPratiques/InfosPratiques'
import IdentitePatient from './components/GestionDossierMedical/IdentitePatient/IdentitePatient'
import InfosAdministrative from './components/GestionDossierMedical/InfosAdministrative/InfosAdministrative'
import HistoireMaladie from './components/GestionDossierMedical/HistoireMaladie/HistoireMaladie'
import ExamenClinique from './components/GestionDossierMedical/ExamenClinique/ExamenClinique'
import Suivi from './components/GestionDossierMedical/Suivi/Suivi'
import DocumentAssocie from './components/GestionDossierMedical/DocumentAssocie/DocumentAssocie'
import EnteteOrdonnance from './components/GestionOrdonnance/EnteteOrdonnance/EnteteOrdonnance'
import InfosPatientOrdonnance from './components/GestionOrdonnance/InfosPatientsOrdonnance/InfosPatientOrdonnance'
import MedicamentPrescrit from './components/GestionOrdonnance/MedicamentPrescrit/MedicamentPrescrit'
import InfosIdentite from './components/GestionPatient/InfosIdentite/InfosIdentite'
import CoordonneesContact from './components/GestionPatient/CoordonneesContact/CoordonneesContact'
import SituationAdministrative from './components/GestionPatient/SituationAdministrative/SituationAdministrative'
import Identification from './components/GestionFacturation/Identification/Identification'
import PrestationFacturee from './components/GestionFacturation/PrestationFacturee/PrestationFacturee'
import CalculTotal from './components/GestionFacturation/CalculTotal/CalculTotal'
import PriseCharge from './components/GestionFacturation/PriseCharge/PriseCharge'
import Paiement from './components/GestionFacturation/Paiement/Paiement'
import IdentitePatient2 from './components/GestionDossierMedical/IdentitePatient2/IdentitePatient2'
import InformationsPrincipales from './components/GestionRendezVous/InfosPrincipales/InfosPrincipales'
import DetailsRendezVous from './components/GestionRendezVous/DetailsRendezVous/DetailsRendezVous'
import DetailsRendezVous2 from './components/GestionRendezVous/DetailsRendezVous2/DetailsRendezVous2'
import StatutConfirmation from './components/GestionRendezVous/StatutConfirmation/StatutConfirmation'
import ChampsTechniques from './components/GestionRendezVous/ChampsTechniques/ChampsTechniques'
import ListeClinique from './components/GestionClinique/ListeClinique/ListeClinique'

function App() {
  const [count, setCount] = useState(0)
  const [currentView, setCurrentView] = useState('login')

  useEffect(() => {
    const path = window.location.pathname
    if (path === '/medecin') {
      setCurrentView('medecin')
    } else if (path === '/main'){
      setCurrentView('main')
    } else if (path === '/receptionniste'){
      setCurrentView('receptionniste')
    } else if (path === '/patient'){
      setCurrentView('patient')
    } else if (path === '/login') {
      setCurrentView('login')
    } else if (path === '/formulaireclinique'){
      setCurrentView('formulaireclinique')
    } else if (path === '/formhoraire'){
      setCurrentView('formhoraire')
    } else if (path === '/formulaireadministrative'){
      setCurrentView('formulaireadministrative')
    } else if (path === '/formulairetechnique') {
      setCurrentView('formulairetechnique')
    } else if (path === '/specialite') {
      setCurrentView('specialite')
    } else if (path === '/consultation') {
      setCurrentView('consultation')
    } else if (path === '/infopersonnelle'){
      setCurrentView('infopersonnelle')
    } else if (path === '/infoprofessionnelle') {
      setCurrentView('infoprofessionnelle')
    } else if (path === '/coordonnees') {
      setCurrentView('coordonnees')
    } else if (path === '/agenda') {
      setCurrentView('agenda')
    } else if (path === '/infospratiques') {
      setCurrentView('infospratiques')
    } else if (path === '/identitepatient') {
      setCurrentView('identitepatient')
    } else if (path === '/infosadministrative') {
      setCurrentView('infosadministrative')
    } else if (path === '/histoiremaladie') {
      setCurrentView('histoiremaladie')
    } else if (path === '/examenclinique') {
      setCurrentView('examenclinique')
    } else if (path === '/suivi') {
      setCurrentView('suivi')
    } else if (path === '/documentassocie') {
      setCurrentView('documentassocie')
    } else if (path === '/enteteordonnance') {
      setCurrentView('enteteordonnance')
    } else if (path === '/infospatientordonnance') {
      setCurrentView('infospatientordonnance')
    } else if (path === '/medicamentprescrit') {
      setCurrentView('medicamentprescrit')
    } else if (path === '/infosidentite') {
      setCurrentView('infosidentite')
    } else if (path === '/coordonneescontact') {
      setCurrentView('coordonneescontact')
    } else if (path === '/situationadministrative') {
      setCurrentView('situationadministrative')
    } else if (path === '/identification') {
      setCurrentView('identification')
    } else if (path === '/prestationfacturee') {
      setCurrentView('prestationfacturee')
    } else if (path === '/calcultotal') {
      setCurrentView('calcultotal')
    } else if (path === '/prisecharge') {
      setCurrentView('prisecharge')
    } else if (path === '/paiement') {
      setCurrentView('paiement')
    } else if (path === '/identite2') {
      setCurrentView('identite2')
    } else if (path === '/infosprincipales') {
      setCurrentView('infosprincipales')
    } else if (path === '/detailsrendezvous') {
      setCurrentView('detailsrendezvous')
    } else if (path === '/detailsrendezvous2') {
      setCurrentView('detailsrendezvous2')
    } else if (path === '/statutconfirmation') {
      setCurrentView('statutconfirmation')
    } else if (path === '/champstechniques') {
      setCurrentView('champstechniques')
    } else if (path === '/liste-cliniques') {
      setCurrentView('liste-cliniques')
    }
    else {
      setCurrentView('main')
    }
  }, [])

  const navigate = (path) => {
    window.history.pushState({}, '', path)
    if (path === '/medecin') {
      setCurrentView('medecin')
    } else if (path === '/receptionniste') {
      setCurrentView('receptionniste') 
    } else if (path === '/patient') {
      setCurrentView('patient')
    } else if (path === '/login') {
      setCurrentView('login')
    } else if (path === '/formulaireclinique'){
      setCurrentView('formulaireclinique')
    } else if (path === '/formhoraire'){
      setCurrentView('formhoraire')
    } else if (path === '/formulaireadministrative'){
      setCurrentView('formulaireadministrative')
    } else if (path === '/formulairetechnique') {
      setCurrentView('formulairetechnique')
    } else if (path === '/specialite') {
      setCurrentView('specialite')
    } else if (path === '/consultation') {
      setCurrentView('consultation')
    } else if (path === '/infopersonnelle') {
      setCurrentView('infopersonnelle')
    } else if (path === '/infoprofessionnelle') {
      setCurrentView('infoprofessionnelle')
    } else if (path === '/coordonnees') {
      setCurrentView('coordonnees')
    } else if (path === '/agenda') {
      setCurrentView('agenda')
    } else if (path === '/infospratiques') {
      setCurrentView('infospratiques')
    } else if (path === '/identitepatient') {
      setCurrentView('identitepatient')
    } else if (path === '/infosadministrative') {
      setCurrentView('infosadministrative')
    } else if (path === '/histoiremaladie') {
      setCurrentView('histoiremaladie')
    } else if (path === '/examenclinique') {
      setCurrentView('examenclinique')
    } else if (path === '/suivi') {
      setCurrentView('suivi')
    } else if (path === '/documentassocie') {
      setCurrentView('documentassocie')
    } else if (path === '/enteteordonnance') {
      setCurrentView('enteteordonnance')
    } else if (path === '/infospatientordonnance') {
      setCurrentView('infospatientordonnance')
    } else if (path === '/medicamentprescrit') {
      setCurrentView('medicamentprescrit')
    } else if (path === '/infosidentite') {
      setCurrentView('infosidentite')
    } else if (path === '/coordonneescontact') {
      setCurrentView('coordonneescontact')
    } else if (path === '/situationadministrative') {
      setCurrentView('situationadministrative')
    } else if (path === '/identification') {
      setCurrentView('identification')
    } else if (path === '/prestationfacturee') {
      setCurrentView('prestationfacturee')
    } else if (path === '/calcultotal') {
      setCurrentView('calcultotal')
    } else if (path === '/prisecharge') {
      setCurrentView('prisecharge')
    } else if (path === '/paiement') {
      setCurrentView('paiement')
    } else if (path === '/identite2') {
      setCurrentView('identite2')
    } else if (path === '/infosprincipales') {
      setCurrentView('infosprincipales')
    } else if (path === '/detailsrendezvous') {
      setCurrentView('detailsrendezvous')
    } else if (path === '/detailsrendezvous2') {
      setCurrentView('detailsrendezvous2')
    } else if (path === '/statutconfirmation') {
      setCurrentView('statutconfirmation')
    } else if (path === '/champstechniques') {
      setCurrentView('champstechniques')
    } else if (path === '/liste-cliniques') {
      setCurrentView('liste-cliniques')
    }
    else {
      setCurrentView('main')
    }
  }

  return (
    <div className="App">
      {currentView === 'login' ? (
        <Login onLogin={(userType) => {
          if (userType === 'medecin') navigate('/medecin')
          else if (userType === 'receptionniste') navigate('/receptionniste')
          else if (userType === 'patient') navigate('/patient')
          else navigate('/main')
        }} />
      ) : currentView === 'formulaireclinique' ? (
        <FormulaireClinique navigate={navigate} />
      ) : currentView === 'formhoraire' ? (
        <FormulaireHoraireOuverture navigate={navigate} />
      ) : currentView === 'formulaireadministrative' ? (
        <FormulaireAdministrative navigate={navigate} />
      ) : currentView === 'formulairetechnique' ? (
        <FormulaireTechnique navigate={navigate} /> 
      ) : currentView === 'specialite' ? (
        <GestionServices navigate={navigate} />
      ) : currentView === 'consultation' ? (
        <Consultation navigate={navigate} />
      ) : currentView === 'infopersonnelle' ? (
        <InfoPersonnelles navigate={navigate} />
      ) : currentView === 'infoprofessionnelle' ? (
        <InfoProfessionnelles navigate={navigate} />
      ) : currentView === 'coordonnees' ? (
        <Coordonnees navigate={navigate} />
      ) : currentView === 'agenda' ? (
        <Agenda navigate={navigate} />
      ) : currentView === 'infospratiques' ? (
        <InfosPratiques navigate={navigate} />
      ) : currentView === 'identitepatient' ? (
        <IdentitePatient navigate={navigate} />
      ) : currentView === 'infosadministrative' ? ( 
        <InfosAdministrative navigate={navigate} />
      ) : currentView === 'histoiremaladie' ? (
        <HistoireMaladie navigate={navigate} />
      ) : currentView === 'examenclinique' ? (
        <ExamenClinique navigate={navigate} />
      ) : currentView === 'suivi' ? (
        <Suivi navigate={navigate} /> 
      ) : currentView === 'documentassocie' ? (
        <DocumentAssocie navigate={navigate} />
      ) : currentView === 'enteteordonnance' ? (
        <EnteteOrdonnance navigate={navigate} />
      ) : currentView === 'infospatientordonnance' ? (
        <InfosPatientOrdonnance navigate={navigate} />
      ) : currentView === 'medicamentprescrit' ? (
        <MedicamentPrescrit navigate={navigate} />
      ) : currentView === 'infosidentite' ? (
        <InfosIdentite navigate={navigate} />
      ) : currentView === 'coordonneescontact' ? (
        <CoordonneesContact navigate={navigate} />
      ) : currentView === 'situationadministrative' ? (
        <SituationAdministrative navigate={navigate} />
      ) : currentView === 'identification' ? (
        <Identification navigate={navigate} />
      ) : currentView === 'prestationfacturee' ? (
        <PrestationFacturee navigate={navigate} />
      ) : currentView === 'calcultotal' ? (
        <CalculTotal navigate={navigate} />
      ) : currentView === 'prisecharge' ? (
        <PriseCharge navigate={navigate} />
      ) : currentView === 'paiement' ? (
        <Paiement navigate={navigate} />
      ) : currentView === 'identite2' ? (
        <IdentitePatient2 navigate={navigate} />
      ) : currentView === 'infosprincipales' ? (
        <InformationsPrincipales navigate={navigate} />
      ) : currentView === 'detailsrendezvous' ? (
        <DetailsRendezVous navigate={navigate} />
      ) : currentView === 'detailsrendezvous2' ? (
        <DetailsRendezVous2 navigate={navigate} />
      ) : currentView === 'statutconfirmation' ? (
        <StatutConfirmation navigate={navigate} />
      ) : currentView === 'champstechniques' ? (
        <ChampsTechniques navigate={navigate} />
      ) : currentView === 'liste-cliniques' ? (
        <ListeClinique navigate={navigate} />
      ) : (
        <div className="AppGlass">
          {currentView === 'main' && <Sidebar navigate={navigate} />}
          {currentView === 'medecin' && <SidebarMedecin />}
          {currentView === 'receptionniste' && <SidebarReceptionniste />}
          {currentView === 'patient' && <SidebarPatient />}
          
          {currentView === 'main' && <MainDash />}
          {currentView === 'medecin' && <DashboardMedecin />}
          {currentView === 'receptionniste' && <DashboardReceptionniste />}
          {currentView === 'patient' && <DashboardPatient />}
          
          {currentView === 'main' && <RightSide />}
        </div>
      )}
    </div>
  )
}

export default App