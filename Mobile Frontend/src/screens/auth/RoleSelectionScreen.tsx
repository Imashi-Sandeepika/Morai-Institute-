import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, SafeAreaView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import MoraiLogo from '../../components/MoraiLogo';

type RoleSelectionScreenProps = {
    navigation: StackNavigationProp<RootStackParamList, 'RoleSelection'>;
};

const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({ navigation }) => {
    const roles = [
        { id: 'Teacher', title: 'Teacher', icon: require('../../assets/teacher.png') },
        { id: 'Student', title: 'Student', icon: require('../../assets/student.png') },
        { id: 'Parent', title: 'Parent', icon: require('../../assets/parent.png') },
    ] as const;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.logoCircle}>
                    <MoraiLogo size={60} />
                </View>
                <Text style={styles.title}>Morai Institute</Text>
                <Text style={styles.subtitle}>Welcome to the Institute OS</Text>
            </View>

            <View style={styles.rolesContainer}>
                {roles.map((role) => (
                    <TouchableOpacity
                        key={role.id}
                        style={styles.roleCard}
                        onPress={() => navigation.navigate('Login', { role: role.id })}
                    >
                        <View style={styles.roleIconContainer}>
                            <Image source={role.icon} style={styles.roleIconImage} />
                        </View>
                        <Text style={styles.roleTitle}>{role.title}</Text>
                        <Text style={styles.roleDesc}>Access your {role.title.toLowerCase()} portal</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        alignItems: 'center',
        marginTop: SPACING.xl * 2,
        marginBottom: SPACING.xl,
    },
    logoCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
        ...SHADOW.medium,
    },
    logoText: {
        color: COLORS.white,
        fontSize: 40,
        fontWeight: 'bold',
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.text,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textLight,
        marginTop: SPACING.xs,
    },
    rolesContainer: {
        padding: SPACING.lg,
        gap: SPACING.md,
    },
    roleCard: {
        backgroundColor: COLORS.white,
        padding: SPACING.lg,
        borderRadius: BORDER_RADIUS.lg,
        flexDirection: 'column',
        alignItems: 'center',
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    roleIconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    roleIconImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },
    roleTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: COLORS.text,
    },
    roleDesc: {
        fontSize: 14,
        color: COLORS.textLight,
        marginTop: SPACING.xs,
    },
});

export default RoleSelectionScreen;
