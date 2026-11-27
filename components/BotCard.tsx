import { Bot } from "../data/bots";
import styles from "./styles/BotCard.module.css";
import Link from "next/link";
import { CreditCard, Cloud, Check } from "lucide-react";

interface BotCardProps {
  bot: Bot;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  CreditCard,
  Cloud,
};

export default function BotCard({ bot }: BotCardProps) {
  const IconComponent = iconMap[bot.iconName] || CreditCard;

  return (
    <Link href={`/bots/${bot.id}`} className={`${styles.botCard} glass`}>
      <div className={styles.botIcon}>
        <IconComponent className="w-10 h-10 text-primary" />
      </div>
      <div className={styles.botContent}>
        <span className={styles.botCategory}>{bot.category}</span>
        <h3 className={styles.botName}>{bot.name}</h3>
        <p className={styles.botDescription}>{bot.description}</p>
        <ul className={styles.botFeatures}>
          {bot.features.map((feature, index) => (
            <li key={index} className={styles.featureItem}>
              <Check className="w-4 h-4 text-primary" style={{ flexShrink: 0, marginRight: '8px' }} /> {feature}
            </li>
          ))}
        </ul>
        <div className={styles.botLink}>
          Learn More
        </div>
      </div>
    </Link>
  );
}
