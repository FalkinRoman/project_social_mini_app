import React from 'react';
import {
  ChevronLeft,
  EditIcon,
  VerifiedBadge,
  StatusIcon,
} from '../../assets/icons';
import styles from './ProfilePage.module.css';

import avatarImg from '../../assets/images/Avatar.png';
import bannerImg from '../../assets/images/banner.png';
import leadingButtonIcon from '../../assets/icons/leading button.svg';
import profileIcon from '../../assets/icons/profile.svg';
import premiumIcon from '../../assets/icons/premium.svg';
import leadingButton2 from '../../assets/icons/leading button-2.svg';
import duckImg from '../../assets/images/duck.png';
import settingsImg from '../../assets/images/settings.png';

const ProfilePage: React.FC = () => {
  return (
    <div className={styles.page}>
      {/* ===== Sticky Header (без подложки) ===== */}
      <header className={styles.header}>
        <button className={styles.backBtn} type="button">
          <ChevronLeft size={22} color="#FFFFFF" />
        </button>

        <button className={styles.editBtn} type="button">
          <EditIcon size={24} color="#FFFFFF" />
          <span>Ред</span>
        </button>
      </header>

      {/* ===== Avatar Section ===== */}
      <section className={styles.avatarSection}>
        <div className={styles.avatarWrapper}>
          <div className={styles.avatarRing}>
            <img src={avatarImg} alt="katerina" className={styles.avatar} />
          </div>
          <div className={styles.statusBadge}>
            <StatusIcon size={22} />
          </div>
        </div>
        <div className={styles.username}>
          <span>katerina</span>
          <VerifiedBadge size={20} />
        </div>
        <p className={styles.subtitle}>30 лет • Санкт-Петербург</p>
      </section>

      {/* ===== Content ===== */}
      <section className={styles.content}>
        {/* Subscription Banner */}
        <div className={styles.subscriptionCard}>
          <img src={bannerImg} alt="Подписка" className={styles.bannerImage} />
          <div className={styles.bannerOverlay}>
            <span className={styles.bannerTitle}>Подписка активна</span>
            <button className={styles.bannerDetailsBtn} type="button">
              <span>Подробнее</span>
              <img src={leadingButtonIcon} alt="" className={styles.leadingIcon} />
            </button>
          </div>
        </div>

        {/* Мой профиль */}
        <button className={styles.menuItem} type="button">
          <div className={styles.menuItemLeft}>
            <img src={profileIcon} alt="" className={styles.menuIcon} />
            <span>Мой профиль</span>
          </div>
          <img src={leadingButton2} alt="" className={styles.menuArrow} />
        </button>

        {/* Kindle Premium */}
        <button className={styles.menuItem} type="button">
          <div className={styles.menuItemLeft}>
            <img src={premiumIcon} alt="" className={styles.menuIcon} />
            <span>Kindle Premium</span>
          </div>
          <img src={leadingButton2} alt="" className={styles.menuArrow} />
        </button>

        {/* Support Card */}
        <div className={styles.supportCard}>
          <span className={styles.bannerTitle}>Служба поддержки</span>
          <button className={styles.bannerDetailsBtn} type="button">
            <span>Написать</span>
            <img src={leadingButtonIcon} alt="" className={styles.leadingIcon} />
          </button>
          <img src={duckImg} alt="" className={styles.duckImage} />
        </div>

        {/* Bottom Row */}
        <div className={styles.bottomRow}>
          <button className={styles.bottomCard} type="button">
            <span className={styles.bottomCardLabel}>Настройки</span>
            <img src={leadingButton2} alt="" className={styles.bottomCardArrow} />
            <img src={settingsImg} alt="" className={styles.settingsImage} />
          </button>

          <button className={styles.bottomCard} type="button">
            <span className={styles.bottomCardLabel}>Выйти</span>
            <img src={leadingButton2} alt="" className={styles.bottomCardArrow} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;
