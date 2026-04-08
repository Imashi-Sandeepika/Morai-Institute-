import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../theme';
import MoraiLogo from './MoraiLogo';

interface HeaderProps {
    title: string;
    subtitle: string;
    showProfile?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, showProfile = true }) => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity style={styles.logoContainer}>
                        <View style={styles.logoBase}>
                            <MoraiLogo size={32} />
                        </View>
                    </TouchableOpacity>
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>{title}</Text>
                        <Text style={styles.subtitle}>{subtitle}</Text>
                    </View>
                </View>
                {showProfile && (
                    <TouchableOpacity style={styles.profileContainer}>
                        <View style={styles.profileCircle}>
                            <MaterialCommunityIcons name="account" size={24} color={COLORS.primary} />
                        </View>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.md,
        paddingBottom: SPACING.xl,
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    logoContainer: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoBase: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    textContainer: {
        justifyContent: 'center',
    },
    title: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    subtitle: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
    },
    profileContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
    }
});

export default Header;
