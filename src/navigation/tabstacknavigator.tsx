import React,  { FC } from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Bottomtab = createBottomTabNavigator();

function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home</Text>
    </View>
  );
}

function ExploreScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Explore</Text>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Profile</Text>
    </View>
  );
}

const  TabStackNavigator:FC =() => {
  return (
    <Bottomtab.Navigator>
      <Bottomtab.Screen name="Home" component={HomeScreen} />
      <Bottomtab.Screen name="Explore" component={ExploreScreen} />
      <Bottomtab.Screen name="Profile" component={ProfileScreen} />
    </Bottomtab.Navigator>
  );
}


export default TabStackNavigator;