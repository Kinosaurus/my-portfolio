import { createProjectLayout } from '../components/project-layout.js';

export function nebulaHackathonPage() {
  return createProjectLayout({
    category: 'DATA SCIENCE & MACHINE LEARNING',
    title: 'Nebula Hackathon',
    subtitle: 'Developing a solution through collaborative problem-solving and technical experimentation.',
    tags: ['Hackathon', 'Data Science', 'Innovation'],
    backUrl: `${import.meta.env.BASE_URL}pages/data-science/`,
    backLabel: 'Data Science & Machine Learning',

    overview: `
      This project documents my participation in the Nebula Hackathon,
      including the challenge, solution development, technical approach
      and final outcomes.
    `,

    sections: [
      {
        id: 'challenge',
        navTitle: 'The Challenge',
        title: 'Understanding the Challenge',
        content: `<p>Introduce the hackathon, its objectives and the problem statement.</p>`
      },
      {
        id: 'ideation',
        navTitle: 'Ideation',
        title: 'Developing the Solution',
        content: `<p>Explain the brainstorming process, proposed ideas and chosen solution.</p>`
      },
      {
        id: 'methodology',
        navTitle: 'Methodology',
        title: 'Technical Approach',
        content: `<p>Describe the technologies, frameworks and analytical methods used.</p>`
      },
      {
        id: 'implementation',
        navTitle: 'Implementation',
        title: 'Building the Prototype',
        content: `<p>Show how the solution was developed and implemented.</p>`
      },
      {
        id: 'results',
        navTitle: 'Results',
        title: 'Final Solution',
        content: `<p>Showcase the final prototype, demonstration and outcomes.</p>`
      },
      {
        id: 'contribution',
        navTitle: 'My Contribution',
        title: 'My Role in the Team',
        content: `<p>Explain your individual responsibilities and contributions.</p>`
      },
      {
        id: 'reflection',
        navTitle: 'Reflection',
        title: 'Lessons and Takeaways',
        content: `<p>Discuss challenges, lessons learned and potential improvements.</p>`
      },
      {
        id: 'resources',
        navTitle: 'Resources',
        title: 'Project Resources',
        content: `<p>Add your repository, presentation and project materials.</p>`
      }
    ]
  });
}