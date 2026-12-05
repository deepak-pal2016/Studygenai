/* eslint-disable react-native/no-inline-styles */
import React, { FC, useContext, useState } from 'react';
import { Image, View, ScrollView } from 'react-native';
import { Colors, Images, Typography } from '../../../constant';
import { FloatingTextInput, TextView } from '../../../components';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../../../constant/dimenstions';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';

type SummerizeDocumentNavigationProp = NativeStackNavigationProp<
  HomeStackProps,
  'SummerizeDocument'
>;

const SummerizeDocument: FC = () => {
    const navigation = useNavigation<SummerizeDocumentNavigationProp>();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <TextView
        style={{ color: Colors.COMMON[200], ...Typography.ExtraBold18 }}
      >
        Summerize Document
      </TextView>
    </View>
  );
};

export default SummerizeDocument;
