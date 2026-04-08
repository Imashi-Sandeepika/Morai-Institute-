import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const ParentHomeScreen = ({ navigation }: any) => {
    const classes = [
        {
            id: '1',
            name: 'A/L Combined Mathematics',
            teacher: 'Mr. Kamal Silva',
            hours: '4 hours/week',
            students: '824 Students',
            schedule: 'Monday & Thursday',
            price: 'Rs. 2,500/month',
            icon: 'book-open-variant'
        },
        {
            id: '2',
            name: 'AS Physics',
            teacher: 'Mr. Amith Perera',
            hours: '4 hours/week',
            students: '224 Students',
            schedule: 'Wednesday & Saturday',
            price: 'Rs. 3,500/month',
            icon: 'atom'
        },
        {
            id: '3',
            name: 'SL Chemistry',
            teacher: 'Mr. P Maduwantha Perera',
            hours: '4 hours/week',
            students: '154 Students',
            schedule: 'Sunday & Tuesday',
            price: 'Rs. 2,500/month',
            icon: 'flask-outline'
        },
        {
            id: '4',
            name: 'A/L Physics Paper Class',
            teacher: 'Mr. Kamal Silva',
            hours: '2 hours/week',
            students: '154 Students',
            schedule: 'Sunday & Friday',
            price: 'Rs. 2,500/month',
            icon: 'file-document-outline'
        }
    ];

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Morai Institute" subtitle="Parent Portal" />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.welcomeSection}>
                    <Text style={styles.welcomeTitle}>Welcome back,</Text>
                    <Text style={styles.childName}>Monitoring: Pasan Weerakodi</Text>
                </View>

                <View style={styles.summaryRow}>
                    <LinearGradient
                        colors={['#FFFFFF', '#FDFDFF']}
                        style={styles.summaryCard}
                    >
                        <View style={styles.summaryHeader}>
                            <View style={[styles.iconBox, { backgroundColor: '#F5F3FF' }]}>
                                <MaterialCommunityIcons name="calendar-check" size={18} color="#8B5CF6" />
                            </View>
                            <Text style={styles.summaryLabel}>Attendance</Text>
                        </View>
                        <Text style={styles.progressText}>81%</Text>
                        <View style={styles.progressBarBg}>
                            <View style={[styles.progressBarFill, { width: '81%', backgroundColor: '#8B5CF6' }]} />
                        </View>
                    </LinearGradient>

                    <LinearGradient
                        colors={['#FFFFFF', '#FFFBFB']}
                        style={styles.summaryCard}
                    >
                        <View style={styles.summaryHeader}>
                            <View style={[styles.iconBox, { backgroundColor: '#FEF2F2' }]}>
                                <MaterialCommunityIcons name="cash-multiple" size={18} color={COLORS.danger} />
                            </View>
                            <Text style={styles.summaryLabel}>Fees</Text>
                        </View>
                        <View style={styles.pendingInfo}>
                            <Text style={styles.pendingNumber}>1 Pending</Text>
                            <Text style={styles.pendingSub}>Payment Required</Text>
                        </View>
                    </LinearGradient>
                </View>

                <View style={styles.sectionHeader}>
                    <View style={styles.sectionHeaderLeft}>
                        <Text style={styles.sectionTitle}>Child's Classes</Text>
                        <View style={styles.badgeCount}>
                            <Text style={styles.badgeText}>{classes.length}</Text>
                        </View>
                    </View>
                    <TouchableOpacity>
                        <Text style={styles.seeAllText}>See all</Text>
                    </TouchableOpacity>
                </View>

                {classes.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.classCard}
                        onPress={() => navigation.navigate('ParentClassDetails')}
                    >
                        <View style={styles.classCardHeader}>
                            <View style={[styles.classIconCircle, { backgroundColor: '#F0F9FF', borderColor: '#E0F2FE' }]}>
                                <MaterialCommunityIcons name={item.icon as any} size={24} color="#0EA5E9" />
                            </View>
                            <View style={styles.classNameContainer}>
                                <Text style={styles.className} numberOfLines={1}>{item.name}</Text>
                                <Text style={styles.classTeacher}>{item.teacher}</Text>
                            </View>
                        </View>

                        <View style={styles.badgeRow}>
                            <View style={[styles.badge, styles.hoursBadge]}>
                                <MaterialCommunityIcons name="clock-outline" size={12} color="#8B5CF6" />
                                <Text style={[styles.badgeLabel, { color: '#8B5CF6' }]}>{item.hours}</Text>
                            </View>
                            <View style={[styles.badge, styles.studentsBadge]}>
                                <MaterialCommunityIcons name="account-group-outline" size={12} color="#0EA5E9" />
                                <Text style={[styles.badgeLabel, { color: '#0EA5E9' }]}>{item.students}</Text>
                            </View>
                        </View>

                        <View style={styles.classFooter}>
                            <View style={styles.timeInfo}>
                                <MaterialCommunityIcons name="calendar-clock" size={14} color={COLORS.textLight} />
                                <Text style={styles.classSchedule}>{item.schedule}</Text>
                            </View>
                            <Text style={styles.priceText}>{item.price}</Text>
                        </View>
                    </TouchableOpacity>
                ))}

                <View style={{ height: SPACING.xl * 2 }} />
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
    welcomeTitle: {
        fontSize: 14,
        color: COLORS.textLight,
        fontWeight: '500',
    },
    childName: {
        fontSize: 20,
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
    summaryHeader: {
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
    progressText: {
        fontSize: 24,
        fontWeight: '900',
        color: COLORS.text,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: '#F1F5F9',
        borderRadius: 3,
        marginTop: 10,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    pendingInfo: {
        alignItems: 'flex-start',
    },
    pendingNumber: {
        fontSize: 18,
        fontWeight: '900',
        color: COLORS.danger,
    },
    pendingSub: {
        fontSize: 9,
        color: COLORS.textLight,
        marginTop: 4,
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
        backgroundColor: '#F0F9FF',
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: '#0EA5E9',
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
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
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
    hoursBadge: {
        backgroundColor: '#F5F3FF',
    },
    studentsBadge: {
        backgroundColor: '#F0F9FF',
    },
    badgeLabel: {
        fontSize: 11,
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
    classSchedule: {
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

export default ParentHomeScreen;
