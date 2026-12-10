import { achievements } from '../data/achievements.js';
import { sectionHeading } from '../components/SectionHeading.js';
import { achievementCard } from '../components/AchievementCard.js';

export function renderAchievements(): string {
  const cards = achievements.map((achievement) => achievementCard(achievement)).join('\n');

  return `
  <section id="achievements" class="section">
    <div class="container">
      ${sectionHeading({ num: '04', title: 'Milestones Worth Remembering', titleId: 'Pencapaian yang Layak Dikenang' })}
${cards}
    </div>
  </section>`;
}
