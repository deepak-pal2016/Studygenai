import { createStackNavigator } from '@react-navigation/stack';
import { AuthStackProps } from '../@types';
import { FC } from 'react';
import { Login,Splash,Onboarding, Register } from '../screens/index';


const AuthstackNavigator:FC = () => {
    const AuthStack = createStackNavigator<AuthStackProps>();

   return(
    <>
        <AuthStack.Navigator initialRouteName='Splash' screenOptions={{headerShown:false}}>
            <AuthStack.Screen name='Login' component={Login}/>
            <AuthStack.Screen name='Splash' component={Splash}/>
            <AuthStack.Screen name='Onboarding' component={Onboarding}/>
            <AuthStack.Screen name='Register' component={Register}/>
        </AuthStack.Navigator>
    </>
   )
}


export default AuthstackNavigator;