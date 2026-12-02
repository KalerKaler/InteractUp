export interface StaircaseTile {
  id: string;
  front: {
    label: string;
    icon?: React.ReactNode;
    variant: 'streak' | 'certificate' | 'event' | 'badge';
  };
  back: {
    title: string;
    description: string;
    meta?: string;
    cta?: { label: string; href: string };
  };
}

const streakIcons = {
  streak: '📅',
  certificate: '🏆',
  badge: '🔥',
  event: '🎪',
};

export const streakData: StaircaseTile[] = [
  // Streak days 1-47
  ...Array.from({ length: 47 }, (_, i) => {
    const day = i + 1;
    const isMilestone = [7, 14, 21, 30, 45].includes(day);
    return {
      id: `day-${day}`,
      front: {
        label: `Day ${day}`,
        icon: streakIcons.streak,
        variant: (isMilestone ? 'badge' : 'streak') as StaircaseTile['front']['variant'],
      },
      back: {
        title: `Day ${day}`,
        description: isMilestone ? `${day} day streak! ${day === 7 ? 'Week warrior' : day === 14 ? 'Two weeks strong' : day === 21 ? 'Three weeks in' : day === 30 ? 'Monthly master' : '45 days unstoppable'}!` : `Completed your daily 30-second challenge`,
        meta: `2024-${String(Math.floor(day / 28) + 1).padStart(2, '0')}-${String((day % 28) + 1).padStart(2, '0')}`,
      },
    };
  }),
  // Certificates
  {
    id: 'cert-1',
    front: { label: '7-Day Streak', icon: streakIcons.certificate, variant: 'certificate' as const },
    back: { title: 'Week Warrior', description: '7 consecutive days of daily practice', meta: 'Earned Jan 15, 2024' },
  },
  {
    id: 'cert-2',
    front: { label: '14-Day Streak', icon: streakIcons.certificate, variant: 'certificate' as const },
    back: { title: 'Fortnight Fighter', description: '14 consecutive days of daily practice', meta: 'Earned Jan 22, 2024' },
  },
  {
    id: 'cert-3',
    front: { label: '30-Day Streak', icon: streakIcons.certificate, variant: 'certificate' as const },
    back: { title: 'Monthly Master', description: '30 consecutive days of daily practice', meta: 'Earned Feb 7, 2024' },
  },
  {
    id: 'cert-4',
    front: { label: '60-Day Streak', icon: streakIcons.certificate, variant: 'certificate' as const },
    back: { title: 'Diamond Discipline', description: '60 consecutive days of daily practice', meta: 'Earned Mar 9, 2024' },
  },
  {
    id: 'cert-5',
    front: { label: '100-Day Streak', icon: streakIcons.certificate, variant: 'certificate' as const },
    back: { title: 'Century Club', description: '100 consecutive days of daily practice', meta: 'Earned Apr 18, 2024' },
  },
  // Badges
  {
    id: 'badge-1',
    front: { label: 'First Words', icon: streakIcons.badge, variant: 'badge' as const },
    back: { title: 'First Words', description: 'Completed your very first challenge', meta: 'Day 1' },
  },
  {
    id: 'badge-2',
    front: { label: 'Early Bird', icon: streakIcons.badge, variant: 'badge' as const },
    back: { title: 'Early Bird', description: 'Practiced before 8 AM for a week', meta: 'Week 2' },
  },
  {
    id: 'badge-3',
    front: { label: 'Night Owl', icon: streakIcons.badge, variant: 'badge' as const },
    back: { title: 'Night Owl', description: 'Practiced after 10 PM for a week', meta: 'Week 3' },
  },
  {
    id: 'badge-4',
    front: { label: 'Weekend Warrior', icon: streakIcons.badge, variant: 'badge' as const },
    back: { title: 'Weekend Warrior', description: 'Never missed a weekend', meta: 'Month 1' },
  },
  {
    id: 'badge-5',
    front: { label: 'Comeback Kid', icon: streakIcons.badge, variant: 'badge' as const },
    back: { title: 'Comeback Kid', description: 'Restarted streak after a break', meta: 'Day 22' },
  },
  {
    id: 'badge-6',
    front: { label: 'Perfect Week', icon: streakIcons.badge, variant: 'badge' as const },
    back: { title: 'Perfect Week', description: '7 days, 7 challenges, 0 misses', meta: 'Week 4' },
  },
  {
    id: 'badge-7',
    front: { label: 'Voice of the Week', icon: streakIcons.badge, variant: 'badge' as const },
    back: { title: 'Voice of the Week', description: 'Top rated by peers this week', meta: 'Week 6' },
  },
  {
    id: 'badge-8',
    front: { label: 'Streak Savior', icon: streakIcons.badge, variant: 'badge' as const },
    back: { title: 'Streak Savior', description: 'Completed challenge with 1 min to spare', meta: 'Day 38' },
  },
];