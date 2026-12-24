import { createProjectLayout } from '../components/project-layout.js';

export function asahiResearchPage() {
  return createProjectLayout({
    category: 'FINANCE & INVESTMENT',
    title: 'Asahi Group Equity Research Report',
    subtitle: 'Analysing corporate performance, industry dynamics and investment value.',
    tags: ['Equity Research', 'Financial Modelling', 'Valuation'],
    backUrl: `${import.meta.env.BASE_URL}pages/finance/`,
    backLabel: 'Finance & Investment',

    overview: `
      This project examines Asahi Group's business operations,
      financial performance, competitive positioning and future
      growth prospects to assess its investment potential.
    `,

    sections: [
      {
        id: 'company',
        navTitle: 'Company Overview',
        title: 'Understanding Asahi Group',
        content: `<p>Introduce the company, its products, business segments and geographical exposure.</p>`
      },
      {
        id: 'industry',
        navTitle: 'Industry Analysis',
        title: 'Industry and Competitive Landscape',
        content: `<p>Discuss the beverage industry, competitive environment and relevant market trends.</p>`
      },
      {
        id: 'business',
        navTitle: 'Business Analysis',
        title: 'Business Strategy and Growth Drivers',
        content: `<p>Analyse the company's strategy, brand portfolio and growth opportunities.</p>`
      },
      {
        id: 'financials',
        navTitle: 'Financial Analysis',
        title: 'Historical Financial Performance',
        content: `<p>Analyse revenue, operating margins, profitability, cash flows and financial position.</p>`
      },
      {
        id: 'forecast',
        navTitle: 'Forecasting',
        title: 'Future Financial Performance',
        content: `<p>Explain your revenue, margin and cash flow forecasts.</p>`
      },
      {
        id: 'valuation',
        navTitle: 'Valuation',
        title: 'Intrinsic Valuation',
        content: `<p>Present your valuation model, assumptions, discount rate and valuation results.</p>`
      },
      {
        id: 'recommendation',
        navTitle: 'Recommendation',
        title: 'Investment Recommendation',
        content: `<p>Summarise your investment thesis, valuation conclusion and key risks.</p>`
      },
      {
        id: 'resources',
        navTitle: 'Resources',
        title: 'Research Materials',
        content: `
          <p>View the full iFAST equity research report below.</p>

          ${pdfViewer({
            file: 'documents/Asahi_Research.pdf',
            title: 'iFAST Equity Research Report',
            height: '800px',
          })}

          ${excelViewer({
            file: 'documents/Asahi_Valuation.xlsx',
            title: 'Asahi — DCF Valuation Model',
            description: 'Download the Excel workbook to explore the FCFF forecast, WACC assumptions, reinvestment analysis and valuation sensitivities.',
          })}          
        `
      }
    ]
  });
}