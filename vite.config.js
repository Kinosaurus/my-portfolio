import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],

  base: '/my-portfolio/',

  build: {
    rollupOptions: {
      input: {
        home: 'index.html',

        resume: 'pages/resume/index.html',
        about: 'pages/about/index.html',

        // Categories
        dataScience: 'pages/data-science/index.html',
        finance: 'pages/finance/index.html',
        football: 'pages/football/index.html',
        aiAutomation: 'pages/ai-automation/index.html',
        capstone: 'pages/capstone/index.html',
        photography: 'pages/photography/index.html',

        // Data Science projects
        businessAnalytics: 'pages/data-science/data-business-analytics/index.html',
        carSafetyFeatures: 'pages/data-science/car-safety-features/index.html',
        flightRouteOptimisation: 'pages/data-science/flight-route-optimisation/index.html',
        nebulaHackathon: 'pages/data-science/nebula-hackathon/index.html',

        // Finance projects
        formfactorValuation: 'pages/finance/formfactor-valuation/index.html',
        ifastResearch: 'pages/finance/ifast-equity-research/index.html',
        asahiResearch: 'pages/finance/asahi-equity-research/index.html',

        // Football projects
        barcelonaHackathon: 'pages/football/barcelona-hackathon/index.html',
        fplDashboard: 'pages/football/fpl-dashboard/index.html',
        
        // AI & Automation projects
        onboardingAutomation: 'pages/ai-automation/onboarding-automation/index.html',
        drivingTheoryRag: 'pages/ai-automation/driving-theory-rag/index.html',
      },
    },
  },
})