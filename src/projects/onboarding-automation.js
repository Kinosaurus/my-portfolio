import { createProjectLayout } from '../components/project-layout.js';

export function onboardingAutomationPage() {
  return createProjectLayout({
    category: 'AI & AUTOMATION',
    title: 'Automating Onboarding Pipeline',
    subtitle: 'Streamlining onboarding workflows through automation and intelligent process design.',
    tags: ['AI Automation', 'Workflow Automation', 'Process Optimisation'],
    backUrl: `${import.meta.env.BASE_URL}pages/ai-automation/`,
    backLabel: 'AI & Automation',

    overview: `
      This project explores how automation can streamline an
      onboarding pipeline by reducing manual tasks, improving
      workflow efficiency and creating a more consistent process.
    `,

    sections: [
      {
        id: 'problem',
        navTitle: 'Problem Statement',
        title: 'Understanding the Onboarding Process',
        content: `<p>Describe the existing onboarding workflow, its inefficiencies and the problems you aim to address.</p>`
      },
      {
        id: 'workflow',
        navTitle: 'Workflow Design',
        title: 'Mapping the Automation Pipeline',
        content: `<p>Show the original workflow and explain your proposed automated process.</p>`
      },
      {
        id: 'architecture',
        navTitle: 'System Architecture',
        title: 'Designing the Solution',
        content: `<p>Describe the system architecture, integrations, tools and technologies involved.</p>`
      },
      {
        id: 'implementation',
        navTitle: 'Implementation',
        title: 'Building the Automation',
        content: `<p>Explain how the automation was implemented, including triggers, actions and data flows.</p>`
      },
      {
        id: 'ai',
        navTitle: 'AI Integration',
        title: 'Applying AI to the Workflow',
        content: `<p>Explain how AI is incorporated into the process, if applicable.</p>`
      },
      {
        id: 'results',
        navTitle: 'Results',
        title: 'Evaluating the Impact',
        content: `<p>Present improvements in processing time, accuracy, efficiency or other relevant metrics.</p>`
      },
      {
        id: 'discussion',
        navTitle: 'Discussion',
        title: 'Limitations and Considerations',
        content: `<p>Discuss reliability, exception handling, scalability and potential risks.</p>`
      },
      {
        id: 'conclusion',
        navTitle: 'Conclusion',
        title: 'Future Improvements',
        content: `<p>Summarise the project and identify opportunities for further automation.</p>`
      },
      {
        id: 'resources',
        navTitle: 'Resources',
        title: 'Project Resources',
        content: `<p>Add workflow diagrams, code, documentation and demonstrations.</p>`
      }
    ]
  });
}