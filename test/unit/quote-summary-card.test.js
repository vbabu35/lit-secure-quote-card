import { html, fixture, expect, oneEvent } from '@open-wc/testing';
import '../../src/components/quote-summary-card.js';

describe('quote-summary-card', () => {
  it('renders sanitized plan data and passes automated WCAG accessibility checks', async () => {
    const el = await fixture(html`
      <quote-summary-card
        plan-name="Home Plus"
        monthly-premium="39.95"
        deductible="150"
        currency="EUR"
      ></quote-summary-card>
    `);

    const heading = el.shadowRoot.querySelector('h2');
    expect(heading.textContent.trim()).to.equal('Home Plus');
    await expect(el).to.be.accessible();
  });

  it('rejects unsafe characters and negative amounts via OWASP sanitizers', async () => {
    const el = await fixture(html`
      <quote-summary-card
        plan-name="<script>alert(1)</script>"
        monthly-premium="-99"
        currency="INVALID"
      ></quote-summary-card>
    `);

    expect(el.quoteSummary.planName).to.equal('Comprehensive Coverage');
    expect(el.quoteSummary.monthlyPremium).to.equal(0);
    expect(el.quoteSummary.currency).to.equal('EUR');
  });

  it('dispatches quote-selected event and updates aria-pressed when clicked', async () => {
    const el = await fixture(html`<quote-summary-card plan-name="Basic Plan"></quote-summary-card>`);
    const selectBtn = el.shadowRoot.querySelector('.btn-primary');

    expect(selectBtn.getAttribute('aria-pressed')).to.equal('false');

    setTimeout(() => selectBtn.click());
    const { detail } = await oneEvent(el, 'quote-selected');

    expect(detail.selected).to.be.true;
    expect(selectBtn.getAttribute('aria-pressed')).to.equal('true');
  });
});
