import { FC, useContext } from 'react';
import { AuthstackNavigator, Homestacknavigator } from '../navigation/index';
import { localstorage } from '../helpers/localstorage';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from '../utils/navigationservice';
import { Colors } from '../constant';
import { userData, UserDataContext } from '../context/userDataContext';
const Stack = createNativeStackNavigator();

const Routes: FC = () => {
  const { isLoggedIn } = useContext<userData>(UserDataContext);


  if (isLoggedIn === undefined || isLoggedIn === 'null') return <></>;
  return (
    <NavigationContainer ref={navigationRef}>
      <StatusBar barStyle={'dark-content'} backgroundColor={Colors.PRIMARY[100]} />
      <SafeAreaView style={{ flex: 1 }}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {isLoggedIn ? (
            <>
              <Stack.Screen
                name="Homestacknavigator"
                component={Homestacknavigator}
              />
            </>
          ) : (
            <>
              <Stack.Screen
                name="AuthstackNavigator"
                component={AuthstackNavigator}
              />
            </>
          )}
        </Stack.Navigator>
      </SafeAreaView>
    </NavigationContainer>
  );
};

export default Routes;
