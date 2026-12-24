import { createProjectLayout } from '../components/project-layout.js';

export function dataBusinessAnalyticsPage() {
  return createProjectLayout({
    category: 'DATA SCIENCE & MACHINE LEARNING',
    title: 'Data and Business Analytics Project',
    subtitle: 'Turning data into meaningful business insights.',
    tags: ['Data Analytics', 'Business Intelligence', 'Data Visualisation'],
    backUrl: `${import.meta.env.BASE_URL}pages/data-science/`,
    backLabel: 'Data Science & Machine Learning',

    overview: `
      This project explores how data analytics can be used to
      identify patterns, investigate business problems and support
      data-driven decision-making.
    `,

    sections: [
      {
        id: 'problem',
        navTitle: 'Business Problem',
        title: 'Understanding the Business Problem',
        content: `<p>Describe the business context, objectives and key questions investigated.</p>`
      },
      {
        id: 'data',
        navTitle: 'Data & Preparation',
        title: 'Data Collection and Preparation',
        content: `<p>Describe your data sources, variables, cleaning and preprocessing methods.</p>`
      },
      {
        id: 'methodology',
        navTitle: 'Methodology',
        title: 'Analytical Approach',
        content: `<p>Explain the analytical techniques and tools used.</p>`
      },
      {
        id: 'analysis',
        navTitle: 'Analysis',
        title: 'Exploring the Data',
        content: `<p>Present your exploratory analysis, visualisations and key observations.</p>`
      },
      {
        id: 'results',
        navTitle: 'Findings',
        title: 'Key Business Insights',
        content: `<p>Present your findings and explain their business implications.</p>`
      },
      {
        id: 'conclusion',
        navTitle: 'Conclusion',
        title: 'Conclusion and Recommendations',
        content: `<p>Summarise your conclusions and recommendations.</p>`
      },
      {
        id: 'resources',
        navTitle: 'Resources',
        title: 'Project Resources',
        content: `<p>Add your report, presentation, code repository and references.</p>`
      }
    ]
  });
}