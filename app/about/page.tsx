"use client";

import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import styles from "../Home.module.css";
import { Lock, TrendingUp, Zap, Shield } from "lucide-react";

export default function About() {
    const features = [
        {
            icon: <Lock className="w-8 h-8 text-primary" />,
            title: "Automated Member Gating",
            description: "Automatically grant and revoke VIP channel access based on subscription status. No manual invite links, no expired members lingering — your paid community stays secure 24/7."
        },
        {
            icon: <TrendingUp className="w-8 h-8 text-secondary" />,
            title: "Reduce Churn & Recover Revenue",
            description: "Send automated expiry reminders, offer 1-hour trial extensions, and run targeted win-back campaigns for lapsed subscribers — all from your Admin Panel."
        },
        {
            icon: <Zap className="w-8 h-8 text-accent" />,
            title: "Built for Paid Telegram Communities",
            description: "Whether you run a premium investment group, fitness coaching channel, or exclusive content community, PayBot handles payments, renewals, and member lifecycle end-to-end."
        },
        {
            icon: <Shield className="w-8 h-8 text-primary" />,
            title: "Scalable & Secure",
            description: "Engineered to handle thousands of concurrent subscribers with enterprise-grade uptime and transaction security. Your data and payments remain protected around the clock."
        }
    ];

    return (
        <PageTransition>
            <main className={styles.mainContainer}>
                <section className={styles.hero}>
                    <motion.div
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className={styles.heroTitle}>
                            Monetize Your <span className="text-gradient">Telegram Community</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            We build premium automation for creators and agencies who monetize private Telegram channels.
                            Our bots handle subscription payments, automated VIP gating, renewals, giveaways, and referral programs — so you can focus on content, not manual admin work.
                        </p>
                    </motion.div>
                </section>

                <section className={styles.showcase} style={{ paddingTop: 0 }}>
                    <div className={styles.botsGrid}>
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="glass"
                                style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    background: 'rgba(255,255,255,0.05)',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {feature.icon}
                                </div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{feature.title}</h3>
                                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <Footer />
            </main>
        </PageTransition>
    );
}
