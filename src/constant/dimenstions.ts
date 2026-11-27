import { Dimensions, PixelRatio } from 'react-native';
let screenWidth = Dimensions.get('window').width;
let screenHeight = Dimensions.get('window').height;

const widthPercentageToDP = (percentage: number) => {
  return PixelRatio.roundToNearestPixel((screenWidth * percentage) / 100);
};

const heightPercentageToDP = (percentage: number) => {
  return PixelRatio.roundToNearestPixel((screenHeight * percentage) / 100);
};

export { widthPercentageToDP, heightPercentageToDP };
