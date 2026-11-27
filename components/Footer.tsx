"use client";

import { useEffect, useState } from "react";
import styles from "@/app/Home.module.css";
import { Mail } from "lucide-react";

export default function Footer() {
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className={`${styles.footer} glass`} style={{ padding: '32px 24px' }}>
            <div style={{ 
                maxWidth: '1200px', 
                margin: '0 auto', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '24px',
                alignItems: 'center'
            }}>
                <div style={{ 
                    display: 'flex', 
                    gap: '32px', 
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    fontSize: '0.9rem'
                }}>
                    <a 
                        href="https://makylegacy.com/privacy" 
                        style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'}
                        onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
                    >
                        Privacy Policy
                    </a>
                    <a 
                        href="https://makylegacy.com/terms" 
                        style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'}
                        onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
                    >
                        Terms of Service
                    </a>
                    <a 
                        href="https://status.makylegacy.com" 
                        style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'}
                        onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
                    >
                        SLA & Uptime
                    </a>
                    <a 
                        href="https://t.me/PayBotSetup_bot" 
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ 
                            color: 'rgba(255,255,255,0.7)', 
                            textDecoration: 'none', 
                            transition: 'color 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary)'}
                        onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
                    >
                        <Mail className="w-4 h-4" />
                        Support
                    </a>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', margin: 0 }}>
                    &copy; {year} Makylegacy.com. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
