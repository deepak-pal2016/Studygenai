import { StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../constant/dimenstions';
import { Colors, Typography } from '../constant';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'column',
    backgroundColor: Colors.COMMON[100],
    // elevation: 4,
  },
  chatcontainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: wp(95),
    height: hp(6),
    paddingHorizontal: hp(1),
    paddingVertical: hp(1),
    flexDirection: 'row',
    backgroundColor: Colors.COMMON[100],
    borderRadius: hp(5),
    borderWidth: 0.5,
    borderColor: Colors.TEXT[500],
    alignSelf: 'center',
    bottom: 5,
    elevation: 5,
    shadowColor: Colors.SECONDARY[100],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    // bottom:0,
    // position:'relative'
  },
  sendicon: {
    justifyContent: 'center',
    alignItems: 'center',
    width: wp(10),
    height: hp(4.6),
    backgroundColor: Colors.SECONDARY[100],
    borderRadius: hp(2.4),
    elevation: 3,
  },
  sendinput: {
    // borderWidth: 0.3,
    // borderColor: Colors.TEXT[300],
    width: wp(76),
    height: hp(5),
    paddingHorizontal: hp(1.5),
    borderRadius: hp(1),
    color: Colors.TEXT[100],
    ...Typography.Body24Regular12,
  },
});
export default styles;
