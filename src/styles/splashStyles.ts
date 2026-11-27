import { StyleSheet } from 'react-native';
import { Colors, Typography } from '../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../constant/dimenstions';

const splashStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.BACKGROUND[100],
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    rowGap: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 10,
  },
  logoContainer: {
    width: 110,
    height: 110,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  logoText: {
    color: '#ffffff',
    fontSize: 38,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: Colors.SECONDARY[300],
    ...Typography.ExtraBold20,
    fontWeight: 'bold',
  },
  titlemate: {
    color: Colors.COMMON[200],
    ...Typography.ExtraBold20,
    fontWeight: 'bold',
      letterSpacing:1
  },
  subtitle: {
    color: Colors.TEXT[400],
    ...Typography.ExtraBold16,
    fontWeight: '700',
    top: 3,
    textAlign:'center',
    letterSpacing:1
  },

  logostyles: {
    width: 150,
    height: 150,
    // tintColor: Colors.SECONDARY[200],
    resizeMode: 'contain',
  },

   imgboy: {
    width: wp(55),
    height: hp(30),
    // tintColor: Colors.SECONDARY[200],
    // resizeMode: 'center',
  },
});

export default splashStyles;
