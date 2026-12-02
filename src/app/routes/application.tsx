import { Link } from 'react-router-dom';

const forms = [
  { title: 'Speak Booth Access', description: 'Get immediate access to daily 30-second challenges', icon: '🎤', href: '#' },
  { title: 'Streak Arena', description: 'Start your daily speaking streak today', icon: '🔥', href: '#' },
  { title: 'Grow Garden', description: 'Join a peer learning circle this week', icon: '🌱', href: '#' },
  { title: 'Launch Pad Cohort', description: 'Apply for the next 8-week MVP sprint', icon: '🚀', href: '#' },
  { title: 'Community Center', description: 'Unlock events, masterclasses, and direct messaging', icon: '🏛️', href: '#' },
  { title: 'Ambassador Program', description: 'Represent InteractUp at your college', icon: '👑', href: '#' },
  { title: 'Mentor Application', description: 'Guide the next generation of builders', icon: '🧭', href: '#' },
  { title: 'Partner With Us', description: 'Bring InteractUp to your organization', icon: '🤝', href: '#' },
  { title: 'Custom Request', description: 'Something else? Tell us what you need', icon: '✨', href: '#' },
];

export default function ApplicationPage() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <section className="section" style={{ paddingTop: 'calc(var(--space-5xl) + 80px)' }}>
        <div className="container-wide">
          <div className="section-header">
            <p className="section-tagline">Get Started</p>
            <h1 className="section-title">Application Portal</h1>
            <p className="section-description">
              Choose your path. Every program is 100% free. No gatekeeping.
            </p>
          </div>

          <div className="portal-grid" style={{ marginTop: 'var(--space-3xl)' }}>
            {forms.map((form, index) => (
              <Link key={form.title} to={form.href} className="portal-card">
                <span className="portal-icon">{form.icon}</span>
                <h3 className="portal-title">{form.title}</h3>
                <p className="portal-description">{form.description}</p>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)' }}>
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.369-.025-.52-.075-.162-.667-1.611-.916-2.206-.248-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a19.79 19.79 0 0 1-4.066-1.134 13.523 13.523 0 0 1-3.794-3.63 1.012 1.012 0 0 1-.17-.471c0-.516.457-.857.857-.857h.005c4.445.05 8.566-2.986 9.88-7.403a1.013 1.013 0 1 1 1.862 1.064c-1.258 4.272-5.19 8.134-9.495 9.365a12.53 12.53 0 0 1-3.658 1.406c-.457.1-.973.058-1.33-.123z"/>
              </svg>
              Join WhatsApp Community First
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}