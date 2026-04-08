import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../theme';

// Screens
import RoleSelectionScreen from '../screens/auth/RoleSelectionScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import TeacherHomeScreen from '../screens/teacher/TeacherHomeScreen';
import TeacherClassesScreen from '../screens/teacher/TeacherClassesScreen';
import TeacherAttendanceScreen from '../screens/teacher/TeacherAttendanceScreen';
import TeacherAnnounceScreen from '../screens/teacher/TeacherAnnounceScreen';
import TeacherStudentDetailsScreen from '../screens/teacher/TeacherStudentDetailsScreen';

import StudentHomeScreen from '../screens/student/StudentHomeScreen';
import StudentFeesScreen from '../screens/student/StudentFeesScreen';
import StudentAttendanceScreen from '../screens/student/StudentAttendanceScreen';
import StudentNotificationScreen from '../screens/student/StudentNotificationScreen';
import StudentClassDetailsScreen from '../screens/student/StudentClassDetailsScreen';

import ParentHomeScreen from '../screens/parent/ParentHomeScreen';
import ParentFeesScreen from '../screens/parent/ParentFeesScreen';
import ParentAttendanceScreen from '../screens/parent/ParentAttendanceScreen';
import ParentNotificationScreen from '../screens/parent/ParentNotificationScreen';
import ParentClassDetailsScreen from '../screens/parent/ParentClassDetailsScreen';
import FeesUploadScreen from '../screens/shared/FeesUploadScreen';

import { RootStackParamList, TeacherTabParamList, StudentTabParamList, ParentTabParamList } from '../types/navigation';

const Stack = createStackNavigator<RootStackParamList>();
const TeacherTab = createBottomTabNavigator<TeacherTabParamList>();
const StudentTab = createBottomTabNavigator<StudentTabParamList>();
const ParentTab = createBottomTabNavigator<ParentTabParamList>();

// Dummy screens for now
import { View, Text } from 'react-native';

const PlaceholderScreen = ({ name }: { name: string }) => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>{name} Screen</Text>
    </View>
);

const TeacherTabNavigator = () => (
    <TeacherTab.Navigator
        screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ color, size }) => {
                let iconName: any;
                if (route.name === 'Home') iconName = 'home-outline';
                else if (route.name === 'Classes') iconName = 'book-open-outline';
                else if (route.name === 'Attendance') iconName = 'calendar-check-outline';
                else if (route.name === 'Announce') iconName = 'bullhorn-outline';
                return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: { height: 60, paddingBottom: 10 },
        })}
    >
        <TeacherTab.Screen name="Home" component={TeacherHomeScreen} />
        <TeacherTab.Screen name="Classes" component={TeacherClassesScreen} />
        <TeacherTab.Screen name="Attendance" component={TeacherAttendanceScreen} />
        <TeacherTab.Screen name="Announce" component={TeacherAnnounceScreen} />
    </TeacherTab.Navigator>
);

const StudentTabNavigator = () => (
    <StudentTab.Navigator
        screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ color, size }) => {
                let iconName: any;
                if (route.name === 'Home') iconName = 'home-outline';
                else if (route.name === 'Fees') iconName = 'credit-card-outline';
                else if (route.name === 'Attendance') iconName = 'calendar-month-outline';
                else if (route.name === 'Notification') iconName = 'bell-outline';
                return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: COLORS.primary,
        })}
    >
        <StudentTab.Screen name="Home" component={StudentHomeScreen} />
        <StudentTab.Screen name="Fees" component={StudentFeesScreen} />
        <StudentTab.Screen name="Attendance" component={StudentAttendanceScreen} />
        <StudentTab.Screen name="Notification" component={StudentNotificationScreen} />
    </StudentTab.Navigator>
);

const ParentTabNavigator = () => (
    <ParentTab.Navigator
        screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ color, size }) => {
                let iconName: any;
                if (route.name === 'Home') iconName = 'home-outline';
                else if (route.name === 'Fees') iconName = 'credit-card-outline';
                else if (route.name === 'Attendance') iconName = 'calendar-month-outline';
                else if (route.name === 'Notification') iconName = 'bell-outline';
                return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: COLORS.primary,
        })}
    >
        <ParentTab.Screen name="Home" component={ParentHomeScreen} />
        <ParentTab.Screen name="Fees" component={ParentFeesScreen} />
        <ParentTab.Screen name="Attendance" component={ParentAttendanceScreen} />
        <ParentTab.Screen name="Notification" component={ParentNotificationScreen} />
    </ParentTab.Navigator>
);

const MainNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="TeacherTabs" component={TeacherTabNavigator} />
            <Stack.Screen name="StudentTabs" component={StudentTabNavigator} />
            <Stack.Screen name="ParentTabs" component={ParentTabNavigator} />

            {/* Detail Screens */}
            <Stack.Screen name="TeacherStudentDetails" component={TeacherStudentDetailsScreen} />
            <Stack.Screen name="StudentClassDetails" component={StudentClassDetailsScreen} />
            <Stack.Screen name="ParentClassDetails" component={ParentClassDetailsScreen} />
            <Stack.Screen name="FeesUpload" component={FeesUploadScreen} />
        </Stack.Navigator>
    );
};

export default MainNavigator;
