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
    flex: 1,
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
    width: wp(14),
    height: hp(6.5),
    borderRadius: wp(8),
    backgroundColor: Colors.COMMON[100],
    justifyContent:'center',
    alignItems:'center',
    overflow: 'hidden',
  },

  searchContainer: {
    marginTop: hp(0),
    width: '100%',
  },
  categoryContainer: {
    width: wp(42),
    height: hp(15),
    backgroundColor: Colors.COMMON[100],
    marginTop: hp(3),
    borderRadius: 15,
    alignItems: 'flex-start',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: Colors.SECONDARY[100],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    paddingHorizontal: wp(7),
  },
  categoryIconContainer: {
    width: wp(11),
    height: wp(11),
    borderRadius: wp(5.6),
    // backgroundColor: Colors.SECONDARY[100],
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
  },
  categoryListContainer: {
    flex: 1,
    width: wp(100),
    alignSelf: 'center',
    marginTop: hp(10),
    backgroundColor: Colors.COMMON[100],
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
});
export default dashbaordStyles;
