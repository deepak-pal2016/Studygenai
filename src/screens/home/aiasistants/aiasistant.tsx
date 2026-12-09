import React, { FC, useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
  Pressable,
} from 'react-native';

import { Colors } from '../../../constant';
import { Header } from '../../../components';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../../../constant/dimenstions';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SendHorizontal, Paperclip } from 'lucide-react-native';
import styles from '../../../styles/aiassitatntStyle';

const Aiasistant: FC = () => {
  const slideAnim = useRef(new Animated.Value(100)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={{ flex: 1, backgroundColor: Colors.COMMON[100] }}>
        <Header icononline={true} screename="Ai Assistant" threedoticons={true} />
        <KeyboardAwareScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          enableOnAndroid={true}
          enableAutomaticScroll={true}
          extraScrollHeight={100}
          extraHeight={100}
          keyboardOpeningTime={0}
          keyboardShouldPersistTaps="handled"
          enableResetScrollToCoords={false}
        >
          <View style={styles.container}>
            <View></View>
            <Animated.View
              style={[
                styles.chatcontainer,
                {
                  opacity: opacityAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <Paperclip size={18} color={Colors.TEXT[300]} strokeWidth={2} />
              <TextInput
                style={styles.sendinput}
                placeholderTextColor={Colors.TEXT[400]}
                placeholder="Type a message..."
              />
              <Pressable
                style={{
                  width: wp(10),
                  height: hp(4.5),
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: Colors.SECONDARY[100],
                  borderRadius: hp(5),
                }}
              >
                <SendHorizontal
                  size={25}
                  color={Colors.COMMON[100]}
                  strokeWidth={2}
                />
              </Pressable>
            </Animated.View>
          </View>
        </KeyboardAwareScrollView>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default Aiasistant;
