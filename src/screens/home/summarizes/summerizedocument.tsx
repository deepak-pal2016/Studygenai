/* eslint-disable react-native/no-inline-styles */
import React, { FC, useContext, useState } from 'react';
import { Image, View, ScrollView } from 'react-native';
import { Colors, Images, Typography } from '../../../constant';
import { FloatingTextInput, Header, TextView } from '../../../components';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../../../constant/dimenstions';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TabStackProps } from '../../../@types';
import { useNavigation } from '@react-navigation/native';
import { FileUp } from 'lucide-react-native';

type SummerizeDocumentNavigationProp = NativeStackNavigationProp<
  TabStackProps,
  'SummerizeDocument'
>;

const SummerizeDocument: FC = () => {
  const navigation = useNavigation<SummerizeDocumentNavigationProp>();
  return (
    <View style={{ flex: 1, backgroundColor: Colors.COMMON[100] }}>
      <Header
        icononline={false}
        screename="Upload Document"
        threedoticons={false}
      />
      <View style={{ flex: 1 }}>
        <View
          style={{
            width: wp(80),
            height: hp(20),
            backgroundColor: Colors.COMMON[100],
            elevation: 5,
            shadowColor: Colors.SECONDARY[100],
            shadowOffset: 0.6,
            shadowRadius: { x: 0, y: 4 },
            alignSelf: 'center',
            borderRadius: hp(1),
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            rowGap:hp(2)
          }}
        >
          <FileUp size={40} color={Colors.SECONDARY[100]} strokeWidth={2} />
          <View style={{flexDirection:'column',justifyContent:'space-evenly',alignItems:'center'}}>
            <TextView style={{color:Colors.COMMON[200], ...Typography.Body24Regular12,fontWeight:'800'}}>Tap to upload or choose file</TextView>
            <TextView style={{color:Colors.COMMON[200], ...Typography.Body24Regular12, fontWeight:'700'}}>Support PDF, DOC, DOCX (MAX 10MB)</TextView>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SummerizeDocument;
