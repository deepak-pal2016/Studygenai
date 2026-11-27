import { PermissionsAndroid, Platform } from 'react-native';
import {getMessaging, getToken} from '@react-native-firebase/messaging'

import {
  RESULTS,
  checkNotifications,
  requestNotifications,
} from 'react-native-permissions';
const messaging = getMessaging()


const requestNotificationPermission = async () => {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    return result === PermissionsAndroid.RESULTS.GRANTED;
  }

  if (Platform.OS === 'ios') {
    const { status } = await checkNotifications();
    if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      return true;
    }

    const {status:newStatus}= await requestNotifications(['alert','badge','sound'])
    return (newStatus ===  RESULTS.GRANTED || newStatus === RESULTS.LIMITED)
  }

  return true;
};

const getfcmtoken = async () => {
  try {
    const token = await getToken(messaging);
    return token;
  } catch (err: any) {
    console.log('FCM Token Error:', err);
    return null;
  }
};

export { requestNotificationPermission,getfcmtoken };
