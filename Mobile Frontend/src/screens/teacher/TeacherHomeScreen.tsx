import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const TeacherHomeScreen = ({ navigation }: any) => {
    const todayClasses = [
        { id: '1', name: 'Grade 11 ICT', time: '1.00 P.M. - 3.00 P.M.', icon: 'desktop-tower-monitor' },
        { id: '2', name: 'Grade 12 ICT', time: '4.00 P.M. - 6.00 P.M.', icon: 'laptop' },
        { id: '3', name: 'Grade 13 ICT', time: '6.30 P.M. - 8.30 P.M.', icon: 'server' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Morai Institute" subtitle="Teacher Portal" />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.welcomeSection}>
                    <View>
                        <Text style={styles.welcomeLabel}>Welcome back,</Text>
                        <Text style={styles.userName}>Mr. Amila Perera</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.scheduleButton}
                        onPress={() => navigation.navigate('Classes')}
                    >
                        <LinearGradient
                            colors={['#1E60BF', '#4285F4']}
                            style={styles.gradientButton}
                        >
                            <MaterialCommunityIcons name="calendar-month" size={14} color={COLORS.white} />
                            <Text style={styles.scheduleButtonText}>Schedule</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* Dashboard Stats */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <View style={[styles.statIconBox, { backgroundColor: '#F0F9FF' }]}>
                            <MaterialCommunityIcons name="account-group" size={20} color="#0EA5E9" />
                        </View>
                        <Text style={styles.statValue}>1,248</Text>
                        <Text style={styles.statLabel}>Total Students</Text>
                    </View>
                    <View style={styles.statCard}>
                        <View style={[styles.statIconBox, { backgroundColor: '#F0FDF4' }]}>
                            <MaterialCommunityIcons name="check-circle-outline" size={20} color="#22C55E" />
                        </View>
                        <Text style={styles.statValue}>98%</Text>
                        <Text style={styles.statLabel}>Avg. Presence</Text>
                    </View>
                </View>

                <View style={styles.sectionHeader}>
                    <View style={styles.sectionHeaderLeft}>
                        <Text style={styles.sectionTitle}>Today's <Text style={styles.sectionTitleBold}>Classes</Text></Text>
                        <View style={styles.badgeCount}>
                            <Text style={styles.badgeText}>{todayClasses.length}</Text>
                        </View>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Classes')}>
                        <Text style={styles.seeAllText}>See all</Text>
                    </TouchableOpacity>
                </View>

                {todayClasses.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.classCard}
                        onPress={() => navigation.navigate('TeacherStudentDetails')}
                    >
                        <View style={styles.classInfo}>
                            <View style={styles.classIconCircle}>
                                <MaterialCommunityIcons name={item.icon as any} size={24} color={COLORS.primary} />
                            </View>
                            <View>
                                <Text style={styles.className}>{item.name}</Text>
                                <View style={styles.timeContainer}>
                                    <MaterialCommunityIcons name="clock-outline" size={14} color={COLORS.textLight} />
                                    <Text style={styles.classTime}>{item.time}</Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.arrowIcon}>
                            <MaterialCommunityIcons name="chevron-right" size={20} color={COLORS.textLight} />
                        </View>
                    </TouchableOpacity>
                ))}

                <TouchableOpacity
                    style={styles.studentDetailsButton}
                    onPress={() => navigation.navigate('TeacherStudentDetails')}
                >
                    <LinearGradient
                        colors={['#1E60BF', '#4285F4']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.fullWidthGradient}
                    >
                        <MaterialCommunityIcons name="account-search" size={20} color={COLORS.white} />
                        <Text style={styles.studentDetailsText}>Manage Student Records</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <View style={{ height: SPACING.xl }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    content: {
        paddingHorizontal: SPACING.lg,
        marginTop: -SPACING.lg,
    },
    welcomeSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: SPACING.lg,
        marginBottom: SPACING.xl,
    },
    welcomeLabel: {
        fontSize: 14,
        color: COLORS.textLight,
        fontWeight: '500',
    },
    userName: {
        fontSize: 22,
        fontWeight: '900',
        color: COLORS.text,
        marginTop: 2,
    },
    scheduleButton: {
        borderRadius: 12,
        overflow: 'hidden',
    },
    gradientButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 14,
        paddingVertical: 10,
    },
    scheduleButtonText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: 'bold',
    },
    statsRow: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: SPACING.xl,
    },
    statCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 16,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    statIconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '900',
        color: COLORS.text,
    },
    statLabel: {
        fontSize: 11,
        color: COLORS.textLight,
        fontWeight: '600',
        marginTop: 2,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: COLORS.text,
    },
    sectionTitleBold: {
        color: COLORS.primary,
    },
    badgeCount: {
        backgroundColor: '#EFF6FF',
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: COLORS.primary,
        fontSize: 12,
        fontWeight: 'bold',
    },
    seeAllText: {
        fontSize: 13,
        color: COLORS.primary,
        fontWeight: '700',
    },
    classCard: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    classInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    classIconCircle: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#F8F9FF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EEF2FF',
    },
    className: {
        fontSize: 15,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    timeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 4,
    },
    classTime: {
        fontSize: 12,
        color: COLORS.textLight,
        fontWeight: '500',
    },
    arrowIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        alignItems: 'center',
    },
    studentDetailsButton: {
        marginTop: SPACING.xl,
        borderRadius: 16,
        overflow: 'hidden',
        ...SHADOW.medium,
    },
    fullWidthGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        paddingVertical: 16,
    },
    studentDetailsText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default TeacherHomeScreen;
