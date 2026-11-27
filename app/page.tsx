"use client";

import { motion } from "framer-motion";
import BotCard from "@/components/BotCard";
import { bots } from "@/data/bots";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import TelegramPreview from "@/components/TelegramPreview";
import styles from "./Home.module.css";
import { Target, BarChart3, Users2, MessageSquare, CreditCard, UserCheck } from "lucide-react";

const platformUpdates = [
    {
        icon: Target,
        title: "Rule-Based Giveaways",
        description: "Target all bot users, past paying customers, active subscribers, users expiring soon, or lapsed members — from 1-hour trials to 365-day grants with instant DM alerts."
    },
    {
        icon: BarChart3,
        title: "Live Admin Pulse & Expiry Tracking",
        description: "See active giveaway participants and time remaining on your Admin Panel, plus paginated expiring-user lists with real names, clickable IDs, and 1-tap Remind/Inbox actions."
    },
    {
        icon: Users2,
        title: "Flexible Referrals & Bulk Promos",
        description: "Let vendors choose 1-party or 2-party referral rewards and run 1-month or multi-month bonus promotions directly from bot settings."
    }
];

const howItWorksSteps = [
    {
        icon: MessageSquare,
        step: "1",
        title: "Start Your Bot",
        description: "Message @PayBotSetup_bot on Telegram. Configure your VIP channel, payment methods, and subscription plans in under 5 minutes."
    },
    {
        icon: CreditCard,
        step: "2",
        title: "Accept Payments",
        description: "Your bot generates unique payment links for each subscriber. We support Stripe, PayPal, Apple Pay, crypto, and regional mobile money providers."
    },
    {
        icon: UserCheck,
        step: "3",
        title: "Automated Access Control",
        description: "Upon payment, subscribers are instantly invited to your VIP channel. Renewals and expirations are handled automatically — no manual work required."
    }
];

export default function Home() {

    return (
        <PageTransition>
            <main className={styles.mainContainer}>
                <section className={styles.hero}>
                    <motion.div
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className={styles.heroTitle}>
                            Powerful <span className="text-gradient">Telegram Bots</span> <br />
                            by <span className="text-gradient">Makylegacy</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            Elevate your digital presence with high-performance Telegram automation.
                            We engineer premium bot solutions designed for scale and reliability.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#showcase" className={styles.btnPrimary}>Explore Showcase</a>
                            <a href="https://makylegacy.com/contact" className={styles.btnSecondary}>Get Custom Bot</a>
                        </div>
                    </motion.div>
                </section>

                <section id="showcase" className={styles.showcase}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Our <span className="text-gradient">Bots</span></h2>
                        <p className={styles.sectionDescription}>Discover the perfect bot for your community or business.</p>
                    </div>

                    <div className={styles.botsGrid}>
                        {bots.map((bot, index) => (
                            <motion.div
                                key={bot.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <BotCard bot={bot} />
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section id="updates" className={styles.showcase} style={{ paddingTop: 0 }}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Latest <span className="text-gradient">Platform Updates</span></h2>
                        <p className={styles.sectionDescription}>New tools built into PayBot for admins and vendors.</p>
                    </div>

                    <div className={styles.botsGrid}>
                        {platformUpdates.map((item, index) => {
                            const IconComponent = item.icon;
                            return (
                                <motion.div
                                    key={item.title}
                                    className="glass"
                                    style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.45, delay: index * 0.1 }}
                                >
                                    <div style={{
                                        width: '56px',
                                        height: '56px',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <IconComponent className="w-7 h-7 text-primary" />
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{item.title}</h3>
                                    <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                                        {item.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                <section className={styles.showcase} style={{ paddingTop: 0 }}>
                    <motion.div 
                        className="glass"
                        style={{
                            padding: '48px 32px',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '40px',
                            textAlign: 'center',
                            maxWidth: '1000px',
                            margin: '0 auto'
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div>
                            <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '8px' }}>500+</div>
                            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>Active Vendor Bots</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--secondary)', marginBottom: '8px' }}>50K+</div>
                            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>Processed Subscriptions</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--accent)', marginBottom: '8px' }}>99.9%</div>
                            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem' }}>Platform Uptime</div>
                        </div>
                    </motion.div>
                </section>

                <section id="how-it-works" className={styles.showcase} style={{ paddingTop: 0 }}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>How <span className="text-gradient">It Works</span></h2>
                        <p className={styles.sectionDescription}>Get your paid Telegram community running in 3 simple steps.</p>
                    </div>

                    <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                        gap: '32px',
                        maxWidth: '1200px',
                        margin: '0 auto'
                    }}>
                        {howItWorksSteps.map((step, index) => {
                            const IconComponent = step.icon;
                            return (
                                <motion.div
                                    key={step.title}
                                    className="glass"
                                    style={{ 
                                        padding: '36px', 
                                        display: 'flex', 
                                        flexDirection: 'column', 
                                        gap: '18px',
                                        position: 'relative',
                                        overflow: 'visible'
                                    }}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.45, delay: index * 0.15 }}
                                >
                                    <div style={{
                                        position: 'absolute',
                                        top: '-12px',
                                        left: '24px',
                                        width: '36px',
                                        height: '36px',
                                        background: 'var(--gradient-accent)',
                                        borderRadius: '8px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.1rem',
                                        fontWeight: '800',
                                        color: 'white'
                                    }}>
                                        {step.step}
                                    </div>
                                    <div style={{
                                        width: '64px',
                                        height: '64px',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '14px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginTop: '12px'
                                    }}>
                                        <IconComponent className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginTop: '4px' }}>{step.title}</h3>
                                    <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: '1.65', fontSize: '0.95rem' }}>
                                        {step.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                <section className={styles.showcase} style={{ paddingTop: 0 }}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>See <span className="text-gradient">PayBot</span> in Action</h2>
                        <p className={styles.sectionDescription}>Interactive preview of the subscriber flow</p>
                    </div>
                    <TelegramPreview />
                </section>

                <Footer />
            </main>
        </PageTransition>
    );
}
