import React, { FC, useContext, useState, useRef } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Pressable,
  ScrollView,
  Animated,
} from 'react-native';
import { useFormik } from 'formik';
import { Colors, Images, Typography } from '../../../constant/index';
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
  DividerWithText,
} from '../../../components/index';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';
import { signinSchema } from '../../../helpers/validation';
import { userLogin, googleLogin } from '../../../services/authservice';
import { showToast } from '../../../utils/messages';
import Loader from '../../../components/CommonLoader/commonLoader';
import { UserDataContext } from '../../../context/userDataContext';
import { localstorage } from '../../../helpers/localstorage';
import { userData } from '../../../context/userDataContext';

type LoginScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  'Login'
>;

const Login: FC = () => {
  const navigation = useNavigation<LoginScreenNavigationType>();
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);
  const { setIsLoggedIn, setUserData } = useContext<userData>(UserDataContext);
  const scale = useRef(new Animated.Value(1)).current;
  const applescale = useRef(new Animated.Value(1)).current;

  const { values, errors, touched, handleSubmit, handleChange } = useFormik({
    validationSchema: signinSchema,
    initialValues: {
      email: 'dpal@expediens.com',
      password: '123456',
    },
    onSubmit: async (data: any) => {
      try {
        setLoading(true);
        const result = await userLogin(data);
        if (result && result.uid) {
          localstorage.save('@user', result);
          localstorage.save('@login', true);
          setIsLoggedIn(true);
          setUserData(result);
          showToast({
            type: 'success',
            title: 'Login Success',
            message: 'Login Succcessfully..',
          });
        } else {
          showToast({
            type: 'error',
            title: 'Login failed',
            message: 'Sorry please try again..',
          });
        }
      } catch (error: any) {
        console.log(error, 'error');
        let errorMessage = 'Something went wrong try again..';
        switch (error.code) {
          case 'auth/invalid-credential':
            errorMessage = 'Invalid login credentails..';
            break;
          default:
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            errorMessage = error.message || errorMessage;
        }

        showToast({
          type: 'error',
          title: 'Login failed',
          message: errorMessage,
        });
      } finally {
        setLoading(false);
      }
    },
  });

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.94,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  
   const onPressInapple = () => {
    Animated.spring(applescale, {
      toValue: 0.94,
      useNativeDriver: true,
    }).start();
  };

  const onPressOutapple = () => {
    Animated.spring(applescale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handlleGoogleLogin = async () => {
    try {
      setLoading(true);
      const result = await googleLogin();
      if (result && result.uid) {
        localstorage.save('@user', result);
        localstorage.save('@login', true);
        setIsLoggedIn(true);
        setUserData(result);
        showToast({
          type: 'success',
          title: 'Login Success',
          message: 'Facebook login sucessfully..',
        });
      } else {
        showToast({
          type: 'error',
          title: 'Login failed',
          message: 'Sorry please try again..',
        });
      }
    } catch (err: any) {
      console.log('google login error', err);
      showToast({
        type: 'error',
        title: 'Login failed',
        message: 'error in login',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={[
        loginStyles.container,
        { paddingBottom: Math.max(insets.bottom, 16) },
      ]}
    >
      <Loader visible={loading} />
      <ScrollView
        contentContainerStyle={[
          loginStyles.scrollContent,
          {
            paddingBottom: Math.max(insets.bottom, 10),
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            alignSelf: 'flex-start',
            padding: hp(2),
            top: hp(6),
            flexDirection: 'column',
            rowGap: 4,
          }}
        >
          <TextView style={loginStyles.aitext}>Welcome Back</TextView>
          <TextView
            style={{ color: Colors.TEXT[300], ...Typography.Body24Regular13 }}
          >
            Sign in to continue your learing journey.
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
              lefticon={Images.ic_lock}
              value={values.password}
              label={'Password'}
              placeholder="password"
              error={errors.password}
              onChangeText={handleChange('password')}
              touched={touched.password}
            />
          </View>
        </View>
        <Button
          style={{ top: hp(6), width: wp(85), alignSelf: 'center' }}
          titleStyle={{
            color: Colors.COMMON[100],
            ...Typography.Body24Regular14,
          }}
          title="Login"
          onPress={() => handleSubmit()}
          buttonColor={Colors.PRIMARY[100]}
        />

        <View
          style={{ flexDirection: 'column', alignSelf: 'center', top: hp(2) }}
        >
          <View style={{ alignSelf: 'center', top: hp(6) }}>
            <DividerWithText title="or" />
          </View>

          <View style={{ margin: hp(5) }}>
            <Animated.View style={{ transform: [{ scale: scale }] }}>
              <TouchableOpacity
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                onPress={handlleGoogleLogin}
                activeOpacity={0.9}
                style={loginStyles.gogglebutton}
              >
                <Image
                  source={Images.ic_google}
                  style={{ width: wp(5), height: hp(5), resizeMode: 'contain' }}
                />
                <TextView
                  style={{
                    color: Colors.TEXT[300],
                    ...Typography.Body24Regular13,
                    left: hp(2),
                  }}
                >
                  Continue with Google
                </TextView>
              </TouchableOpacity>
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: applescale }] }}>
              <TouchableOpacity
                onPressIn={onPressInapple}
                onPressOut={onPressOutapple}
                activeOpacity={0.9}
                style={loginStyles.gogglebutton}
              >
                <Image
                  source={Images.ic_apple}
                  style={{ width: wp(5), height: hp(5), resizeMode: 'contain' }}
                />
                <TextView
                  style={{
                    color: Colors.TEXT[300],
                    ...Typography.Body24Regular13,
                    left: hp(2),
                  }}
                >
                  Continue with Apple
                </TextView>
              </TouchableOpacity>
            </Animated.View>
            <Pressable
              style={{ padding: 20, flexDirection: 'row', alignSelf: 'center' }}
              onPress={() => navigation.navigate('Register')}
            >
              <TextView
                style={{
                  alignSelf: 'center',
                  color: Colors.FLOATINGINPUT[400],
                  ...Typography.BodyBold12,
                }}
              >
                Don't have an account?
              </TextView>
              <TextView
                style={{
                  left: 5,
                  alignSelf: 'center',
                  color: Colors.SECONDARY[300],
                  ...Typography.BodyBold12,
                  textDecorationColor: 'orange',
                  textDecorationLine: 'underline',
                }}
              >
                Sign Up
              </TextView>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Login;
