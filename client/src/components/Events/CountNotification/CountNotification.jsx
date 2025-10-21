import React, { useEffect, useState } from 'react';
import styles from './CountNotification.module.sass';

const CountNotification = () => {
  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    const countNotification = () => {
      const storedEvents = JSON.parse(localStorage.getItem('events')) || [];
      const count = storedEvents.filter(
        event => event.notificationAlerts
      ).length;
      setNotificationCount(count > 0 ? count : 0);
      setNotificationCount(count >= 9999 ? 9999 : count);
    };
    const timer = setInterval(countNotification, 1000);
    countNotification();

    return () => clearInterval(timer);
  }, []);

  return notificationCount !== 0 ? (
    <span className={styles.countMarkerContainer}>
      <span className={styles.countMarker}>
        <span>{notificationCount}</span>
      </span>
    </span>
  ) : null;
};

export default CountNotification;
