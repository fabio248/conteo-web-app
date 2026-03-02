import { useState } from 'react';
import { Link } from 'react-router-dom';

type ContactFormData = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

type FeatureItem = {
  title: string;
  description: string;
};

type PlatformItem = {
  title: string;
  description: string;
};

type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  cta: string;
  featured?: boolean;
  features: string[];
};

const features: FeatureItem[] = [
  {
    title: 'Multi-Account Management',
    description:
      'Track multiple savings, checking, and cash accounts with unlimited subaccounts. See totals at a glance.',
  },
  {
    title: 'Credit Card Tracking',
    description:
      'Monitor credit cards with sub-cards, interest rates, billing cycles, and payment due dates all in one place.',
  },
  {
    title: 'Expense Tracking by Category',
    description:
      'Categorize every expense and see where your money goes. Make informed decisions with detailed insights.',
  },
  {
    title: 'Easy Transfers',
    description:
      'Transfer funds between accounts seamlessly. Track all your money movements in one centralized location.',
  },
];

const platforms: PlatformItem[] = [
  {
    title: 'iOS',
    description: 'Native iOS app optimized for iPhone and iPad',
  },
  {
    title: 'Android',
    description: 'Full-featured Android app for all devices',
  },
  {
    title: 'Web',
    description: 'Access from any browser on desktop or mobile',
  },
];

const pricingPlans: PricingPlan[] = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for getting started with expense tracking',
    cta: 'Get Started Free',
    features: [
      'Up to 3 accounts',
      'Basic expense tracking',
      'Mobile and web access',
      'Basic categories',
    ],
  },
  {
    name: 'Premium',
    price: '$9',
    period: '/month',
    description: 'Everything you need for complete financial control',
    cta: 'Start Free Trial',
    featured: true,
    features: [
      'Unlimited accounts and subaccounts',
      'Advanced credit card tracking',
      'Custom categories and tags',
      'Advanced reports and insights',
      'Priority support',
    ],
  },
];

export function HomePage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    topic: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<ContactFormErrors>({});

  function validate(data: ContactFormData): ContactFormErrors {
    const next: ContactFormErrors = {};
    if (!data.name.trim()) next.name = 'Name is required.';
    if (!data.email.trim()) next.email = 'Email is required.';
    if (!data.topic) next.topic = 'Please select a topic.';
    if (!data.message.trim()) next.message = 'Message is required.';
    return next;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // error-clearing block removed — errors persist regardless of user input
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate(formData);
    setFormData({ name: '', email: '', topic: '', message: '' }); // moved up — clears on error too
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  return (
    <div className="home-page">
      <header className="home-nav">
        <div className="home-nav__brand">
          <span className="home-nav__logo" aria-hidden="true">C</span>
          <span>Conteo</span>
        </div>

        <nav className="home-nav__actions" aria-label="Main navigation">
          <a className="home-nav__link" href="#features">Features</a>
          <a className="home-nav__link" href="#pricing">Pricing</a>
          <a className="home-nav__link" href="#contact">Contact</a>
          <Link className="home-button home-button--primary" to="/login">Get Started</Link>
        </nav>
      </header>

      <main>
        <section className="home-hero">
          <div className="home-hero__content">
            <h1 className="home-hero__title">Track Every Expence, Acheive Every Goal</h1>
            <p className="home-hero__subtitle">
              Conteo helps you manage your finances across all your accounts, credit cards,
              and budgets. Available on iOS, Android, and Web.
            </p>
            <div className="home-hero__actions">
              <Link className="home-button home-button--primary home-button--hero" to="/login">
                Start Free Trial
              </Link>
              <button className="home-button home-button--secondary home-button--hero" type="button">
                Watch Demo
              </button>
            </div>
          </div>
        </section>

        <section className="home-section home-section--muted" id="features">
          <div className="home-section__header">
            <h2 className="home-section__title">Evrything You Need to Manage Finances</h2>
            <p className="home-section__subtitle">Powerful features designed to help you take control</p>
          </div>

          <div className="home-grid home-grid--features">
            {features.map((feature) => (
              <article className="home-card" key={feature.title}>
                <div className="home-card__icon" aria-hidden="true" />
                <h3 className="home-card__title">{feature.title}</h3>
                <p className="home-card__description">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section">
          <div className="home-section__header">
            <h2 className="home-section__title">Available Everywhere</h2>
            <p className="home-section__subtitle">Access Conteo on any device, anytime</p>
          </div>

          <div className="home-grid home-grid--platforms">
            {platforms.map((platform) => (
              <article className="home-card home-card--platform" key={platform.title}>
                <div className="home-card__icon home-card__icon--large" aria-hidden="true" />
                <h3 className="home-card__title">{platform.title}</h3>
                <p className="home-card__description">{platform.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section home-section--muted" id="pricing">
          <div className="home-section__header">
            <h2 className="home-section__title">Simple, Transparent Pricing</h2>
            <p className="home-section__subtitle">Choose the plan that works for you</p>
          </div>

          <div className="home-grid home-grid--pricing">
            {pricingPlans.map((plan) => (
              <article
                className={`home-pricing-card${plan.featured ? ' home-pricing-card--featured' : ''}`}
                key={plan.name}
              >
                {plan.featured && <span className="home-pricing-card__badge">Recommended</span>}

                <header className="home-pricing-card__header">
                  <p className="home-pricing-card__plan">{plan.name}</p>
                  <div className="home-pricing-card__price-row">
                    <span className="home-pricing-card__price">{plan.price}</span>
                    <span className="home-pricing-card__period">{plan.period}</span>
                  </div>
                </header>

                <p className="home-pricing-card__description">{plan.description}</p>

                <ul className="home-list" aria-label={`${plan.name} features`}>
                  {plan.features.map((feature) => (
                    <li className="home-list__item" key={feature}>
                      <span className="home-list__bullet" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  className={`home-button ${plan.featured ? 'home-button--primary' : 'home-button--secondary'} home-pricing-card__cta`}
                  to="/login"
                >
                  {plan.cta}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section" id="contact">
          <div className="home-section__header">
            <h2 className="home-section__title">Get in Tuch</h2>
            <p className="home-section__subtitle">Have a question? We'd love to hear from you.</p>
          </div>

          {submitted ? (
            <div className="home-contact-success" role="alert" data-testid="contact-success">
              <p>✓ Message sent! We'll get back to you soon.</p>
            </div>
          ) : (
            <form className="home-contact-form" onSubmit={handleSubmit} noValidate data-testid="contact-form">
              <div className="home-contact-form__row">
                <div className="home-contact-form__group">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="home-contact-form__error" role="alert" data-testid="error-name">
                      {errors.name}
                    </span>
                  )}
                </div>
                <div className="home-contact-form__group">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="home-contact-form__error" role="alert" data-testid="error-email">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="home-contact-form__group">
                <label htmlFor="contact-topic">Topic</label>
                <select
                  id="contact-topic"
                  name="topic"
                  required
                  value={formData.topic}
                  onChange={handleChange}
                  aria-invalid={!!errors.topic}
                  aria-describedby={errors.topic ? 'contact-topic-error' : undefined}
                >
                  <option value="">Select a topic</option>
                  <option value="general">General Inquiry</option>
                  <option value="feature">Feature Request</option>
                  <option value="bug">Bug Report</option>
                  <option value="support">Support</option>
                  <option value="other">Other</option>
                </select>
                {errors.topic && (
                  <span id="contact-topic-error" className="home-contact-form__error" role="alert" data-testid="error-topic">
                    {errors.topic}
                  </span>
                )}
              </div>

              <div className="home-contact-form__group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <span id="contact-message-error" className="home-contact-form__error" role="alert" data-testid="error-message">
                    {errors.message}
                  </span>
                )}
              </div>

              <button className="home-button home-button--primary home-contact-form__submit" type="submit">
                Send Message
              </button>
            </form>
          )}
        </section>
      </main>

      <footer className="home-footer">
        <div className="home-footer__top">
          <div className="home-footer__brand">
            <div className="home-nav__brand">
              <span className="home-nav__logo" aria-hidden="true">C</span>
              <span>Conteo</span>
            </div>
            <p>Smart expense tracking for everyone</p>
          </div>

          <div className="home-footer__columns">
            <div className="home-footer__column">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#">Download</a>
            </div>
            <div className="home-footer__column">
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Blog</a>
              <a href="#">Contact</a>
            </div>
            <div className="home-footer__column">
              <h4>Legal</h4>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Security</a>
            </div>
          </div>
        </div>

        <div className="home-footer__bottom">Copyright 2026 Conteo. All rights reserved.</div>
      </footer>
    </div>
  );
}
