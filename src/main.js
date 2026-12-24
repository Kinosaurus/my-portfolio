import './styles.css'
// Supplementary JS files for the portfolio website.

import { createNavigation } from './components/navigation.js'
import { createFooter } from './components/footer.js'

import { homePage } from './pages/home.js'
import { financePage } from './pages/finance.js'
import { dataSciencePage } from './pages/data-science.js'
import { footballPage } from './pages/football.js'
import { photographyPage } from './pages/photography.js'
import { resumePage } from './pages/resume.js'
import { aboutPage } from './pages/about.js'
import { aiAutomationPage } from './pages/ai-automation.js';
import { capstonePage } from './pages/capstone.js';

import { dataBusinessAnalyticsPage } from './projects/data-business-analytics.js';
import { carSafetyFeaturesPage } from './projects/car-safety-features.js';
import { flightRouteOptimisationPage } from './projects/flight-route-optimisation.js';
import { ifastResearchPage } from './projects/ifast-equity-research.js';
import { asahiResearchPage } from './projects/asahi-equity-research.js';
import { formfactorValuationPage } from './projects/formfactor-valuation.js';
import { barcelonaHackathonPage } from './projects/barcelona-hackathon.js';
import { onboardingAutomationPage } from './projects/onboarding-automation.js';
import { nebulaHackathonPage } from './projects/nebula-hackathon.js';
import { drivingTheoryRagPage } from './projects/driving-theory-rag.js';
import { fplDashboardPage } from './projects/fpl-dashboard.js';

const app = document.querySelector('#app')

// Determine which page is being viewed.
const currentPage = document.body.dataset.page || 'home'

// Connect page names to their content.
const pageContent = {
  home: homePage,
  resume: resumePage,
  about: aboutPage,

  dataScience: dataSciencePage,
  finance: financePage,
  football: footballPage,
  aiAutomation: aiAutomationPage,
  capstone: capstonePage,
  photography: photographyPage,

  businessAnalytics: dataBusinessAnalyticsPage,
  carSafetyFeatures: carSafetyFeaturesPage,
  flightRouteOptimisation: flightRouteOptimisationPage,
  nebulaHackathon: nebulaHackathonPage,

  formfactorValuation: formfactorValuationPage,
  ifastResearch: ifastResearchPage,
  asahiResearch: asahiResearchPage,

  barcelonaHackathon: barcelonaHackathonPage,
  fplDashboard: fplDashboardPage,
  
  onboardingAutomation: onboardingAutomationPage,
  drivingTheoryRag: drivingTheoryRagPage,
};

// Render the correct page.
const renderPage = pageContent[currentPage] || homePage

app.innerHTML = `
  ${createNavigation(currentPage)}
  <main>
    ${renderPage()}
  </main>
  ${createFooter()}
`
