"use client";

import { motion } from "framer-motion";
import { Check, Shield } from "lucide-react";

export default function TelegramPreview() {
    return (
        <div style={{
            maxWidth: '480px',
            margin: '0 auto',
            position: 'relative'
        }}>
            <motion.div
                className="glass"
                style={{
                    padding: '24px',
                    borderRadius: '20px',
                    background: 'rgba(13, 17, 23, 0.85)',
                    border: '1px solid rgba(255,255,255,0.1)',
                }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                {/* Telegram Header */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '20px',
                    paddingBottom: '16px',
                    borderBottom: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        background: 'var(--gradient-accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                        fontWeight: '700'
                    }}>
                        P
                    </div>
                    <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>PayBot</div>
                        <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>Active now</div>
                    </div>
                </div>

                {/* Chat Messages */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {/* Bot Welcome Message */}
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        padding: '14px 16px',
                        borderRadius: '12px',
                        fontSize: '0.9rem',
                        lineHeight: '1.5'
                    }}>
                        Welcome! Subscribe to unlock VIP access.
                        <br />
                        <span style={{ color: 'var(--primary)', fontWeight: '600' }}>$49/month</span>
                    </div>

                    {/* Payment Button */}
                    <motion.div
                        style={{
                            background: 'var(--gradient-accent)',
                            padding: '16px',
                            borderRadius: '12px',
                            textAlign: 'center',
                            fontWeight: '600',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Shield className="w-5 h-5" />
                        Pay with Stripe
                    </motion.div>

                    {/* Success Message */}
                    <div style={{
                        background: 'rgba(16, 185, 129, 0.15)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        padding: '14px 16px',
                        borderRadius: '12px',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}>
                        <Check className="w-5 h-5 text-green-400" style={{ flexShrink: 0 }} />
                        <div>
                            Payment received! You now have access to <strong>VIP Channel</strong>. Expires in 30 days.
                        </div>
                    </div>

                    {/* VIP Invite Link */}
                    <motion.div
                        style={{
                            background: 'rgba(139, 92, 246, 0.15)',
                            border: '1px solid rgba(139, 92, 246, 0.3)',
                            padding: '14px 16px',
                            borderRadius: '12px',
                            textAlign: 'center',
                            fontWeight: '600',
                            color: 'var(--primary)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Shield className="w-5 h-5" />
                        Join VIP Channel
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
