
import { createProjectLayout } from '../components/project-layout.js';
import { pdfViewer, excelViewer, websiteEmbed} from '../components/media-viewers.js';


export function formfactorValuationPage() {
  const base = import.meta.env.BASE_URL;

  return createProjectLayout({
    category: 'EQUITY VALUATION · DISCOUNTED CASH FLOW',
    title: 'FormFactor — Intrinsic Valuation',
    subtitle:
      'Evaluating FormFactor’s long-term value through financial modelling, reinvestment analysis and discounted cash flow valuation.',

    tags: [
      'FCFF Valuation',
      'Financial Modelling',
      'Reverse DCF',
      'Semiconductor Equipment',
    ],

    backUrl: `${base}pages/finance/`,
    backLabel: 'Finance & Investment',

    overview:
      'A fundamental equity valuation of FormFactor, examining its historical financial performance, future growth opportunities and reinvestment requirements. The analysis uses a Damodaran-style discounted cash flow framework to estimate intrinsic value and assess the expectations embedded in the market price.',

    sections: [
      {
        id: 'company-overview',
        navTitle: 'Company Overview',
        eyebrow: '01 / BUSINESS',
        title: 'Understanding the business',
        content: `
          <p>
            FormFactor operates in the semiconductor testing industry,
            providing advanced probe cards and related technologies
            used to test semiconductor wafers during manufacturing.
          </p>
          <p>
            Its business is closely linked to semiconductor industry
            investment, technological complexity and demand for
            increasingly advanced chips.
          </p>
          <p><strong>Key areas examined:</strong></p>
          <ul>
            <li>Business model and product segments</li>
            <li>Semiconductor industry growth drivers</li>
            <li>Customer demand and qualification cycles</li>
            <li>Manufacturing capacity and facility investments</li>
          </ul>
        `,
      },

      {
        id: 'historical-performance',
        navTitle: 'Historical Financials',
        eyebrow: '02 / FINANCIAL ANALYSIS',
        title: 'Assessing historical performance',
        content: `
          <p>
            Historical financial statements are used to evaluate
            FormFactor’s revenue growth, operating profitability,
            capital intensity and working capital requirements.
          </p>
          <p>
            The analysis focuses on the relationship between
            revenue growth and the investment required to support
            future operations.
          </p>
          <ul>
            <li>Revenue and gross profit trends</li>
            <li>Operating expenses, including R&D</li>
            <li>Depreciation and capital expenditure</li>
            <li>Working capital and cash flow movements</li>
            <li>Operating lease obligations</li>
          </ul>
        `,
      },

      {
        id: 'forecast',
        navTitle: 'Forecast Assumptions',
        eyebrow: '03 / PROJECTIONS',
        title: 'Forecasting future operations',
        content: `
          <p>
            The forecast estimates FormFactor’s future operating
            performance and reinvestment needs, incorporating
            expectations for semiconductor demand and manufacturing
            capacity expansion.
          </p>
          <p>Key forecast drivers include:</p>
          <ul>
            <li>Revenue growth and operating margin assumptions</li>
            <li>Research and development expenditure</li>
            <li>Capital expenditure and depreciation</li>
            <li>Working capital investment</li>
            <li>Operating lease liabilities and payments</li>
          </ul>
          <p>
            The model also considers the potential impact of
            FormFactor’s manufacturing expansion and customer
            qualification activities at its Farmers Branch facility.
          </p>
        `,
      },

      {
        id: 'cost-of-capital',
        navTitle: 'Cost of Capital',
        eyebrow: '04 / DISCOUNT RATE',
        title: 'Estimating the cost of capital',
        content: `
          <p>
            The weighted average cost of capital (WACC) is used
            to discount projected free cash flows to the firm.
            The calculation incorporates the risk-free rate,
            equity risk premium, business risk and cost of debt.
          </p>
          <ul>
            <li>Risk-free rate</li>
            <li>Equity risk premium</li>
            <li>Industry asset beta and relevered beta</li>
            <li>Cost of equity using CAPM</li>
            <li>Pre-tax and after-tax cost of debt</li>
            <li>Target capital structure</li>
          </ul>
        `,
      },

      {
        id: 'dcf-valuation',
        navTitle: 'DCF Valuation',
        eyebrow: '05 / INTRINSIC VALUE',
        title: 'Valuing the business',
        content: `
          <p>
            FormFactor is valued using a discounted cash flow
            approach based on free cash flow to the firm (FCFF).
            Projected cash flows are discounted using WACC,
            with terminal value estimated using a perpetual
            growth framework.
          </p>
          <p>
            The preliminary model estimates an intrinsic value
            of <strong>$58.97 per share</strong>.
          </p>
          <p>
            The valuation examines the sensitivity of intrinsic
            value to revenue growth, operating margins,
            reinvestment requirements, WACC and terminal growth.
          </p>
          <p><em>Final valuation tables, forecast figures and sensitivity analysis to be added.</em></p>
        `,
      },

      {
        id: 'reverse-dcf',
        navTitle: 'Reverse DCF',
        eyebrow: '06 / MARKET EXPECTATIONS',
        title: 'What does the market price imply?',
        content: `
          <p>
            A reverse DCF is used to assess the operating
            performance implied by FormFactor’s prevailing
            market valuation.
          </p>
          <p>
            The analysis compares the assumptions required
            to justify the market price against the forecasts
            used in the intrinsic valuation.
          </p>
          <p>
            The model also examines the implications of a
            perpetual growth assumption of 3% over the
            FY2027–FY2031 forecast period.
          </p>
          <p><em>Final market-implied growth assumptions and reverse DCF results to be added.</em></p>
        `,
      },

      {
        id: 'conclusion',
        navTitle: 'Investment Conclusion',
        eyebrow: '07 / KEY TAKEAWAYS',
        title: 'Valuation implications and risks',
        content: `
          <p>
            The final assessment considers whether FormFactor’s
            expected growth and future cash flow generation
            justify its market valuation.
          </p>
          <p><strong>Key considerations:</strong></p>
          <ul>
            <li>Semiconductor industry growth and demand cycles</li>
            <li>Customer qualification and production ramp-up risks</li>
            <li>Manufacturing expansion and capital expenditure</li>
            <li>R&D investment and long-term profitability</li>
            <li>Valuation sensitivity to WACC and terminal growth</li>
          </ul>
          <p><em>Final investment conclusion to be added following completion of the valuation model.</em></p>
        `,
      },

      {
        id: 'resources',
        navTitle: 'Research Materials',
        eyebrow: '08 / PROJECT DOCUMENTATION',
        title: 'Valuation Model & Research Report',
        content: `
          <p>
            View the supporting FormFactor valuation report below.
          </p>

          ${pdfViewer({
            file: 'documents/FormFactor_Report.pdf',
            title: 'FormFactor — Intrinsic Valuation Report',
            height: '800px',
        })}
        `,
      },
    ],
  });
}
