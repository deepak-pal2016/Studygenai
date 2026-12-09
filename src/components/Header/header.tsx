import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Bot, EllipsisVertical } from 'lucide-react-native';
import TextView from '../textview/textview';
import { Colors, Typography } from '../../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from '../../constant/dimenstions';

interface AIHeaderProps {
  onNewChat?: () => void;
  screename?: string;
  icononline: boolean;
  threedoticons?:boolean
}

const Header: React.FC<AIHeaderProps> = ({
  onNewChat,
  screename,
  icononline,
  threedoticons

}) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={25} color="#1F2937" strokeWidth={3} />
        </TouchableOpacity>

        {icononline && (
          <View style={styles.aiIcon}>
            <Bot size={23} color="#10B981" strokeWidth={3} />
          </View>
        )}

        <View style={styles.titleContainer}>
          <TextView
            style={{
              color: Colors.COMMON[200],
              ...Typography.BodyRegular14,
              fontWeight: '800',
            }}
          >
            {screename}
          </TextView>
          {icononline && (
            <TextView
              style={{
                color: Colors.SECONDARY[200],
                ...Typography.Body24Regular12,
              }}
            >
              Online
            </TextView>
          )}
        </View>

        {threedoticons && (
          <TouchableOpacity style={styles.newChatButton} onPress={onNewChat}>
            <EllipsisVertical size={25} color="#374151" strokeWidth={2} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.COMMON[100],
    paddingHorizontal: 16,
    paddingTop: hp(1),
    paddingBottom: 13,
    borderBottomWidth: 0,
    borderBottomColor: '#F3F4F6',
    shadowColor: Colors.SECONDARY[100],
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 36,
    height: 42,
    justifyContent: 'center',
    marginRight: 8,
  },
  aiIcon: {
    width: wp(5),
    height: hp(2),
    borderRadius: 14,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    flex: 1,
    marginLeft: 11,
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 3,
  },
  newChatButton: {
    width: 25,
    height: 25,
    borderRadius: 12,
    // backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  statusText: {
    color: Colors.SECONDARY[100],
    ...Typography.Body24Regular12,
    alignSelf: 'flex-start',
    fontWeight: '500',
  },
});
