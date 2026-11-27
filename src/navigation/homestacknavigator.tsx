import { createStackNavigator } from "@react-navigation/stack";
import { HomeStackProps } from "../@types";
import { FC } from "react";
import { Dashboard } from "../screens/index";

const Homestacknavigator:FC =() => {
    const Homestack = createStackNavigator<HomeStackProps>();
    return(
        <>
        <Homestack.Navigator >
            <Homestack.Screen name='Dashboard' component={Dashboard} options={{headerShown:false}} />
        </Homestack.Navigator>
        </>
    )
}


export default Homestacknavigator;
