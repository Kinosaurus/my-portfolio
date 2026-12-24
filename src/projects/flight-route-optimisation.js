import { createProjectLayout } from '../components/project-layout.js';
import { pdfViewer } from '../components/media-viewers.js';

export function flightRouteOptimisationPage() {
  return createProjectLayout({
    category: 'DATA SCIENCE & MACHINE LEARNING',
    title: 'Flight Route Scheduling Optimisation',
    subtitle: 'Applying optimisation techniques to flight scheduling and resource allocation.',
    tags: ['Operations Research', 'Optimisation', 'Scheduling'],
    backUrl: `${import.meta.env.BASE_URL}pages/data-science/`,
    backLabel: 'Data Science & Machine Learning',

    overview: `
      This project explores the application of mathematical
      optimisation to flight route scheduling, with the aim of
      developing an efficient allocation of available resources
      while accounting for operational constraints.
    `,

    sections: [
      {
        id: 'problem',
        navTitle: 'Problem Statement',
        title: 'The Scheduling Challenge',
        content: `<p>Explain the scheduling problem, objectives and operational challenges.</p>`
      },
      {
        id: 'constraints',
        navTitle: 'Constraints',
        title: 'Operational Constraints',
        content: `<p>Describe the constraints, decision variables and assumptions used in the optimisation problem.</p>`
      },
      {
        id: 'methodology',
        navTitle: 'Methodology',
        title: 'Optimisation Framework',
        content: `<p>Explain the mathematical formulation, objective function and optimisation approach.</p>`
      },
      {
        id: 'implementation',
        navTitle: 'Implementation',
        title: 'Building the Scheduling Model',
        content: `<p>Describe the implementation, programming tools and solution process.</p>`
      },
      {
        id: 'results',
        navTitle: 'Results',
        title: 'Optimisation Results',
        content: `<p>Present the resulting schedules, performance measures and comparisons.</p>`
      },
      {
        id: 'discussion',
        navTitle: 'Discussion',
        title: 'Interpreting the Results',
        content: `<p>Discuss trade-offs, feasibility and practical implications.</p>`
      },
      {
        id: 'conclusion',
        navTitle: 'Conclusion',
        title: 'Conclusion and Future Improvements',
        content: `<p>Summarise the solution and potential extensions.</p>`
      },
      {
        id: 'resources',
        navTitle: 'Resources',
        title: 'Project Resources',
        content: `
          <p>View the project report below.</p>

          ${pdfViewer({
            file: 'documents/Flight_Route_Optimisation.pdf',
            title: 'Flight Route Scheduling — Project Report',
            height: '800px',
          })}
        `
      }
    ]
  });
}