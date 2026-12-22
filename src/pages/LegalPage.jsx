import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useLocation } from 'react-router-dom';

const LegalPage = () => {
  const isPrivacy = useLocation().pathname === '/privacy';
  const title = isPrivacy ? 'Privacy' : 'Terms';

  return (
    <section className="container mx-auto max-w-4xl px-4 py-16 text-slate-800">
      <Helmet>
        <title>{title} | Tabartore Solutions</title>
        <meta name="description" content={`${title} information for the Tabartore Solutions website.`} />
        <link rel="canonical" href={`https://www.tabartore.com/${isPrivacy ? 'privacy' : 'terms'}`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `${title} | Tabartore Solutions`,
          url: `https://www.tabartore.com/${isPrivacy ? 'privacy' : 'terms'}`,
          isPartOf: { '@id': 'https://www.tabartore.com/#website' }
        })}</script>
      </Helmet>
      <h1 className="mb-6 text-4xl font-bold">{title}</h1>
      {isPrivacy ? (
        <div className="space-y-4 leading-relaxed">
          <p>Tabartore Solutions Limited uses information submitted through this website’s contact form to respond to business inquiries. The form asks for your name, email address, company, and message.</p>
          <p>We do not sell contact form information. Please contact us if you have a question about information you have submitted or want to request its deletion.</p>
          <p>Contact: <a className="text-blue-700 underline" href="mailto:info@tabartore.com">info@tabartore.com</a>.</p>
        </div>
      ) : (
        <div className="space-y-4 leading-relaxed">
          <p>This website provides general information about Tabartore Solutions Limited and its services. Website content is provided for general information and may change over time.</p>
          <p>You may not misuse this website or interfere with its operation. Service engagements are subject to the terms agreed separately with each client.</p>
          <p>Questions about these terms: <a className="text-blue-700 underline" href="mailto:info@tabartore.com">info@tabartore.com</a>.</p>
        </div>
      )}
      <p className="mt-8"><Link className="text-blue-700 underline" to="/contact">Contact us</Link></p>
    </section>
  );
};

export default LegalPage;
