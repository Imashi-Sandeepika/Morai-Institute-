import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const StudentHomeScreen = ({ navigation }: any) => {
    const myClasses = [
        {
            id: '1',
            name: 'A/L Combined Mathematics',
            teacher: 'Mr. Kamal Silva',
            time: 'Monday & Thursday',
            price: 'Rs. 2,500/month',
            badgetValue: '4 weeks left',
            attendance: '824 Students',
            icon: 'function-variant'
        },
        {
            id: '2',
            name: 'A/L Physics',
            teacher: 'Mr. Amila Perera',
            time: 'Wednesday & Thursday',
            price: 'Rs. 3,000/month',
            badgetValue: '4 weeks left',
            attendance: '224 Students',
            icon: 'atom'
        },
        {
            id: '3',
            name: 'A/L Chemistry',
            teacher: 'Mr. K. Siridasa Perera',
            time: 'Sunday & Thursday',
            price: 'Rs. 2,500/month',
            badgetValue: '3 weeks left',
            attendance: '114 Students',
            icon: 'flask-outline'
        },
        {
            id: '4',
            name: 'A/L Physics Paper Class',
            teacher: 'Mr. Amila Perera',
            time: 'Sunday & Friday',
            price: 'Rs. 2,500/month',
            badgetValue: '2 weeks left',
            attendance: '164 Students',
            icon: 'file-document-outline'
        },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Morai Institute" subtitle="Student Portal" />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.welcomeSection}>
                    <Text style={styles.welcomeText}>Welcome back,</Text>
                    <Text style={styles.userName}>Pasan Weerakkodi</Text>
                </View>

                <View style={styles.summaryRow}>
                    <LinearGradient
                        colors={['#FFFFFF', '#F8FAFF']}
                        style={styles.summaryCard}
                    >
                        <View style={styles.summaryTop}>
                            <View style={[styles.iconBox, { backgroundColor: '#EFF6FF' }]}>
                                <MaterialCommunityIcons name="calendar-check" size={18} color={COLORS.primary} />
                            </View>
                            <Text style={styles.summaryLabel}>Attendance</Text>
                        </View>
                        <Text style={styles.summaryValue}>91%</Text>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: '91%' }]} />
                        </View>
                    </LinearGradient>

                    <LinearGradient
                        colors={['#FFFFFF', '#FFFBFB']}
                        style={styles.summaryCard}
                    >
                        <View style={styles.summaryTop}>
                            <View style={[styles.iconBox, { backgroundColor: '#FEF2F2' }]}>
                                <MaterialCommunityIcons name="credit-card-outline" size={18} color={COLORS.danger} />
                            </View>
                            <Text style={styles.summaryLabel}>Fee Status</Text>
                        </View>
                        <View style={styles.feeInfo}>
                            <View style={styles.pendingBadge}>
                                <Text style={styles.pendingText}>1 Pending</Text>
                            </View>
                            <Text style={styles.paymentNote}>Action Required</Text>
                        </View>
                    </LinearGradient>
                </View>

                <View style={styles.sectionHeader}>
                    <View style={styles.sectionHeaderLeft}>
                        <Text style={styles.sectionTitle}>My Classes</Text>
                        <View style={styles.badgeCount}>
                            <Text style={styles.badgeText}>{myClasses.length}</Text>
                        </View>
                    </View>
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>See all</Text>
                    </TouchableOpacity>
                </View>

                {myClasses.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.classCard}
                        onPress={() => navigation.navigate('StudentClassDetails')}
                    >
                        <View style={styles.classCardHeader}>
                            <View style={styles.classIconCircle}>
                                <MaterialCommunityIcons name={item.icon as any} size={24} color={COLORS.primary} />
                            </View>
                            <View style={styles.classNameContainer}>
                                <Text style={styles.className} numberOfLines={1}>{item.name}</Text>
                                <Text style={styles.classTeacher}>{item.teacher}</Text>
                            </View>
                        </View>

                        <View style={styles.badgeRow}>
                            <View style={[styles.badge, styles.weeksBadge]}>
                                <MaterialCommunityIcons name="clock-outline" size={12} color={COLORS.primary} />
                                <Text style={styles.badgeLabel}>{item.badgetValue}</Text>
                            </View>
                            <View style={[styles.badge, styles.studentsBadge]}>
                                <MaterialCommunityIcons name="account-group" size={12} color={COLORS.primary} />
                                <Text style={styles.badgeLabel}>{item.attendance}</Text>
                            </View>
                        </View>

                        <View style={styles.classFooter}>
                            <View style={styles.timeInfo}>
                                <MaterialCommunityIcons name="calendar-range" size={14} color={COLORS.textLight} />
                                <Text style={styles.classTime}>{item.time}</Text>
                            </View>
                            <Text style={styles.priceText}>{item.price}</Text>
                        </View>
                    </TouchableOpacity>
                ))}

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
        marginTop: SPACING.lg,
        marginBottom: SPACING.lg,
    },
    welcomeText: {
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
    summaryRow: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: SPACING.xl,
    },
    summaryCard: {
        flex: 1,
        padding: 16,
        borderRadius: 20,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    summaryTop: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    iconBox: {
        width: 32,
        height: 32,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    summaryLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.text,
    },
    summaryValue: {
        fontSize: 24,
        fontWeight: '900',
        color: COLORS.primary,
    },
    progressBar: {
        height: 6,
        backgroundColor: '#F1F5F9',
        borderRadius: 3,
        marginTop: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 3,
    },
    feeInfo: {
        marginTop: 2,
    },
    pendingBadge: {
        backgroundColor: '#FEF2F2',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: 'flex-start',
    },
    pendingText: {
        color: COLORS.danger,
        fontSize: 12,
        fontWeight: '900',
    },
    paymentNote: {
        fontSize: 10,
        color: COLORS.textLight,
        marginTop: 6,
        fontWeight: '600',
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
        fontWeight: '900',
        color: COLORS.text,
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
        marginBottom: 16,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    classCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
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
    classNameContainer: {
        flex: 1,
    },
    className: {
        fontSize: 15,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    classTeacher: {
        fontSize: 12,
        color: COLORS.textLight,
        marginTop: 2,
    },
    badgeRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
    },
    weeksBadge: {
        backgroundColor: '#F0F7FF',
    },
    studentsBadge: {
        backgroundColor: '#F0F7FF',
    },
    badgeLabel: {
        fontSize: 11,
        color: COLORS.primary,
        fontWeight: '700',
    },
    classFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    timeInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    classTime: {
        fontSize: 11,
        color: COLORS.textLight,
        fontWeight: '500',
    },
    priceText: {
        fontSize: 13,
        fontWeight: '900',
        color: COLORS.primary,
    },
});

export default StudentHomeScreen;
