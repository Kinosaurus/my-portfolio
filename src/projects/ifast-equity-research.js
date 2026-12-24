import { createProjectLayout } from '../components/project-layout.js';
import {
  pdfViewer,
  excelViewer,
  websiteEmbed,
} from '../components/media-viewers.js';

export function ifastResearchPage() {
  return createProjectLayout({
    category: 'FINANCE & INVESTMENT',
    title: 'iFAST Equity Research Report',
    subtitle: 'Evaluating business performance, growth prospects and investment potential.',
    tags: ['Equity Research', 'Financial Analysis', 'Valuation'],
    backUrl: `${import.meta.env.BASE_URL}pages/finance/`,
    backLabel: 'Finance & Investment',

    overview: `
      This equity research project evaluates iFAST's business model,
      financial performance, competitive position and investment
      prospects to develop an informed investment thesis.
    `,

    sections: [
      {
        id: 'company',
        navTitle: 'Company Overview',
        title: 'Understanding iFAST',
        content: `<p>Introduce iFAST, its business segments, revenue model and geographical presence.</p>`
      },
      {
        id: 'industry',
        navTitle: 'Industry Analysis',
        title: 'Industry and Competitive Landscape',
        content: `<p>Discuss industry trends, competitors, market opportunities and risks.</p>`
      },
      {
        id: 'business',
        navTitle: 'Business Analysis',
        title: 'Business Model and Growth Drivers',
        content: `<p>Analyse the company's business model, competitive advantages and growth drivers.</p>`
      },
      {
        id: 'financials',
        navTitle: 'Financial Analysis',
        title: 'Historical Financial Performance',
        content: `<p>Present revenue, profitability, margins, cash flow and balance sheet analysis.</p>`
      },
      {
        id: 'forecast',
        navTitle: 'Forecasting',
        title: 'Financial Projections',
        content: `<p>Explain your assumptions and projected financial performance.</p>`
      },
      {
        id: 'valuation',
        navTitle: 'Valuation',
        title: 'Estimating Intrinsic Value',
        content: `<p>Present your valuation methodology, assumptions and valuation outputs.</p>`
      },
      {
        id: 'recommendation',
        navTitle: 'Recommendation',
        title: 'Investment Thesis',
        content: `<p>Present your investment recommendation, upside or downside potential and key risks.</p>`
      },
      {
        id: 'resources',
        navTitle: 'Resources',
        title: 'Research Materials',
        content: `
          <p>View the full iFAST equity research report below.</p>

          ${pdfViewer({
            file: 'documents/iFast_Research.pdf',
            title: 'iFAST Equity Research Report',
            height: '800px',
          })}

          ${excelViewer({
            file: 'documents/iFast_Valuation.xlsx',
            title: 'iFast — DCF Valuation Model',
            description: 'Download the Excel workbook to explore the FCFF forecast, WACC assumptions, reinvestment analysis and valuation sensitivities.',
          })}
        `
      }
    ]
  });
}