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
import { MessageCircle } from 'lucide-react-native';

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
      title: 'Summerize',
      subtitle: 'Documents',
      caticon: <MessageCircle size={30} color="#F17601" strokeWidth={2} />,
      screen: 'AIChat',
    },
    {
      title: 'Generate Quiz',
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
  return (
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
        <View
          style={{
            flex: 1,
            backgroundColor: Colors.COMMON[100],
            alignSelf: 'center',
            width: wp(100),
            marginTop: hp(10),
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-evenly',
            alignContent: 'flex-start',
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25,
          }}
        >
          {category.map((item, index) => (
            <View
              key={index}
              // key={item.screen}
              style={{
                width: wp(42),
                height: hp(15),
                backgroundColor: Colors.COMMON[100],
                marginTop: hp(3),
                borderRadius: 15,
                alignItems: 'flex-start',
                justifyContent: 'center',
                elevation: 5,
                shadowColor: Colors.SECONDARY[100],
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 3.84,
                paddingHorizontal: wp(7),
              }}
            >
              {item?.caticon}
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
            </View>
          ))}
        </View>
      </LinearGradient>
    </View>
  );
};
export default Dashboard;
