import React from 'react';
import IconExternalLink from '@theme/Icon/ExternalLink';
import dataEngineerBadge from './professional-data-engineer.png';
import cloudArchitectBadge from './professional-cloud-architect.png';
import styles from './styles.module.css';

const certifications = [
  {
    name: 'Professional Data Engineer',
    badge: dataEngineerBadge,
    badgeId: '9b35c86d-d0d7-4efb-97d8-44e5ca898d00',
  },
  {
    name: 'Professional Cloud Architect',
    badge: cloudArchitectBadge,
    badgeId: '1154524b-934a-4316-9033-9628fd9ed6f0',
  },
];

export default function CertificationsSection({ title, linkLabel }) {
  return (
    <section className="container">
      <div className={styles.section}>
        <h2><span aria-hidden="true">🏅</span> {title}</h2>
        <div className={styles.grid}>
          {certifications.map(({ name, badge, badgeId }) => (
            <a
              key={badgeId}
              className={styles.card}
              href={`https://www.credly.com/badges/${badgeId}/public_url`}
              target="_blank"
              rel="noopener noreferrer">
              <img className={styles.badge} src={badge} alt="" width="78" height="78" loading="lazy" />
              <div className={styles.details}>
                <span className={styles.issuer} lang="en">Google Cloud Certified</span>
                <h3 className={styles.name} lang="en">{name}</h3>
                <span className={styles.link}>{linkLabel}<IconExternalLink /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
