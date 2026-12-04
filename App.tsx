import 'react-native-gesture-handler';
import './src/config/googlesignin'
import { NavigationContainer } from '@react-navigation/native';
import { FC } from 'react';
import { StyleSheet } from 'react-native';
import Routes from './src/routes/index';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Provider as PaperProvider } from 'react-native-paper';
import Toast from 'react-native-toast-message';
import React from 'react';
import { UserDataContextProvider } from './src/context/userDataContext';

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

const App: FC = () => {
  return (
    <GestureHandlerRootView style={styles.root}>
      <UserDataContextProvider>
        <PaperProvider>
          <SafeAreaView style={{ flex: 1 }}>
              <Routes />
            <Toast />
          </SafeAreaView>
        </PaperProvider>
      </UserDataContextProvider>
    </GestureHandlerRootView>
  );
};

export default App;
