"use client";

import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import styles from "../Home.module.css";
import { Check } from "lucide-react";

export default function Pricing() {
    const tiers = [
        {
            name: "Starter",
            price: "$49",
            description: "Perfect for small communities and testing automations.",
            features: ["1 Active Bot", "Basic Commands", "Standard Support", "Community Access"],
            highlight: false
        },
        {
            name: "Professional",
            price: "$149",
            description: "Ideal for growing businesses and active telegram groups.",
            features: ["3 Active Bots", "Advanced AI Integration", "Priority Support", "Custom Branding", "Analytics Dashboard"],
            highlight: true
        },
        {
            name: "Enterprise",
            price: "Custom",
            description: "Tailored solutions for massive scale and complex needs.",
            features: ["Unlimited Bots", "Dedicated Infrastructure", "24/7 VIP Support", "White-label Solutions", "Custom Development"],
            highlight: false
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
                            Simple <span className="text-gradient">Pricing</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            Choose the perfect plan for your Telegram automation journey.
                            Transparent pricing with no hidden fees, designed for every scale.
                        </p>
                    </motion.div>
                </section>

                <section className={styles.showcase} style={{ paddingTop: 0 }}>
                    <div className={styles.botsGrid}>
                        {tiers.map((tier, index) => (
                            <motion.div
                                key={index}
                                className={`glass ${tier.highlight ? 'premium-border' : ''}`}
                                style={{
                                    padding: '40px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '24px',
                                    border: tier.highlight ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {tier.highlight && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '12px',
                                        right: '-35px',
                                        background: 'var(--gradient-accent)',
                                        padding: '4px 40px',
                                        transform: 'rotate(45deg)',
                                        fontSize: '0.7rem',
                                        fontWeight: '800',
                                        color: 'white',
                                        textTransform: 'uppercase'
                                    }}>
                                        Popular
                                    </div>
                                )}
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '8px' }}>{tier.name}</h3>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                                        <span style={{ fontSize: '3rem', fontWeight: '800' }}>{tier.price}</span>
                                        {tier.price !== 'Custom' && <span style={{ color: 'rgba(255,255,255,0.5)' }}>/month</span>}
                                    </div>
                                    <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '12px', fontSize: '0.9rem' }}>{tier.description}</p>
                                </div>
                                <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', width: '100%' }}></div>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {tier.features.map((feature, fIndex) => (
                                        <li key={fIndex} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                                            <Check className="w-5 h-5 text-primary" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <a 
                                    href="https://t.me/PayBotSetup_bot" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className={tier.highlight ? styles.btnPrimary : styles.btnSecondary} 
                                    style={{ marginTop: 'auto', width: '100%', textAlign: 'center', textDecoration: 'none' }}
                                >
                                    Get Started
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <Footer />
            </main>
        </PageTransition>
    );
}
