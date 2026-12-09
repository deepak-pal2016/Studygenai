/* eslint-disable react-native/no-inline-styles */
import React, { FC, useContext, useState, useRef } from 'react';
import {
  Image,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import dashbaordStyles from '../../../styles/dashboardstyles';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Images, Typography } from '../../../constant';
import { FloatingTextInput, TextView } from '../../../components';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../../../constant/dimenstions';
import { MessageCircleCode, Sparkles, FileText } from 'lucide-react-native';
import { UserDataContext } from '../../../context/userDataContext';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps, TabStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';

type DashboardNavigationProp = NativeStackNavigationProp<
  HomeStackProps,
  'Dashboard'
>;

interface Category {
  title: string;
  subtitle: string;
  caticon: any;
  screen: keyof TabStackProps;
  backcolor?: string;
}

const Dashboard: FC = () => {
  const { userData } = useContext(UserDataContext);
  const navigation = useNavigation<DashboardNavigationProp>();
  const [category] = useState<Category[]>([
    {
      title: 'Chat With AI',
      subtitle: 'Ask anything',
      caticon: (
        <MessageCircleCode
          size={25}
          color={Colors.COMMON[100]}
          strokeWidth={2}
        />
      ),
      screen: 'Chat',
      backcolor: Colors.SECONDARY[100],
    },
    {
      title: 'Summerize',
      subtitle: 'Documents',
      caticon: (
        <FileText size={25} color={Colors.COMMON[100]} strokeWidth={2} />
      ),
      screen: 'SummerizeDocument',
      backcolor: Colors.PRIMARY[100],
    },
    {
      title: 'Generate Quiz',
      subtitle: 'Test your knowledge',
      caticon: (
        <Sparkles size={25} color={Colors.COMMON[100]} strokeWidth={2} />
      ),
      screen: 'Chat',
      backcolor: Colors.SUCCESS[200],
    },
    {
      title: 'Study Planner',
      subtitle: 'Plan your learning',
      caticon: (
        <FileText size={15} color={Colors.COMMON[100]} strokeWidth={2} />
      ),
      screen: 'Chat',
      backcolor: Colors.WARNING[200],
    },
  ]);

  const activeeScale = useRef<Animated.Value[]>(
    category?.map(() => new Animated.Value(1)),
  ).current;
  console.log(activeeScale, '===');

  const onPressIn = (index: any) => {
    Animated.spring(activeeScale[index], {
      toValue: 0.49,
      useNativeDriver: true,
    }).start();
  };

  const onPressout = (index: any) => {
    Animated.spring(activeeScale[index], {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };
  return (
    <View style={dashbaordStyles.container}>
      <LinearGradient
        colors={[
          Colors.SECONDARY[300],
          Colors.SECONDARY[200],
          Colors.SECONDARY[100],
        ]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 0.2 }}
        style={dashbaordStyles.userdetilview}
      >
        {/* Header */}
        <View style={dashbaordStyles.header}>
          <View>
            <TextView style={dashbaordStyles.heading}>
              Hello, {userData?.name || 'User'}{' '}
            </TextView>
            <TextView style={dashbaordStyles.subheading}>
              Keep Learning, Keep Growing!
            </TextView>
          </View>
          <View style={dashbaordStyles.userImage}>
            <Image
              source={
                userData?.photo ? { uri: userData.photo } : Images.ic_user
              }
              style={{
                width: wp(13.6),
                height: hp(6.2),
                resizeMode: 'contain',
                borderRadius: 50,
              }}
            />
          </View>
        </View>

        {/* Search Input */}
        <View style={dashbaordStyles.searchContainer}>
          <FloatingTextInput
            style={{
              width: wp(88),
              alignSelf: 'center',
              borderRadius: 15,
              height: hp(2),
            }}
            lefticon={Images.ic_serach}
            value={''}
            placeholder="Search anything..."
            error={''}
            onChangeText={() => console.log('search')}
            touched={''}
            keyboardType="default"
          />
        </View>
        <ScrollView
          style={dashbaordStyles.categoryListContainer}
          contentContainerStyle={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-evenly',
            alignContent: 'flex-start',
            paddingBottom: hp(5),
          }}
          showsVerticalScrollIndicator={false}
        >
          {category.map((item, index) => (
            <Animated.View
              key={index}
              style={{ transform: [{ scale: activeeScale[index] }] }}
            >
              <TouchableOpacity
                onPressIn={() => onPressIn(index)}
                onPressOut={() => onPressout(index)}
                activeOpacity={0.9}
                key={index}
                style={[dashbaordStyles.categoryContainer]}
                onPress={() => navigation.navigate(item?.screen)}
              >
                <View
                  style={[
                    dashbaordStyles.categoryIconContainer,
                    { backgroundColor: item.backcolor },
                  ]}
                >
                  {item?.caticon}
                </View>
                <TextView
                  style={{
                    color: Colors.COMMON[200],
                    ...Typography.ExtraBold16,
                    fontWeight: 'bold',
                    alignItems: 'flex-start',
                  }}
                >
                  {item.title}
                </TextView>

                <TextView
                  style={{
                    color: Colors.TEXT[300],
                    ...Typography.Body24Regular12,
                    fontWeight: 'light',
                    alignItems: 'flex-start',
                  }}
                >
                  {item.subtitle}
                </TextView>
              </TouchableOpacity>
            </Animated.View>
          ))}

          {/* Recent Tasks */}
          <View
            style={{
              width: wp(90),
              minHeight: hp(3),
              padding: hp(1),
              justifyContent: 'space-between',
              flexDirection: 'column',
              margin: hp(1),
            }}
          >
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <View>
                <TextView
                  style={{
                    color: Colors.COMMON[200],
                    ...Typography.ExtraBold15,
                    fontWeight: 'bold',
                  }}
                >
                  Recent Tasks
                </TextView>
              </View>
              <View>
                <TextView
                  style={{
                    color: Colors.SECONDARY[100],
                    ...Typography.ExtraBold15,
                    fontWeight: 'bold',
                    textDecorationLine: 'underline',
                  }}
                >
                  See All
                </TextView>
              </View>
            </View>

            <View
              style={{
                flexDirection: 'column',
                justifyContent: 'space-between',
                top: hp(1),
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  paddingVertical: 5,
                  gap: hp(1),
                }}
              >
                <FileText
                  size={28}
                  color={Colors.COMMON[200]}
                  strokeWidth={2}
                />
                <View style={{ flexDirection: 'column', columnGap: hp(0.2) }}>
                  <TextView
                    style={{
                      color: Colors.COMMON[200],
                      ...Typography.Body24Regular12,
                      fontWeight: '900',
                    }}
                  >
                    React Native Interview Question..
                  </TextView>
                  <TextView
                    style={{
                      color: Colors.TEXT[300],
                      ...Typography.Body24Regular12,
                    }}
                  >
                    4 hours ago
                  </TextView>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  paddingVertical: 5,
                  gap: hp(1),
                }}
              >
                <FileText
                  size={28}
                  color={Colors.PRIMARY[200]}
                  strokeWidth={2}
                />
                <View style={{ flexDirection: 'column', columnGap: hp(0.2) }}>
                  <TextView
                    style={{
                      color: Colors.COMMON[200],
                      ...Typography.Body24Regular12,
                      fontWeight: '900',
                    }}
                  >
                    Summerize pdf document..
                  </TextView>
                  <TextView
                    style={{
                      color: Colors.TEXT[300],
                      ...Typography.Body24Regular12,
                    }}
                  >
                    2 hours ago
                  </TextView>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  paddingVertical: 5,
                  gap: hp(1),
                }}
              >
                <FileText
                  size={28}
                  color={Colors.COMMON[200]}
                  strokeWidth={2}
                />
                <View style={{ flexDirection: 'column', columnGap: hp(0.2) }}>
                  <TextView
                    style={{
                      color: Colors.COMMON[200],
                      ...Typography.Body24Regular12,
                      fontWeight: '900',
                    }}
                  >
                    Study Plan for learn..
                  </TextView>
                  <TextView
                    style={{
                      color: Colors.TEXT[300],
                      ...Typography.Body24Regular12,
                    }}
                  >
                    5 hours ago
                  </TextView>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
};
export default Dashboard;
