
import { createProjectLayout } from '../components/project-layout.js';

import {
  githubCard,
  externalProjectLink,
} from '../components/media-viewers.js';

export function fplDashboardPage() {
  const base = import.meta.env.BASE_URL;

  return createProjectLayout({
    category: 'FOOTBALL ANALYTICS · FANTASY PREMIER LEAGUE',
    title: 'FPL Dashboard',
    subtitle: 'Using football data to explore player performance, team statistics and Fantasy Premier League trends.',

    tags: [
      'Football Analytics',
      'Data Visualisation',
      'Fantasy Premier League'
    ],

    overview: `
      Developing a dashboard to analyse Fantasy Premier League
      player performance, team statistics and gameweek trends.
      The project explores how football data can be transformed
      into useful insights to support FPL decision-making.
    `,

    backUrl: `${base}pages/football/`,
    backLabel: 'Football Analytics',

    sections: [
      {
        id: 'objective',
        navTitle: 'Project Objective',
        eyebrow: '01 · THE OBJECTIVE',
        title: 'Turning football statistics into actionable insights',
        content: `
          <p>
            Fantasy Premier League decisions involve evaluating
            player performances, comparing statistics and
            identifying potential opportunities across gameweeks.
          </p>

          <p>
            This project aims to bring relevant FPL data together
            in a dashboard that makes player and team analysis
            easier to explore.
          </p>
        `
      },

      {
        id: 'data',
        navTitle: 'Data & Methodology',
        eyebrow: '02 · DATA',
        title: 'Working with Fantasy Premier League data',
        content: `
          <p>
            The dashboard uses football-related data to explore
            player performance and team statistics.
          </p>

          <p>
            <!-- Add your actual data sources, variables,
                 cleaning and processing methods here. -->
          </p>
        `
      },

      {
        id: 'dashboard',
        navTitle: 'Dashboard Features',
        eyebrow: '03 · VISUALISATION',
        title: 'Exploring player and team performance',
        content: `
          <p>
            The dashboard is intended to make FPL statistics
            easier to compare and interpret through interactive
            data visualisations.
          </p>

          ${externalProjectLink({
            url: 'https://kino-fpl-db-2627.streamlit.app/',
            label: 'Open Live FPL Dashboard',
            description: 'Launch the interactive dashboard in a new tab.',
          })}
        `
      },

      {
        id: 'insights',
        navTitle: 'Analysis & Insights',
        eyebrow: '04 · FINDINGS',
        title: 'Applying data to FPL decision-making',
        content: `
          <p>
            <!-- Add actual analytical findings, player comparisons,
                 trends and conclusions once available. -->
          </p>
        `
      },

      {
        id: 'learnings',
        navTitle: 'Learnings & Improvements',
        eyebrow: '05 · REFLECTION',
        title: 'Developing football analytics capabilities',
        content: `
          <p>
            <!-- Add technical challenges, lessons learned
                 and possible future improvements here. -->
          </p>

          ${githubCard({
            url: 'https://github.com/Kinosaurus/FPL-26-27-Dashboard',
            title: 'FPL Dashboard Repository',
            description: 'Explore the source code, data processing and dashboard implementation.',
          })}
        `
      }
    ]
  });
}
