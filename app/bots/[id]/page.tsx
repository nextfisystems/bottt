"use client";

import { useParams, useRouter } from "next/navigation";
import { bots } from "@/data/bots";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import styles from "../../Home.module.css";
import { ArrowLeft, ExternalLink, CreditCard, Cloud } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
    CreditCard,
    Cloud,
};

export default function BotDetail() {
    const { id } = useParams();
    const router = useRouter();
    const bot = bots.find((b) => b.id === id);

    if (!bot) {
        return (
            <div className={styles.mainContainer} style={{ justifyContent: 'center', alignItems: 'center' }}>
                <h2 className={styles.sectionTitle}>Bot Not Found</h2>
                <button onClick={() => router.push("/")} className={styles.btnSecondary} style={{ marginTop: '20px' }}>
                    Back to Home
                </button>
            </div>
        );
    }

    const IconComponent = iconMap[bot.iconName] || CreditCard;

    return (
        <PageTransition>
            <main className={styles.mainContainer}>
                <section className={styles.hero} style={{ minHeight: '60vh', paddingBottom: '40px' }}>
                    <div className={styles.heroContent} style={{ maxWidth: '1000px', textAlign: 'left', margin: '0' }}>
                        <motion.button
                            onClick={() => router.back()}
                            className={styles.btnSecondary}
                            style={{ padding: '10px 20px', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '8px' }}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <ArrowLeft size={18} /> Back
                        </motion.button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '30px', marginBottom: '30px' }}>
                            <motion.div
                                className="glass"
                                style={{ 
                                    padding: '30px', 
                                    borderRadius: '30px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            >
                                <IconComponent className="text-primary" size={64} />
                            </motion.div>
                            <div>
                                <motion.span
                                    className={styles.botCategory}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    {bot.category}
                                </motion.span>
                                <motion.h1
                                    className={styles.heroTitle}
                                    style={{ marginBottom: '0', fontSize: '3.5rem' }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    {bot.name}
                                </motion.h1>
                            </div>
                        </div>

                        <motion.p
                            className={styles.heroSubtitle}
                            style={{ margin: '0 0 40px', textAlign: 'left', maxWidth: '800px' }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            {bot.description}
                        </motion.p>

                        <motion.div
                            style={{ display: 'flex', gap: '20px' }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <a href={bot.link} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                Join on Telegram <ExternalLink size={18} />
                            </a>
                        </motion.div>
                    </div>
                </section>

                <section className={styles.showcase} style={{ paddingTop: '0' }}>
                    <h2 className={styles.sectionTitle} style={{ marginBottom: '40px', fontSize: '2rem' }}>Key Features</h2>
                    <div className={styles.botsGrid}>
                        {(bot.featureDetails ?? bot.features.map((feature) => ({
                            title: feature,
                            description: `Experience industry-leading ${feature.toLowerCase()} tailored for your specific needs and community scale.`
                        }))).map((item, index) => (
                            <motion.div
                                key={index}
                                className="glass"
                                style={{ padding: '30px', border: '1px solid rgba(255,255,255,0.05)' }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '10px' }}>{item.title}</h3>
                                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <Footer />
            </main>
        </PageTransition>
    );
}
