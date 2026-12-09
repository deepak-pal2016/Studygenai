import React, { FC } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  House,
  MessageCircle,
  FileText,
  CircleHelp,
  BriefcaseBusiness,
  UserRound,
} from 'lucide-react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../constant/dimenstions';

import { Dashboard, Aiasistant, SummerizeDocument } from '../screens/index';
import { Colors, Typography } from '../constant';

export type BottomTabParamList = {
  Home: undefined;
  Chat: undefined;
  SummerizeDocument: undefined;
  Quiz: undefined;
  Career: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabnavigator: FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: Colors.SECONDARY[300],
        tabBarInactiveTintColor: Colors.TEXT[300],
        tabBarStyle: {
          backgroundColor: Colors.COMMON[100],
          height: hp(7.5),
          paddingTop: 8,
          paddingBottom: 8,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },

        tabBarLabelStyle: {
          ...Typography.BodyRegular12,
          fontWeight: '600',
          padding: 1,
        },

        tabBarIcon: ({ color, focused }) => {
          const iconProps = {
            size: 22,
            color,
            strokeWidth: focused ? 2.5 : 2,
          };

          switch (route.name) {
            case 'Home':
              return <House {...iconProps} />;
            case 'Chat':
              return <MessageCircle {...iconProps} />;
            case 'SummerizeDocument':
              return <FileText {...iconProps} />;
            case 'Quiz':
              return <CircleHelp {...iconProps} />;
            case 'Career':
              return <BriefcaseBusiness {...iconProps} />;
            case 'Profile':
              return <UserRound {...iconProps} />;
            default:
              return null;
          }
        },
      })}
    >
      <Tab.Screen name="Home" component={Dashboard} />
      <Tab.Screen name="Chat" component={Aiasistant} />
      <Tab.Screen name="SummerizeDocument" component={SummerizeDocument} />
      <Tab.Screen name="Quiz" component={Dashboard} />
      <Tab.Screen name="Career" component={Dashboard} />
      <Tab.Screen name="Profile" component={Dashboard} />
    </Tab.Navigator>
  );
};

export default BottomTabnavigator;
