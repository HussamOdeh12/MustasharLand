import type { ProjectAchievementItem } from '@/src/content';
import type { BlueprintTone, BlueprintVariant } from '@/src/lib/home';

export type ProjectFilterKey = 'all' | 'project' | 'technical-support' | 'entity';

export function filterProjects(
  items: ProjectAchievementItem[],
  filter: ProjectFilterKey,
): ProjectAchievementItem[] {
  if (filter === 'all') return items;
  return items.filter((item) => item.kind === filter);
}

export function getProjectCardVisual(id: string): {
  variant: BlueprintVariant;
  tone: BlueprintTone;
} {
  switch (id) {
    case 'mbz-stadium':
      return { variant: 'stadium', tone: 'deep-green' };
    case 'meps-enoc-support':
      return { variant: 'municipal', tone: 'charcoal' };
    case 'private-villas-30':
      return { variant: 'villa', tone: 'sage' };
    case 'adssc':
      return { variant: 'network', tone: 'mid-green' };
    default:
      return { variant: 'survey', tone: 'green' };
  }
}

export function getTeamInitials(memberId: string): string {
  switch (memberId) {
    case 'amira-h':
      return 'AH';
    case 'mahmoud-saleh':
      return 'MS';
    case 'laila-t':
      return 'LT';
    default:
      return 'ML';
  }
}
