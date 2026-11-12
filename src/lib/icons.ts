export const iconNames = [
  'mail',
  'phone',
  'github',
  'introduce',
  'projects',
  'career',
  'cert',
  'stack',
  'agent',
  'backend',
  'data',
  'tool',
  'chip',
] as const;

export type IconName = (typeof iconNames)[number];
