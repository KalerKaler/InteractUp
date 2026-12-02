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

const eventIcons = {
  event: '🎪',
  masterclass: '🎓',
  workshop: '🛠️',
  social: '🍕',
};

export const eventData: StaircaseTile[] = [
  {
    id: 'evt-1',
    front: { label: 'React Masterclass', icon: eventIcons.masterclass, variant: 'event' },
    back: {
      title: 'Advanced React Patterns',
      description: 'With Framer Motion core team member. Compound components, state machines, animation orchestration.',
      meta: 'Dec 20, 7:00 PM IST • 90 min',
      cta: { label: 'RSVP', href: '#' },
    },
  },
  {
    id: 'evt-2',
    front: { label: 'Founder AMA', icon: eventIcons.event, variant: 'event' },
    back: {
      title: 'Ask Me Anything: Building in Public',
      description: 'Serial founder shares journey from dorm room to Series A. Live Q&A, no slides.',
      meta: 'Dec 22, 8:00 PM IST • 60 min',
      cta: { label: 'RSVP', href: '#' },
    },
  },
  {
    id: 'evt-3',
    front: { label: 'Design Workshop', icon: eventIcons.workshop, variant: 'event' },
    back: {
      title: 'Design Systems from Scratch',
      description: 'Hands-on workshop: tokens, components, documentation. Figma file included.',
      meta: 'Dec 27, 10:00 AM IST • 3 hrs',
      cta: { label: 'Join', href: '#' },
    },
  },
  {
    id: 'evt-4',
    front: { label: 'Open Mic Night', icon: eventIcons.social, variant: 'event' },
    back: {
      title: 'Speak Booth Open Mic',
      description: 'No judges. No scores. Just voices. Bring a story, poem, or 30-sec challenge.',
      meta: 'Every Friday, 9:00 PM IST',
      cta: { label: 'Join', href: '#' },
    },
  },
  {
    id: 'evt-5',
    front: { label: 'AI & Voice', icon: eventIcons.masterclass, variant: 'event' },
    back: {
      title: 'Voice AI: The Next Interface',
      description: 'How LLMs are changing speech interfaces. Demo: real-time voice cloning, emotion detection.',
      meta: 'Jan 5, 7:00 PM IST • 90 min',
      cta: { label: 'RSVP', href: '#' },
    },
  },
  {
    id: 'evt-6',
    front: { label: 'Pitch Practice', icon: eventIcons.workshop, variant: 'event' },
    back: {
      title: 'Launch Pad Pitch Night',
      description: 'Current cohort pitches to angels. Watch, learn, network. Feedback session included.',
      meta: 'Jan 10, 6:00 PM IST • 2 hrs',
      cta: { label: 'Attend', href: '#' },
    },
  },
  {
    id: 'evt-7',
    front: { label: 'Alumni Mixer', icon: eventIcons.social, variant: 'event' },
    back: {
      title: 'InteractUp Alumni Meetup',
      description: '5000+ builders, one room (virtual). Breakout rooms by batch, interest, geography.',
      meta: 'Jan 15, 8:00 PM IST',
      cta: { label: 'Join', href: '#' },
    },
  },
  {
    id: 'evt-8',
    front: { label: 'Storytelling', icon: eventIcons.masterclass, variant: 'event' },
    back: {
      title: 'Narrative Design for Builders',
      description: 'Pixar story spine applied to product. Make users the hero. Your product the magic sword.',
      meta: 'Jan 20, 7:00 PM IST • 90 min',
      cta: { label: 'RSVP', href: '#' },
    },
  },
  {
    id: 'evt-9',
    front: { label: 'Growth Hacking', icon: eventIcons.workshop, variant: 'event' },
    back: {
      title: 'Zero to First 1000 Users',
      description: 'Tactical playbook: content, community, cold outreach, referrals. Template pack included.',
      meta: 'Jan 25, 10:00 AM IST • 3 hrs',
      cta: { label: 'Join', href: '#' },
    },
  },
  {
    id: 'evt-10',
    front: { label: 'New Year Kickoff', icon: eventIcons.social, variant: 'event' },
    back: {
      title: '2025 Vision Board Session',
      description: 'Set intentions. Share goals. Find accountability partners. Guided reflection + breakout.',
      meta: 'Jan 1, 11:00 AM IST • 2 hrs',
      cta: { label: 'Join', href: '#' },
    },
  },
  {
    id: 'evt-11',
    front: { label: 'Fundraising', icon: eventIcons.masterclass, variant: 'event' },
    back: {
      title: 'Seed Fundraising Masterclass',
      description: 'Deck teardowns, term sheet walkthrough, investor psychology. From pre-seed to Series A.',
      meta: 'Feb 3, 7:00 PM IST • 90 min',
      cta: { label: 'RSVP', href: '#' },
    },
  },
  {
    id: 'evt-12',
    front: { label: 'Community Demo Day', icon: eventIcons.event, variant: 'event' },
    back: {
      title: 'Monthly Community Demo Day',
      description: 'Builders ship. Community roasts (kindly). Best demo wins mentorship session.',
      meta: 'Last Saturday, 4:00 PM IST • Monthly',
      cta: { label: 'Demo / Watch', href: '#' },
    },
  },
];