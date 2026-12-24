
import { createProjectLayout } from '../components/project-layout.js';

export function drivingTheoryRagPage() {
  const base = import.meta.env.BASE_URL;

  return createProjectLayout({
    category: 'AI & AUTOMATION · RETRIEVAL-AUGMENTED GENERATION',
    title: 'Driving Theory Handbook RAG Application',
    subtitle: 'Making driving theory knowledge more accessible through retrieval-augmented generation.',
    
    tags: [
      'Artificial Intelligence',
      'Retrieval-Augmented Generation',
      'Natural Language Processing'
    ],

    overview: `
      Developing an AI-powered application that uses the driving theory
      handbook as its knowledge base. The application retrieves relevant
      handbook information to provide users with context-aware answers
      to driving theory questions.
    `,

    backUrl: `${base}pages/ai-automation/`,
    backLabel: 'AI & Automation',

    sections: [
      {
        id: 'problem',
        navTitle: 'Problem Statement',
        eyebrow: '01 · THE CHALLENGE',
        title: 'Making handbook information easier to access',
        content: `
          <p>
            Driving theory handbooks contain important information
            that learners need to understand and retain. However,
            finding specific information across lengthy handbook
            material can be time-consuming.
          </p>

          <p>
            This project explores how a retrieval-augmented generation
            system can make this information easier to retrieve and
            understand through natural-language questions.
          </p>
        `
      },

      {
        id: 'approach',
        navTitle: 'Technical Approach',
        eyebrow: '02 · METHODOLOGY',
        title: 'Combining information retrieval with generative AI',
        content: `
          <p>
            The application is designed around a retrieval-augmented
            generation workflow, using the driving theory handbook
            as its reference knowledge base.
          </p>

          <p>
            Rather than relying solely on a language model's
            pre-existing knowledge, the system retrieves relevant
            handbook content to provide context for generating
            responses.
          </p>

          <p>
            <!-- Add your actual document processing, chunking,
                 embedding and retrieval methods here. -->
          </p>
        `
      },

      {
        id: 'application',
        navTitle: 'Application',
        eyebrow: '03 · IMPLEMENTATION',
        title: 'An interactive driving theory assistant',
        content: `
          <p>
            The intended application allows users to ask questions
            about driving theory and receive answers grounded in
            relevant handbook information.
          </p>

          <p>
            <!-- Add screenshots and details of the completed
                 application's features here. -->
          </p>
        `
      },

      {
        id: 'learnings',
        navTitle: 'Learnings & Improvements',
        eyebrow: '04 · REFLECTION',
        title: 'Exploring the potential of RAG systems',
        content: `
          <p>
            <!-- Add your key technical challenges, evaluation
                 findings and potential improvements here. -->
          </p>
        `
      }
    ]
  });
}
