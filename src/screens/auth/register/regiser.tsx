import React, { FC, useEffect } from 'react';
import { View, Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
} from 'react-native-reanimated';
import { Colors, Images, Typography, Icon } from '../../../constant/index';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from '../../../constant/dimenstions';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import loginStyles from '../../../styles/loginStyles';
import {
  Button,
  FloatingTextInput,
  TextView,
  CommonLoader,
  DividerWithText,
} from '../../../components/index';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';
import { useFormik } from 'formik';
import { signupSchema } from '../../../helpers/validation';
import { registerUser } from '../../../services/authservice';
import {
  requestNotificationPermission,
  getfcmtoken,
} from '../../../utils/permissons';
import {showToast} from '../../../utils/messages';

type RegisterScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  'Register'
>;

const Register: FC = () => {
  const navigation = useNavigation<RegisterScreenNavigationType>();
  const insets = useSafeAreaInsets();
  //  const {showLoader, hideLoader} = CommonLoader();

  
  const {
    values,
    errors,
    touched,
    handleSubmit,
    resetForm,
    handleChange,
    setFieldValue,
  } = useFormik({
    validationSchema: signupSchema,
    initialValues: {
      email: '',
      mobile: '',
      password: '',
      fcmtoken: '',
    },
    onSubmit: async (data: any) => {
      try {
        // showLoader()
        const result = await registerUser(data);
        console.log(result, '==');
        if (result) {
          showToast({
            type: 'success',
            title: 'Success!',
            message: 'Registration completed successfully.',
          });
          resetForm();
          navigation.navigate('Login');
        }
      } catch (error: any) {
        // hideLoader()
        let errorMessage = 'Something went wrong try agian..';
        switch (error.code) {
          case 'auth/email-already-in-use':
            errorMessage = 'This email is already regsitered..';
            break;

          case 'auth/network-request faild':
            errorMessage = 'Please check your internet connection..';
            break;

          default:
            errorMessage = error.message || errorMessage;
        }

        showToast({
          type: 'error',
          title: 'Registration Failed',
          message: errorMessage,
        });
      }
    },
  });

  useEffect(() => {
    const setupNotification = async () => {
      try {
        const permissionAndroid = await requestNotificationPermission();
        if (permissionAndroid) {
          const token = await getfcmtoken();
          if (token) {
            await setFieldValue('fcmtoken', token);
          } else {
            showToast({
              type: 'error',
              title: 'Notiication Failed',
              message: 'Fcm token not recieved get notification.',
            });
          }
        }
      } catch (error) {
        console.log('Notification Setup Error:', error);
      }
    };
    setupNotification();
  }, [setFieldValue]);

  return (
    <View
      style={[
        loginStyles.container,
        { paddingBottom: Math.max(insets.bottom, 16) },
      ]}
    >
      <View
        style={{
          alignSelf: 'flex-start',
          padding: hp(5),
          top: hp(6),
          flexDirection: 'column',
          rowGap: 4,
        }}
      >
        <TextView style={loginStyles.aitext}>Welcome Back</TextView>
        <TextView
          style={{ color: Colors.TEXT[300], ...Typography.Body24Regular16 }}
        >
          Sign up to continue your learing journey.
        </TextView>
      </View>
      <View style={loginStyles.contentview}>
        <View>
          <FloatingTextInput
            lefticon={Images.ic_email}
            value={values.email}
            placeholder="email"
            label={'Email'}
            error={errors.email}
            onChangeText={handleChange('email')}
            touched={touched.email}
            keyboardType="default"
          />
        </View>
        <View>
          <FloatingTextInput
            lefticon={Images.ic_email}
            label={'Mobile'}
            placeholder="mobile"
            touched={touched?.mobile}
            error={errors.mobile}
            value={values.mobile}
            onChangeText={handleChange('mobile')}
            keyboardType="number-pad"
          />
        </View>
        <View>
          <FloatingTextInput
            lefticon={Images.ic_lock}
            label={'Password'}
            placeholder="password"
            value={values.password}
            error={errors.password}
            touched={touched.password}
            onChangeText={handleChange('password')}
          />
        </View>
      </View>
      <Button
        style={{ top: hp(6), width: wp(85), alignSelf: 'center' }}
        titleStyle={{
          color: Colors.COMMON[100],
          ...Typography.Body24Regular14,
        }}
        title="Sign Up"
        onPress={() => handleSubmit()}
        buttonColor={Colors.PRIMARY[100]}
      />
    </View>
  );
};

export default Register;
