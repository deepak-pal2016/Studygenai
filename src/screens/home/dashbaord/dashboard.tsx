import React, { FC, useState } from 'react';
import { Image, View } from 'react-native';
import dashbaordStyles from '../../../styles/dashboardstyles';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Images, Typography } from '../../../constant';
import { FloatingTextInput, TextView } from '../../../components';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../../../constant/dimenstions';

interface Category {
  title: string;
  subtitle: string;
  caticon: any;
  screen: string;
}

const Dashboard: FC = () => {
  const [category, setCategory] = useState<Category[]>([
  {
    title: 'Chat With AI',
    subtitle: 'Ask anything',
    caticon: Images.ic_aiquiz,
    screen: 'AIChat',
  },
  {
    title: 'AI Quiz',
    subtitle: 'Test your knowledge',
    caticon: Images.ic_aiquiz,
    screen: 'AIQuiz',
  },
  {
    title: 'Study Planner',
    subtitle: 'Plan your learning',
    caticon: Images.ic_aiquiz,
    screen: 'StudyPlanner',
  },
]);
  return(
  <View style={dashbaordStyles.container}>
    <LinearGradient
      colors={[
        Colors.SECONDARY[100],
        Colors.SECONDARY[200],
        Colors.SECONDARY[300],
      ]}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={dashbaordStyles.userdetilview}
    >
      {/* Header */}
      <View style={dashbaordStyles.header}>
        <View>
          <TextView style={dashbaordStyles.heading}>Hello, Deepak</TextView>
          <TextView style={dashbaordStyles.subheading}>
            Keep Learning, Keep Growing!
          </TextView>
        </View>
        <Image source={Images.ic_user} style={dashbaordStyles.userImage} />
      </View>

      {/* Search Input */}
      <View style={dashbaordStyles.searchContainer}>
        <FloatingTextInput
          style={{ width: wp(88),alignSelf:'center', borderRadius:15, height:hp(2)}}
          lefticon={Images.ic_serach}
          value={''}
          placeholder="Search anything..."
          error={''}
          onChangeText={() => console.log('search')}
          touched={''}
          keyboardType="default"
        />
      </View>
    </LinearGradient>
    <View style={{flex:1, borderTopRightRadius:10,borderTopLeftRadius:10, backgroundColor:Colors.COMMON[100],borderTopStartRadius:20,borderTopEndRadius:20}}>

    </View>
  </View>
)
}
export default Dashboard;
