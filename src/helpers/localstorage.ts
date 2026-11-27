import { createMMKV } from 'react-native-mmkv';

const storage = createMMKV();

export const localstorage = {
  save: function (key: string, data: any) {
    try {
      storage.set(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.log('error in save', error);
      return false;
    }
  },
  read: function (key: string) {
    try {
      let data = storage.getString(key);
      if (data !== undefined) {
        return JSON.parse(data);
      }
      return false;
    } catch (error) {
      console.log('Storage read error:', error);
      return false;
    }
  },
  empty: function (key: string) {
    try {
      storage.set(key, '');
    } catch (error) {
      console.log(error);
      return false;
    }
  },
  removeItem: function (key: string) {
    try {
      storage.remove(key);
    } catch (error) {
      console.log(error);
      return false;
    }
  },
  flushQuestionKey: function () {
    try {
      const keys = storage.getAllKeys();

      const questionkeys = keys.filter(
        key =>
          key !== 'fcm_token' &&
          key !== 'user' &&
          key !== 'pass' &&
          key !== 'hasSeenOnboarding',
      );

      questionkeys.forEach(key => {
        storage.remove(key);
      });

      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  },
};
