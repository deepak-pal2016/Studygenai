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
import {
  MessageCircleCode,
  Sparkles,
  BrainCogIcon,
  FileText,
} from 'lucide-react-native';
import { UserDataContext } from '../../../context/userDataContext';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';

type DashboardNavigationProp = NativeStackNavigationProp<
  HomeStackProps,
  'Dashboard'
>;

interface Category {
  title: string;
  subtitle: string;
  caticon: any;
  screen: keyof HomeStackProps;
  backcolor?: string;
}

const Dashboard: FC = () => {
  const { userData } = useContext(UserDataContext);
  const navigation = useNavigation<DashboardNavigationProp>();
  const activeeScale = useRef(new Animated.Value(1)).current;
  const [category, setCategory] = useState<Category[]>([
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
      screen: 'Aiasistant',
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
      screen: 'Aiasistant',
      backcolor: Colors.SUCCESS[200],
    },
    {
      title: 'Study Planner',
      subtitle: 'Plan your learning',
      caticon: (
        <FileText size={15} color={Colors.COMMON[100]} strokeWidth={2} />
      ),
      screen: 'Aiasistant',
      backcolor: Colors.WARNING[200],
    },
  ]);

  const onPressIn = () => {
    Animated.spring(activeeScale, {
      toValue: 0.49,
      useNativeDriver: true,
    }).start();
  };

  const onPressout = () => {
    Animated.spring(activeeScale, {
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
            <Animated.View key={index} style={{ transform: [{ scale: activeeScale }] }}>
              <TouchableOpacity onPressIn={onPressIn} onPressOut={onPressout}
                activeOpacity={0.9}
                key={index}
                style={[dashbaordStyles.categoryContainer]}
                onPress={() => navigation.navigate(item.screen)}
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
              minHeight: hp(15),
              marginTop: hp(3),
              alignSelf: 'center',
            }}
          >
            <TextView
              style={{
                color: Colors.COMMON[200],
                ...Typography.ExtraBold16,
                fontWeight: 'bold',
              }}
            >
              Recent Tasks
            </TextView>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
};
export default Dashboard;
