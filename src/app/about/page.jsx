import React from 'react';
import Image from 'next/image';
import Section from '../../components/ui/Section';
import Button from '../../components/ui/Button';
import FadeIn from '../../components/ui/FadeIn';
import { StaggerContainer, StaggerItem } from '../../components/ui/StaggerChildren';
import AnimatedBackground from '../../components/ui/AnimatedBackground';
import { PageHero } from '../../components/ui/PageHero';
import Card from '../../components/ui/Card';
import styles from '../page.module.css';
import teamStyles from './about.module.css';

export const metadata = {
  title: "About EntitleEdge Advisory | Project Controls & Claims Specialists",
  description: "A specialist team focused on programme, entitlement and commercial outcomes. Boutique support for contractors who need senior capability without full-time overhead.",
};

const values = [
  { icon: "🎯", title: "Practical", desc: "Outputs project teams can actually use." },
  { icon: "💼", title: "Commercial", desc: "Time, entitlement, cost and contract risk are always linked." },
  { icon: "⚡", title: "Responsive", desc: "Flexible support when contractors need capability quickly." },
  { icon: "🔍", title: "Evidence-based", desc: "Every recommendation backed by programme data and records." },
];

const chathuraSkills = [
  { icon: "⚖️", label: "Forensic Delay Analysis" },
  { icon: "📋", label: "Extension of Time Claims" },
  { icon: "🏗️", label: "Project Controls Lead" },
  { icon: "📊", label: "Primavera P6 & MSP" },
  { icon: "🔍", label: "Critical Path Analysis" },
  { icon: "📝", label: "Claim Preparation & Strategy" },
  { icon: "🌐", label: "International Project Experience" },
  { icon: "⚡", label: "Disruption & Prolongation Claims" },
];

const taarishSkills = [
  { icon: "💼", label: "Project & Programme Management" },
  { icon: "📅", label: "Project Planning & Scheduling" },
  { icon: "💰", label: "Commercial & Cost Management" },
  { icon: "🛡️", label: "Risk & Change Management" },
  { icon: "📊", label: "Project Performance & Controls" },
  { icon: "🤝", label: "Contract & Procurement Management" },
  { icon: "🏛️", label: "Project Governance & Assurance" },
  { icon: "👥", label: "Stakeholder Management" },
  { icon: "🖥️", label: "Digital Transformation & Analytics" },
  { icon: "🎯", label: "Project Delivery & Strategy" },
];

export default function AboutPage() {
  return (
    <>
      {/* ─── Hero ─── */}
      <PageHero
        badge="Who We Are"
        title="A specialist team focused on programme, entitlement and commercial outcomes."
        subtitle="Boutique support for contractors who need senior capability without full-time overhead."
        extra={
          <div style={{
            position: 'absolute', top: 0, right: 0, bottom: 0, width: '40%',
            background: 'linear-gradient(to left, rgba(217,154,43,0.04) 0%, transparent 100%)',
            pointerEvents: 'none',
          }} />
        }
      />

      {/* ─── Mission Statement ─── */}
      <Section background="white" style={{ position: 'relative', overflow: 'hidden' }}>
        <AnimatedBackground variant="grid" theme="light" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <FadeIn>
            <div style={{
              maxWidth: '820px',
              padding: '3rem',
              background: 'linear-gradient(135deg, var(--primary) 0%, #1a3a5c 100%)',
              borderRadius: '20px',
              borderLeft: '4px solid var(--accent)',
              boxShadow: '0 30px 60px rgba(11,31,51,0.12)',
              animation: 'pulseGlow 4s ease-in-out infinite',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(217,154,43,0.08)', animation: 'orbFloat1 10s ease-in-out infinite' }} />
              <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.95)', marginBottom: 0, lineHeight: 1.7, position: 'relative', zIndex: 1 }}>
                We take a practical, commercial approach to project controls. By helping teams build stronger programmes and keep better records, we make sure you are always prepared to handle delays, variations, and claims.
              </p>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* ─── Meet the Team ─── */}
      <Section background="light" style={{ position: 'relative', overflow: 'hidden' }}>
        <AnimatedBackground variant="dots" theme="light" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <FadeIn>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)', fontWeight: 700 }}>Our People</span>
            </div>
            <h2 style={{ marginBottom: '1rem' }}>Meet the team</h2>
            <p style={{ color: 'var(--secondary)', maxWidth: '720px', marginBottom: '3rem' }}>
              A team of experienced professionals delivering project management, commercial and construction advisory solutions across complex infrastructure and engineering projects.
            </p>
          </FadeIn>

          {/* ─── Animated Profile Card ─── */}
          <FadeIn>
            <div className={teamStyles.profileCardOuter}>
              {/* Floating animated orbs */}
              <div className={teamStyles.orb1} />
              <div className={teamStyles.orb2} />
              <div className={teamStyles.orb3} />

              <div className={teamStyles.profileCardInner}>
                {/* Left — Photo + identity */}
                <div className={teamStyles.photoCol}>
                  {/* Animated photo frame */}
                  <div className={teamStyles.photoFrame}>
                    <div className={teamStyles.photoRing} />
                    <div className={teamStyles.photoRing2} />
                    <div className={teamStyles.photoWrapper}>
                      <Image
                        src="/images/chathura-udayanga.png"
                        alt="Chathura Udayanga — Forensic Delay Analyst"
                        width={180}
                        height={180}
                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                      />
                    </div>
                    {/* Online indicator */}
                    <div className={teamStyles.availableBadge}>
                      <span className={teamStyles.availableDot} />
                      Available
                    </div>
                  </div>

                  {/* Credentials badges */}
                  <div className={teamStyles.credentialBadges}>
                    {['MBA', 'BSc', 'MCIOB', 'MCIArb'].map((c) => (
                      <span key={c} className={teamStyles.credBadge}>{c}</span>
                    ))}
                  </div>
                </div>

                {/* Right — Details */}
                <div className={teamStyles.detailsCol}>
                  {/* Name + title */}
                  <div className={teamStyles.nameBlock}>
                    <h3 className={teamStyles.name}>Chathura Udayanga</h3>
                    <div className={teamStyles.titleTags}>
                      <span className={teamStyles.titleTag}>Forensic Delay Analyst</span>
                      <span className={teamStyles.titleTagSecondary}>Claim Specialist</span>
                      <span className={teamStyles.titleTagSecondary}>Project Controls Lead</span>
                    </div>
                  </div>

                  {/* About blurb */}
                  <p className={teamStyles.bio}>
                    Chathura is a seasoned construction claims and project controls specialist with extensive international experience. He specializes in forensic delay analysis, EOT claims, and programme management across civil, infrastructure, and building projects. Known for blending deep technical expertise with a practical, commercial mindset, Chathura is dedicated to protecting contractor entitlements and delivering clear, actionable results.
                  </p>

                  {/* Skill grid */}
                  <div className={teamStyles.skillGrid}>
                    {chathuraSkills.map((s, i) => (
                      <div key={i} className={teamStyles.skillChip}>
                        <span className={teamStyles.skillIcon}>{s.icon}</span>
                        <span>{s.label}</span>
                      </div>
                    ))}
                  </div>


                </div>
              </div>
            </div>
          </FadeIn>

          {/* ─── Taarish Punwani ─── */}
          <FadeIn>
            <div className={teamStyles.profileCardOuter} style={{ marginTop: '2.5rem' }}>
              <div className={teamStyles.orb1} />
              <div className={teamStyles.orb2} />
              <div className={teamStyles.orb3} />

              <div className={teamStyles.profileCardInner}>
                <div className={teamStyles.photoCol}>
                  <div className={teamStyles.photoFrame}>
                    <div className={teamStyles.photoRing} />
                    <div className={teamStyles.photoRing2} />
                    <div className={teamStyles.photoWrapper}>
                      <Image
                        src="/images/taarish-punwani-2.jpg"
                        alt="Taarish Punwani, Project Management Consultant"
                        width={180}
                        height={180}
                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                      />
                    </div>
                  </div>
                  <div className={teamStyles.credentialBadges}>
                    {['CAPM', 'BEng', 'BCompSc'].map((c) => (
                      <span key={c} className={teamStyles.credBadge} style={{ textTransform: 'none' }}>{c}</span>
                    ))}
                  </div>
                </div>

                <div className={teamStyles.detailsCol}>
                  <div className={teamStyles.nameBlock}>
                    <h3 className={teamStyles.name}>Taarish Punwani</h3>
                    <div className={teamStyles.titleTags}>
                      <span className={teamStyles.titleTag}>Project Management Consultant</span>
                      <span className={teamStyles.titleTagSecondary}>Commercial Management</span>
                      <span className={teamStyles.titleTagSecondary}>Project &amp; Programme Advisory</span>
                    </div>
                  </div>

                  <p className={teamStyles.bio}>
                    Taarish is a project management professional with experience across complex, large-scale infrastructure and engineering projects. His expertise spans the project lifecycle, including project planning, commercial management, financial performance, risk management, governance and delivery strategy.
                  </p>
                  <p className={teamStyles.bio}>
                    Combining an engineering background with strong commercial acumen and advanced digital capabilities, Taarish takes a practical, solutions-driven approach to managing projects. He is passionate about helping organisations navigate complexity, improve delivery certainty, optimise project performance and achieve successful outcomes.
                  </p>

                  <div className={teamStyles.skillGrid}>
                    {taarishSkills.map((s) => (
                      <div key={s.label} className={teamStyles.skillChip}>
                        <span className={teamStyles.skillIcon}>{s.icon}</span>
                        <span>{s.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* ─── Values ─── */}
      <Section background="white" style={{ position: 'relative', overflow: 'hidden' }}>
        <AnimatedBackground variant="grid" theme="light" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <FadeIn>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)', fontWeight: 700 }}>How We Work</span>
            </div>
            <h2 style={{ marginBottom: '3rem' }}>Our principles</h2>
          </FadeIn>
          <StaggerContainer style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {values.map((v, i) => (
              <StaggerItem key={i}>
                <Card style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem', animation: `floatUp ${3 + i * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.4}s` }}>{v.icon}</div>
                  <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{v.title}</h4>
                  <p style={{ color: 'var(--secondary)', fontSize: '0.875rem', marginBottom: 0 }}>{v.desc}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Section>

      {/* ─── CTA ─── */}
      <Section background="dark" style={{ textAlign: 'center', padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
        <AnimatedBackground variant="beams" theme="dark" />
        <div className="container" style={{ maxWidth: '700px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <FadeIn>
            <h2 style={{ color: 'var(--white)', marginBottom: '1.5rem' }}>Work with specialists who understand your risk.</h2>
            <Button href="/contact" variant="primary">Book an Intro Call</Button>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
