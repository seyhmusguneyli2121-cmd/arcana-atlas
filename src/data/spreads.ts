export interface SpreadPosition { key: string; label: string; hint: string; }
export interface Spread {
  id: string;
  name: string;
  description: string;
  count: number;
  positions: SpreadPosition[];
  topic?: 'love' | 'career' | 'money' | 'growth' | 'general';
}

const P = (k: string, label: string, hint: string): SpreadPosition => ({ key: k, label, hint });

export const SPREADS: Spread[] = [
  { id: 'daily', name: 'Daily Card', description: 'One card to guide your day.', count: 1, positions: [P('card','Today','The energy of the day')], topic: 'general' },
  { id: 'yesno', name: 'Yes or No', description: 'A direct answer with nuance.', count: 1, positions: [P('answer','Answer','Yes, no, or maybe')], topic: 'general' },
  { id: 'ppf', name: 'Past, Present, Future', description: 'A three-card timeline.', count: 3, positions: [P('past','Past','What led here'), P('present','Present','Where you stand'), P('future','Future','What is emerging')] },
  { id: 'three', name: 'Three Card Spread', description: 'Situation, action, outcome.', count: 3, positions: [P('situation','Situation','The core issue'), P('action','Action','What to do'), P('outcome','Outcome','Likely result')] },
  { id: 'five', name: 'Five Card Spread', description: 'A fuller picture.', count: 5, positions: [P('center','Center','Core theme'), P('above','Above','Conscious mind'), P('below','Below','Subconscious'), P('left','Left','Past influence'), P('right','Right','Future influence')] },
  { id: 'seven', name: 'Seven Card Spread', description: 'Deep dive into a matter.', count: 7, positions: [P('1','Position 1','Core situation'), P('2','Position 2','Challenge'), P('3','Position 3','Past'), P('4','Position 4','Future'), P('5','Position 5','Above'), P('6','Position 6','Below'), P('7','Position 7','Advice')] },
  { id: 'celtic', name: 'Celtic Cross', description: 'The classic ten-card spread.', count: 10, positions: [
    P('present','Present','The present situation'), P('challenge','Challenge','What crosses you'), P('crown','Crown','Best outcome'), P('base','Base','Foundation'), P('past','Past','Recent past'), P('future','Future','Near future'),
    P('self','Self','Your attitude'), P('env','Environment','External influences'), P('hopes','Hopes/Fears','Hopes and fears'), P('outcome','Outcome','Final outcome')] },
  { id: 'love', name: 'Love Spread', description: 'Insight into romance.', count: 5, positions: [P('you','You','Your feelings'), P('them','Them','Their feelings'), P('bond','Bond','The connection'), P('challenge','Challenge','Obstacles'), P('future','Future','Where it heads')], topic: 'love' },
  { id: 'compat', name: 'Relationship Compatibility', description: 'Compare two people.', count: 6, positions: [P('you','You','Your nature'), P('them','Them','Their nature'), P('strength','Strength','Shared strength'), P('friction','Friction','Friction point'), P('advice','Advice','Advice'), P('outcome','Outcome','Potential')] , topic: 'love' },
  { id: 'career', name: 'Career Spread', description: 'Professional direction.', count: 5, positions: [P('current','Current','Current state'), P('strength','Strength','Your strengths'), P('obstacle','Obstacle','Blockers'), P('opportunity','Opportunity','Next opening'), P('advice','Advice','Guidance')], topic: 'career' },
  { id: 'growth', name: 'Personal Growth', description: 'Inner development.', count: 5, positions: [P('self','Self','Who you are now'), P('shadow','Shadow','Hidden side'), P('lesson','Lesson','Current lesson'), P('action','Action','Next step'), P('outcome','Outcome','Growth result')], topic: 'growth' },
  { id: 'weekly', name: 'Weekly Spread', description: 'Seven days, seven cards.', count: 7, positions: [P('mon','Monday',''), P('tue','Tuesday',''), P('wed','Wednesday',''), P('thu','Thursday',''), P('fri','Friday',''), P('sat','Saturday',''), P('sun','Sunday','')] },
  { id: 'monthly', name: 'Monthly Spread', description: 'Four weeks of guidance.', count: 4, positions: [P('w1','Week 1',''), P('w2','Week 2',''), P('w3','Week 3',''), P('w4','Week 4','')] },
  { id: 'yearly', name: 'Yearly Spread', description: 'Twelve months ahead.', count: 12, positions: Array.from({length:12},(_,i)=>P('m'+(i+1), `Month ${i+1}`, '')) },
  { id: 'decision', name: 'Decision Making', description: 'Compare two paths.', count: 6, positions: [P('situation','Situation','The decision'), P('pathA','Path A','Option one'), P('pathB','Path B','Option two'), P('hidden','Hidden','Unseen factor'), P('advice','Advice','Guidance'), P('outcome','Outcome','Best outcome')] },
  { id: 'custom', name: 'Custom Spread', description: 'Define your own positions.', count: 0, positions: [] },
];

export function getSpread(id: string) { return SPREADS.find(s => s.id === id); }