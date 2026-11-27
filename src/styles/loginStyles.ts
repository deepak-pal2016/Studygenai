import { StyleSheet } from 'react-native';
import { Colors, Typography } from '../constant/index';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../constant/dimenstions';

const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: Colors.BACKGROUND[100],
  },
   scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },

  containeronboard: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.BACKGROUND[100],
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  aiimg: {
    width: wp(90),
    height: hp(30),
    resizeMode: 'contain',
    opacity: 1,
  },
  aitext: {
    color: Colors.TEXT[200],
    ...Typography.H3Bold24,
    fontWeight: '700',
  },
  contentview: {
    flexDirection: 'column',
    alignSelf: 'center',
    justifyContent: 'space-evenly',
    top: hp(2),
    marginTop: hp(1),
  },
  gogglebutton: {
    backgroundColor: Colors.COMMON[100],
    elevation: 1,
    width: wp(76),
    height: hp(5.9),
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: hp(4),
    borderWidth: 0.4,
    borderColor: Colors.FLOATINGINPUT[300],
  },
});

export default loginStyles;
