export interface BotFeatureDetail {
    title: string;
    description: string;
}

export interface Bot {
    id: string;
    name: string;
    description: string;
    category: string;
    link: string;
    iconName: string;  // Changed from icon to iconName for Lucide icon reference
    features: string[];
    featureDetails?: BotFeatureDetail[];
}

export const bots: Bot[] = [
    {
        id: "paybot",
        name: "PayBot",
        description: "All-in-one Telegram VIP subscription, mobile money payment, giveaway, and referral automation platform. Visit paybot.makylegacy.com for more information.",
        category: "Commerce",
        link: "https://t.me/PayBotSetup_bot",
        iconName: "CreditCard",
        features: [
            "Automated VIP Payments & Multi-Vendor Bots",
            "Rule-Based Giveaways & 1-Hour Trials",
            "Live Admin Pulse & Expiring User Alerts",
            "Customizable Referrals & Bulk Bonus Promos",
        ],
        featureDetails: [
            {
                title: "Automated VIP Payments & Multi-Vendor Bots",
                description: "Accept Stripe, PayPal, Apple Pay, cryptocurrency, and regional mobile money (MakyPay, YoPayments, Flutterwave) with automatic VIP group invite links, renewals, and expiration enforcement."
            },
            {
                title: "Rule-Based Giveaways & 1-Hour Trials",
                description: "Grant or extend access for all bot users, past paying users, active subscribers, users expiring within N days, or lapsed users — from 1-hour trials up to 365 days with optional DM notifications."
            },
            {
                title: "Live Admin Pulse & Expiring User Alerts",
                description: "Monitor active subscriptions, revenue, and live giveaway participant counts right on your Admin Panel, plus paginated expiring-user lists with real Telegram names, clickable IDs, and 1-tap Remind/Inbox actions."
            },
            {
                title: "Customizable Referrals & Bulk Bonus Promos",
                description: "Configure 1-party or 2-party referral rewards (fixed days, percentage, or match plan) and automatic multi-month or 1-month bonus promos directly from your bot settings."
            }
        ]
    },
    {
        id: "cloud-manager",
        name: "Cloud Manager",
        description: "Efficiently manage your cloud solutions and infrastructure directly from Telegram.",
        category: "Infrastructure",
        link: "https://t.me/CloudGeneralbot",
        iconName: "Cloud",
        features: ["Resource Monitoring", "Automated Backups", "Instance Control"],
    },
];
