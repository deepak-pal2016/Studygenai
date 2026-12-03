import { StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../constant/dimenstions';
import { Colors, Typography } from '../constant';

const dashbaordStyles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: Colors.SECONDARY[200],
  },

  userdetilview: {
    flex:1,
    width: wp(100),
    height: hp(22),
    paddingHorizontal: wp(7),
    paddingTop: hp(0),
    elevation: 5,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    top: hp(2.5),
  },

  heading: {
    color: Colors.COMMON[100],
    ...Typography.ExtraBold18,
    letterSpacing: 1,
    fontWeight: '800',
  },

  subheading: {
    color: Colors.COMMON[100],
    ...Typography.Body24Regular12,
    marginTop: 4,
  },

  userImage: {
    width: wp(16),
    height: hp(8),
    resizeMode: 'contain',
  },

  searchContainer: {
    marginTop: hp(0),
    width: '100%',
  },
});
export default dashbaordStyles;
