'use client';

import { useId, useState } from 'react';
import Icon from './Icon';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const packs = resellerConfig.packages;
const perCredit = (p) => p.price / p.credits;

/** Pick a credit pack and see the total, the cost per credit and what it covers. */
export function PackPicker() {
  const [i, setI] = useState(Math.min(1, packs.length - 1));
  const id = useId();
  const pack = packs[i];
  const msg = whatsappMessages.reseller(pack.credits, formatMoney(pack.price));

  return (
    <div className="pack">
      <div className="pack__left">
        <label htmlFor={`${id}-range`} className="pack__label">Pick a credit pack</label>
        <div className="pack__chips" role="group" aria-label="Credit packs">
          {packs.map((p, n) => (
            <button key={p.credits} type="button" className={`chip${n === i ? ' chip--active' : ''}`} aria-pressed={n === i} onClick={() => setI(n)}>
              {p.credits} credits
            </button>
          ))}
        </div>
        <input
          id={`${id}-range`}
          className="range"
          type="range"
          min={0}
          max={packs.length - 1}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-valuetext={`${pack.credits} credits for ${formatMoney(pack.price)}`}
          style={{ '--fill': `${(i / (packs.length - 1)) * 100}%` }}
        />
        <dl className="pack__facts">
          <div><dt>Equals</dt><dd>{pack.credits} months on one screen</dd></div>
          <div><dt>That is</dt><dd>{Math.floor(pack.credits / 12)} customers on a 12-month plan</dd></div>
          <div><dt>Or</dt><dd>{Math.floor(pack.credits / 3)} customers on a 3-month plan</dd></div>
        </dl>
      </div>
      <div className="pack__right" aria-live="polite">
        <span className="pack__kicker"><Icon name="coins" /> Pack price</span>
        <span className="pack__price">{formatMoney(pack.price)}</span>
        <span className="pack__per">{formatMoney(Math.round(perCredit(pack) * 100) / 100)} for each credit</span>
        <a className="btn btn--wa btn--block" href={whatsappUrl(msg)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Get {pack.credits} credits<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
        </a>
        <p className="pack__note">{resellerConfig.creditMeaning}. You settle payment and get panel access in the chat.</p>
      </div>
    </div>
  );
}

/** Estimate monthly margin from client count and the reseller's own price. */
export function ProfitCalculator() {
  const id = useId();
  const [clients, setClients] = useState(25);
  const [charge, setCharge] = useState(15);
  const [packIdx, setPackIdx] = useState(0);
  const pack = packs[packIdx];
  const cost = perCredit(pack); // cost of one client-month
  const revenue = clients * charge;
  const spend = clients * cost;
  const margin = revenue - spend;
  const months = Math.floor(pack.credits / Math.max(clients, 1));

  const num = (setter, min, max) => (e) => {
    const v = Number(e.target.value);
    if (Number.isNaN(v)) return;
    setter(Math.max(min, Math.min(max, v)));
  };

  return (
    <div className="calc">
      <div className="calc__inputs">
        <div className="field">
          <label htmlFor={`${id}-clients`}>How many customers (one screen each)</label>
          <input id={`${id}-clients`} type="number" inputMode="numeric" min={1} max={600} value={clients} onChange={num(setClients, 1, 600)} />
          <input className="range" type="range" min={1} max={200} value={Math.min(clients, 200)} onChange={num(setClients, 1, 600)} aria-label="Number of customers" style={{ '--fill': `${(Math.min(clients, 200) / 200) * 100}%` }} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-charge`}>What you charge each customer a month (USD)</label>
          <input id={`${id}-charge`} type="number" inputMode="decimal" min={1} max={100} step="0.5" value={charge} onChange={num(setCharge, 1, 100)} />
          <span className="field__hint">Your prices are yours to set. This is only an illustration.</span>
        </div>
        <div className="field">
          <label htmlFor={`${id}-pack`}>Pack you would buy</label>
          <select id={`${id}-pack`} value={packIdx} onChange={(e) => setPackIdx(Number(e.target.value))}>
            {packs.map((p, n) => (
              <option key={p.credits} value={n}>{p.credits} credits — {formatMoney(p.price)}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="calc__out" aria-live="polite">
        <div className="calc__row"><span>Money in each month</span><strong>{formatMoney(Math.round(revenue * 100) / 100)}</strong></div>
        <div className="calc__row"><span>Cost of {clients} credits</span><strong>−{formatMoney(Math.round(spend * 100) / 100)}</strong></div>
        <div className="calc__row calc__row--total"><span>Likely monthly margin</span><strong className={margin < 0 ? 'is-neg' : ''}>{formatMoney(Math.round(margin * 100) / 100)}</strong></div>
        <p className="calc__note">
          {months > 0 ? `This pack supplies these customers for roughly ${months} month${months > 1 ? 's' : ''}.` : 'This pack holds fewer credits than you have customers for a single month.'} Only an estimate: your own costs and taxes are not counted.
        </p>
      </div>
    </div>
  );
}
