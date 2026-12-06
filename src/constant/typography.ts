import { StyleSheet } from 'react-native';
import Fonts from './fonts';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from './dimenstions';

const Typography = StyleSheet.create({
  /* =====================================================
     HEADINGS
  ===================================================== */

  H1ExtraBold32: {
    fontFamily: Fonts.Interextrabold,
    fontSize: wp(8),
    lineHeight: 40,
  },

  H2ExtraBold28: {
    fontFamily: Fonts.Interextrabold,
    fontSize: wp(7),
    lineHeight: 36,
  },
  ExtraBold24: {
    fontFamily: Fonts.Interextrabold,
    fontSize: wp(6),
    lineHeight: 32,
  },

  H3Bold24: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(6),
    lineHeight: 32,
  },

  H4Bold20: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(5),
    lineHeight: 28,
  },

  H5Bold18: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(4.5),
    lineHeight: 26,
  },

  H6Bold16: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(4),
    lineHeight: 24,
  },

  /* =====================================================
     BODY - REGULAR
  ===================================================== */

  BodyRegular16: {
    fontFamily: Fonts.Interreguglar,
    fontSize: wp(5.5),
    lineHeight: 24,
  },

  BodyRegular15: {
    fontFamily: Fonts.Interreguglar,
    fontSize: wp(4.5),
    lineHeight: 22,
  },

  BodyRegular14: {
    fontFamily: Fonts.Interreguglar,
    fontSize: wp(4),
    lineHeight: 22,
  },

  BodyRegular13: {
    fontFamily: Fonts.Interreguglar,
    fontSize: wp(3.5),
    lineHeight: 20,
  },

  BodyRegular12: {
    fontFamily: Fonts.Interreguglar,
    fontSize: wp(3),
    lineHeight: 18,
  },

  /* =====================================================
     BODY - LIGHT
  ===================================================== */

  BodyLight16: {
    fontFamily: Fonts.Interlight,
    fontSize: wp(4),
    lineHeight: 24,
  },

  BodyLight14: {
    fontFamily: Fonts.Interlight,
    fontSize: wp(3.5),
    lineHeight: 22,
  },

  BodyLight13: {
    fontFamily: Fonts.Interlight,
    fontSize: wp(3.3),
    lineHeight: 20,
  },

  BodyLight12: {
    fontFamily: Fonts.Interlight,
    fontSize: wp(3),
    lineHeight: 18,
  },

  /* =====================================================
     BODY - 24PT REGULAR
  ===================================================== */

  Body24Regular16: {
    fontFamily: Fonts.Inter24regular,
    fontSize: wp(5),
    lineHeight: 20,
  },

  Body24Regular14: {
    fontFamily: Fonts.Inter24regular,
    fontSize: wp(4.5),
    lineHeight: 22,
  },

  Body24Regular13: {
    fontFamily: Fonts.Inter24regular,
    fontSize: wp(4),
    lineHeight: 20,
  },

  Body24Regular12: {
    fontFamily: Fonts.Inter24regular,
    fontSize: wp(3),
    lineHeight: 18,
  },

  /* =====================================================
     BODY - BOLD
  ===================================================== */

  BodyBold16: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(4),
    lineHeight: 24,
  },

  BodyBold15: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(3.8),
    lineHeight: 22,
  },

  BodyBold14: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(3.5),
    lineHeight: 22,
  },

  BodyBold13: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(3.3),
    lineHeight: 20,
  },

  BodyBold12: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(3),
    lineHeight: 18,
  },

  /* =====================================================
     EXTRA BOLD
  ===================================================== */

  ExtraBold20: {
    fontFamily: Fonts.Interextrabold,
    fontSize: wp(7),
    lineHeight: 26,
  },

  ExtraBold18: {
    fontFamily: Fonts.Interextrabold,
    fontSize: wp(5),
    lineHeight: 24,
  },

  ExtraBold16: {
    fontFamily: Fonts.Interextrabold,
    fontSize: wp(4),
    lineHeight: 22,
  },
   ExtraBold15: {
    fontFamily: Fonts.Interextrabold,
    fontSize: wp(3.5),
    lineHeight: 18,
  },

  /* =====================================================
     CAPTION / SMALL TEXT
  ===================================================== */

  Caption12: {
    fontFamily: Fonts.Inter24regular,
    fontSize: wp(3),
    lineHeight: 18,
  },

  Caption11: {
    fontFamily: Fonts.Interlight,
    fontSize: wp(2.8),
    lineHeight: 16,
  },

  Footnote10: {
    fontFamily: Fonts.Interlight,
    fontSize: wp(2.5),
    lineHeight: 14,
  },

  /* =====================================================
     BUTTON
  ===================================================== */

  ButtonText16: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(4),
    lineHeight: 24,
  },

  ButtonText14: {
    fontFamily: Fonts.InterBold,
    fontSize: wp(3.5),
    lineHeight: 22,
  },

  /* =====================================================
     SPECIAL / SECONDARY TEXT
  ===================================================== */

  SecondaryText14: {
    fontFamily: Fonts.Inter24regular,
    fontSize: wp(3.5),
    lineHeight: 22,
  },

  SecondaryText12: {
    fontFamily: Fonts.Inter24regular,
    fontSize: wp(3),
    lineHeight: 18,
  },
});

export default Typography;
