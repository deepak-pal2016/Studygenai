import React, { FC } from 'react';
import {  Text, View } from 'react-native';
import dashbaordStyles from '../../../styles/dashboardstyles';

const Dashboard:FC = () => (
	<View style={dashbaordStyles.container}>
		<Text style={dashbaordStyles.title}>Dashboard</Text>
		<Text>Welcome to StudyGenieAI</Text>
	</View>
);



export default Dashboard;
