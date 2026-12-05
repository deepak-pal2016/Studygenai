/* eslint-disable react-native/no-inline-styles */
import React, { FC, useContext, useState } from 'react';
import { Image, View, ScrollView } from 'react-native';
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

type AissistanttNavigationProp = NativeStackNavigationProp<
  HomeStackProps,
  'Aissistant'
>;

const Aiasistant: FC = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <TextView  style={{ color: Colors.COMMON[200], ...Typography.ExtraBold18 }}>
        Aissistant
      </TextView>
    </View>
  );
};

export default Aiasistant;
