import notifee, {
  AndroidImportance,
  TriggerType,
  TimestampTrigger,
} from '@notifee/react-native';
import type {PrayerTime, UserSettings} from '../types';
import {AudioService} from './AudioService';

const CHANNEL_ID = 'athan-channel';

async function ensureChannel(): Promise<void> {
  await notifee.createChannel({
    id: CHANNEL_ID,
    name: 'Athan Notifications',
    importance: AndroidImportance.HIGH,
    sound: 'default',
  });
}

export const NotificationService = {
  async requestPermission(): Promise<void> {
    await notifee.requestPermission();
  },

  async scheduleAll(
    prayerTimes: PrayerTime[],
    settings: UserSettings,
  ): Promise<void> {
    await ensureChannel();
    const now = Date.now();

    for (const prayer of prayerTimes) {
      if (!settings.notificationsEnabled[prayer.name]) {
        continue;
      }
      if (prayer.time.getTime() <= now) {
        continue; // already passed
      }

      const trigger: TimestampTrigger = {
        type: TriggerType.TIMESTAMP,
        timestamp: prayer.time.getTime(),
      };

      await notifee.createTriggerNotification(
        {
          id: `prayer-${prayer.name}`,
          title: `Time for ${prayer.name}`,
          body: 'It is time to pray.',
          android: {
            channelId: CHANNEL_ID,
            importance: AndroidImportance.HIGH,
            pressAction: {id: 'default'},
          },
        },
        trigger,
      );
    }
  },

  async cancelAll(): Promise<void> {
    await notifee.cancelAllNotifications();
  },

  async rescheduleAll(
    prayerTimes: PrayerTime[],
    settings: UserSettings,
  ): Promise<void> {
    await this.cancelAll();
    await this.scheduleAll(prayerTimes, settings);
  },

  onForegroundEvent(): () => void {
    return notifee.onForegroundEvent(({type}) => {
      // TriggerType 2 = DELIVERED
      if (type === 2) {
        AudioService.play();
      }
    });
  },
};
