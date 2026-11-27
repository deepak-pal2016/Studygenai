/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { FC, useEffect } from 'react';
import { Image, View } from 'react-native';
import splashStyles from '../../../styles/splashStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TextView } from '../../../components/index';
import { Images } from '../../../constant/index';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { localstorage } from '../../../helpers/localstorage';

const Splash: FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const logoscale = useSharedValue(0);
  const logopaciy = useSharedValue(1);
  const titleopacity = useSharedValue(0);
  const translatetitleY = useSharedValue(20);
  const subtitleopacity = useSharedValue(0);

  useEffect(() => {
     let timeout: ReturnType<typeof setTimeout>;

    const checkonbaroding = () => {
      try {
        const seen = localstorage.read('hasSeenOnboarding');
        timeout = setTimeout(() => {
          if (seen) {
            navigation.navigate('Login');
          } else {
            navigation.navigate('Onboarding');
          }
        }, 2500);
      } catch (error) {
        console.log('Onboarding check error:', error);
        navigation.navigate('Onboarding');
      }
    };

    checkonbaroding();

    logoscale.value = withSequence(
      withTiming(1.7, { duration: 650 }),
      withTiming(1, { duration: 500 }),
    );

    titleopacity.value = withDelay(950, withTiming(1, { duration: 500 }));
    translatetitleY.value = withDelay(950, withTiming(1, { duration: 500 }));
    subtitleopacity.value = withDelay(1450, withTiming(1, { duration: 500 }));

    return () => {
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigation]);

  const animtatelog = useAnimatedStyle(() => {
    return {
      opacity: logopaciy.value,
      transform: [
        {
          scale: logoscale.value,
        },
      ],
    };
  });

  const opacitytitle = useAnimatedStyle(() => {
    return {
      opacity: titleopacity.value,
      transform: [
        {
          translateY: translatetitleY.value,
        },
      ],
    };
  });

  const subtitlopacity = useAnimatedStyle(() => {
    return {
      opacity: subtitleopacity.value,
    };
  });

  return (
    <Animated.View
      style={[
        splashStyles.container,
        { paddingBottom: Math.max(insets.bottom, 16) },
      ]}
    >
      <Animated.View style={[splashStyles.logoContainer]}>
        <Animated.Image
          source={Images.ic_splashlog}
          style={[splashStyles.logostyles, animtatelog]}
        />
      </Animated.View>
      <Animated.View style={opacitytitle}>
        <Animated.View
          style={{
            flexDirection: 'row',
            alignSelf: 'center',
            gap: 2,
            bottom: 5,
          }}
        >
          <TextView animated style={splashStyles.title}>
            AI
          </TextView>
          <TextView animated style={splashStyles.titlemate}>
            StudyMate
          </TextView>
        </Animated.View>
      </Animated.View>
      <Animated.View style={subtitlopacity}>
        <TextView animated style={splashStyles.subtitle}>
          Learn Smarter {'\n'} Grow Faster
        </TextView>
      </Animated.View>

      <Animated.View style={{}}>
        <Animated.Image
          source={Images.ic_boylaptop}
          style={[splashStyles.imgboy]}
        />
      </Animated.View>
    </Animated.View>
  );
};

export default Splash;
