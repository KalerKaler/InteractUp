import { forwardRef, type HTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

interface FooterCTASectionProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const FooterCTASection = forwardRef<HTMLElement, FooterCTASectionProps>(
  function FooterCTASection({ children, ...props }, ref) {
    return (
      <section
        ref={ref}
        id="footer-cta"
        className="section footer-cta-section"
        {...props}
        aria-labelledby="footer-cta-title"
      >
        <div className="container-standard" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h2 id="footer-cta-title" className="section-title" style={{ marginBottom: 'var(--space-md)' }}>
            Ready to Begin?
          </h2>
          <p className="section-description" style={{ marginBottom: 'var(--space-3xl)' }}>
            Join 5000+ builders. Start your streak. Launch your MVP. Find your tribe.
            <br />All free. No gatekeeping. Just show up.
          </p>

          <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              aria-label="Join InteractUp WhatsApp community"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.369-.025-.52-.075-.162-.667-1.611-.916-2.206-.248-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a19.79 19.79 0 0 1-4.066-1.134 13.523 13.523 0 0 1-3.794-3.63 1.012 1.012 0 0 1-.17-.471c0-.516.457-.857.857-.857h.005c4.445.05 8.566-2.986 9.88-7.403a1.013 1.013 0 1 1 1.862 1.064c-1.258 4.272-5.19 8.134-9.495 9.365a12.53 12.53 0 0 1-3.658 1.406c-.457.1-.973.058-1.33-.123z"/>
              </svg>
              Join WhatsApp Community
            </a>
            <Link to="/application" className="btn btn-primary btn-lg">
              Explore All Programs
            </Link>
          </div>
        </div>
      </section>
    );
  }
);