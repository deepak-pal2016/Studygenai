import React from 'react';
import { Text, TextStyle, StyleProp } from 'react-native';
import { FC } from 'react';
import { Typography } from '../../constant';
import Animated from 'react-native-reanimated';
interface TextProps {
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode | any;
  onPress?: () => void;
  numberOfLines?: number;
  sizemoode?: any;
  animated?: boolean;
}

const TextView: FC<TextProps> = ({
  style,
  children,
  onPress,
  numberOfLines,
  sizemoode,
  animated,
}) => {
  if (animated) {
    return (
      <Animated.Text
        ellipsizeMode={sizemoode}
        numberOfLines={numberOfLines}
        style={[Typography.BodyRegular12, style]}
        allowFontScaling={false}
        onPress={onPress}
      >
        {children}
      </Animated.Text>
    );
  }

  return (
    <Text
      ellipsizeMode={sizemoode}
      numberOfLines={numberOfLines}
      style={[Typography.BodyRegular12, style]}
      allowFontScaling={false}
      onPress={onPress}
    >
      {children}
    </Text>
  );
};

export default TextView;
