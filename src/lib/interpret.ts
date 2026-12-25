import type { TarotCard } from '../data/cards';
import type { Spread } from '../data/spreads';

export interface Drawn { position: string; card: TarotCard; reversed: boolean; }

export function interpret(spread: Spread, drawn: Drawn[], topic: string): string {
  const lines: string[] = [];
  lines.push(`# ${spread.name}`);
  lines.push('');
  lines.push('## Overview');
  const majors = drawn.filter(d => d.card.arcana === 'major').length;
  const minors = drawn.length - majors;
  const elems: Record<string, number> = {};
  drawn.forEach(d => { const e = d.card.element || 'spirit'; elems[e] = (elems[e] || 0) + 1; });
  const dominantEl = Object.entries(elems).sort((a, b) => b[1] - a[1])[0]?.[0] || 'spirit';
  lines.push(`You drew ${drawn.length} card(s): ${majors} Major Arcana and ${minors} Minor Arcana. ` +
    `The dominant element is ${dominantEl}, shaping the overall tone. ` +
    (topic && topic !== 'general' ? `The reading focuses on ${topic}.` : 'The reading is general in scope.'));
  lines.push('');
  lines.push('## Element balance');
  lines.push(Object.entries(elems).map(([e, n]) => `${e}: ${n}`).join(' · '));
  lines.push('');
  lines.push('## Card by card');
  drawn.forEach((d, i) => {
    const pos = spread.positions[i];
    const label = pos ? pos.label : `Position ${i + 1}`;
    const meaning = d.reversed ? d.card.reversed : d.card.upright;
    const area = topic === 'love' ? d.card.love : topic === 'career' ? d.card.career : topic === 'money' ? d.card.money : topic === 'growth' ? d.card.growth : d.card.general;
    lines.push(`### ${label} — ${d.card.name}${d.reversed ? ' (reversed)' : ''}`);
    lines.push(`Core: ${meaning}`);
    lines.push(`In this position: ${area}`);
    lines.push(`Keywords: ${d.card.keywords.join(', ')}.`);
    lines.push('');
  });
  lines.push('## Synthesis');
  const allKw = drawn.flatMap(d => d.card.keywords);
  const counts: Record<string, number> = {};
  allKw.forEach(k => { counts[k] = (counts[k] || 0) + 1; });
  const repeated = Object.entries(counts).filter(([, n]) => n > 1).map(([k]) => k);
  if (repeated.length) lines.push('Recurring themes: ' + repeated.join(', ') + '.');
  if (majors >= drawn.length / 2) lines.push('Major Arcana dominate: this reading touches deep life themes rather than daily details.');
  else lines.push('Minor Arcana dominate: practical, day-to-day matters are in focus.');
  lines.push('The cards suggest you reflect on the patterns above and choose one small, concrete action that honors them.');
  lines.push('');
  lines.push('## A note on reading tarot');
  lines.push('Tarot is a tool for reflection, storytelling and self-inquiry. It does not predict the future with certainty, diagnose health, or guarantee financial outcomes. Trust your own judgment and seek professional advice where needed.');
  return lines.join('\n');
}