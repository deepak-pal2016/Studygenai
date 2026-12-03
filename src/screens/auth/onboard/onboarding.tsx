/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { FC, useEffect, useRef, useState } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  Pressable,
  useWindowDimensions,
  FlatList,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';
import { Colors, Images, Typography } from '../../../constant/index';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import loginStyles from '../../../styles/loginStyles';
import { Button, TextView } from '../../../components';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from '../../../constant/dimenstions';
import { useNavigation } from '@react-navigation/native';
import { localstorage } from '../../../helpers/localstorage';

const Onboarding: FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();
  const translatey = useSharedValue(0);
  const [activeindex, setActiveIndex] = useState(0);
  const flatlistRef = useRef<FlatList<any>>(null);
  const [list, setList] = useState([
    {
      id: 1,
      img: Images.ic_aiimg,
      title: 'Your AI Study Buddy',
      desc: `Get Instant answers and learn${'\n'} Smarter with Ai.`,
    },
    {
      id: 2,
      img: Images.ic_aidocs,
      title: 'Summarize Any Document',
      desc: `Turn long PDFs and notes into$ ${'\n'} clear key points.`,
    },
    {
      id: 3,
      img: Images.ic_aiquiz,
      title: 'Learn Practice, Grow',
      desc: `Create quizess and personalized${'\n'} study plans.`,
    },
  ]);

  const onViewlabelitemchged = React.useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  const viewabilityConfig = React.useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  useEffect(() => {
    translatey.value = withRepeat(
      withTiming(-10, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, []);

  const translateyside = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translatey.value }],
    };
  });

  const handlenext = () => {
    const nextindex = activeindex + 1;
    if (nextindex < list.length) {
      flatlistRef.current?.scrollToOffset({
        offset: nextindex * width,
        animated: true,
      });
    } else {
      navigation.navigate('Login');
      const result = localstorage.save('hasSeenOnboarding', true);
    }
  };

  const renderlist = ({ item }: { item: any }) => {
    return (
      <Animated.View
        style={{
          width: Dimensions.get('window').width,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Animated.Image
          source={item?.img}
          style={[loginStyles.aiimg, translateyside]}
        />
        <Animated.View style={{ flexDirection: 'column', rowGap: 10 }}>
          <TextView style={loginStyles.aitext}>{item?.title}</TextView>
          <TextView
            style={{
              textAlign: 'center',
              color: Colors.TEXT[300],
              ...Typography.Body24Regular16,
            }}
          >
            {item?.desc}
          </TextView>
        </Animated.View>
      </Animated.View>
    );
  };

  return (
    <Animated.View
      style={[
        loginStyles.containeronboard,
        { paddingBottom: Math.max(insets.bottom, 16) },
      ]}
    >
      <Animated.FlatList
        ref={flatlistRef}
        style={{ flexGrow: 0 }}
        data={list}
        renderItem={renderlist}
        keyExtractor={item => String(item.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewlabelitemchged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 20,
          gap: 8,
        }}
      >
        {list.map((item, index) => (
          <View
            key={item.id}
            // eslint-disable-next-line react-native/no-inline-styles
            style={{
              top: 6,
              width: activeindex === index ? 20 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor:
                activeindex === index ? Colors.PRIMARY[200] : Colors.TEXT[300],
            }}
          />
        ))}
      </View>
      <Button
        gradientColors={Colors.LINEAR.SECONDARY.colors}
        style={{ width: wp(50), top: hp(5), elevation: 2 }}
        title={activeindex === list.length - 1 ? 'Get Started' : 'Next'}
        titleStyle={{
          color: Colors.COMMON[100],
          ...Typography.Body24Regular13,
          fontWeight: '800',
        }}
        onPress={handlenext}
      />
    </Animated.View>
  );
};

export default Onboarding;
