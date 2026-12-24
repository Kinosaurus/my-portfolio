import { createProjectLayout } from '../components/project-layout.js';
import { pdfViewer } from '../components/media-viewers.js';

export function carSafetyFeaturesPage() {
  return createProjectLayout({
    category: 'DATA SCIENCE & MACHINE LEARNING',
    title: "Predicting Car Customers' Choice of Safety Features",
    subtitle: 'Understanding consumer preferences through predictive analytics.',
    tags: ['Predictive Modelling', 'Machine Learning', 'Classification'],
    backUrl: `${import.meta.env.BASE_URL}pages/data-science/`,
    backLabel: 'Data Science & Machine Learning',

    overview: `
      This project investigates the factors influencing customers'
      preferences for vehicle safety features and explores how
      predictive modelling can be used to anticipate consumer choices.
    `,

    sections: [
      {
        id: 'problem',
        navTitle: 'Problem Statement',
        title: 'Understanding Consumer Preferences',
        content: `<p>Introduce the research question and explain why predicting customer preferences matters.</p>`
      },
      {
        id: 'data',
        navTitle: 'Dataset',
        title: 'Understanding the Data',
        content: `<p>Describe the dataset, target variables, explanatory features and data preparation.</p>`
      },
      {
        id: 'exploration',
        navTitle: 'Exploratory Analysis',
        title: 'Exploring Customer Behaviour',
        content: `<p>Present customer characteristics, feature preferences and relevant relationships.</p>`
      },
      {
        id: 'methodology',
        navTitle: 'Modelling',
        title: 'Predictive Modelling Approach',
        content: `<p>Explain the models, feature selection and training methodology.</p>`
      },
      {
        id: 'evaluation',
        navTitle: 'Evaluation',
        title: 'Evaluating Model Performance',
        content: `<p>Present your evaluation metrics, model comparisons and validation results.</p>`
      },
      {
        id: 'results',
        navTitle: 'Findings',
        title: 'Understanding Predicted Preferences',
        content: `<p>Explain the most important predictors and what the results reveal about customers.</p>`
      },
      {
        id: 'conclusion',
        navTitle: 'Conclusion',
        title: 'Conclusion and Limitations',
        content: `<p>Summarise the findings, limitations and potential business applications.</p>`
      },
      {
        id: 'resources',
        navTitle: 'Resources',
        title: 'Project Resources',
        content: `
          <p>View the project report below.</p>

          ${pdfViewer({
            file: 'documents/Car_Safety_Feature_Choice.pdf',
            title: 'Car Safety Features — Project Report',
            height: '800px',
          })}
        `
      }
    ]
  });
}