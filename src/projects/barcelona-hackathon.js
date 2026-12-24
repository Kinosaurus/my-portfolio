import { createProjectLayout } from '../components/project-layout.js';

export function barcelonaHackathonPage() {
  return createProjectLayout({
    category: 'FOOTBALL ANALYTICS',
    title: 'Barcelona Hackathon',
    subtitle: 'Exploring football through data, analytical thinking and collaborative problem-solving.',
    tags: ['Football Analytics', 'Hackathon', 'Data Visualisation'],
    backUrl: `${import.meta.env.BASE_URL}pages/football/`,
    backLabel: 'Football Analytics',

    overview: `
      This project showcases my participation in the Barcelona
      Hackathon, focusing on the application of data and analytical
      techniques to a football-related challenge.
    `,

    sections: [
      {
        id: 'challenge',
        navTitle: 'The Challenge',
        title: 'Understanding the Football Problem',
        content: `<p>Introduce the hackathon challenge and the football-related question being investigated.</p>`
      },
      {
        id: 'data',
        navTitle: 'Data & Inputs',
        title: 'Football Data and Sources',
        content: `<p>Describe the datasets, match information, player metrics and data sources.</p>`
      },
      {
        id: 'methodology',
        navTitle: 'Methodology',
        title: 'Analytical Framework',
        content: `<p>Explain the analytical framework, metrics and methods used.</p>`
      },
      {
        id: 'implementation',
        navTitle: 'Implementation',
        title: 'Developing the Solution',
        content: `<p>Describe the technical implementation and visualisation process.</p>`
      },
      {
        id: 'analysis',
        navTitle: 'Analysis',
        title: 'Football Insights',
        content: `<p>Present your tactical, statistical or performance analysis.</p>`
      },
      {
        id: 'results',
        navTitle: 'Results',
        title: 'Final Findings and Solution',
        content: `<p>Showcase the final output and key findings.</p>`
      },
      {
        id: 'contribution',
        navTitle: 'My Contribution',
        title: 'My Role and Responsibilities',
        content: `<p>Explain your individual contributions and responsibilities.</p>`
      },
      {
        id: 'reflection',
        navTitle: 'Reflection',
        title: 'Lessons and Future Improvements',
        content: `<p>Discuss what you learned and how the analysis could be developed further.</p>`
      },
      {
        id: 'resources',
        navTitle: 'Resources',
        title: 'Project Resources',
        content: `<p>Add your repository, presentation and supporting materials.</p>`
      }
    ]
  });
}