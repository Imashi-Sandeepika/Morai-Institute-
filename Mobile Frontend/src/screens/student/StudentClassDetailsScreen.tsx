import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const StudentClassDetailsScreen = ({ navigation }: any) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.customHeader}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialCommunityIcons name="home-outline" size={24} color={COLORS.white} />
                    <Text style={styles.headerTitle}>Moral Institute</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.profileCircle}>
                    <MaterialCommunityIcons name="account" size={20} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Top Subject Card */}
                <View style={styles.topSubjectCard}>
                    <View style={styles.iconBox}>
                        <MaterialCommunityIcons name="book-open-variant" size={32} color={COLORS.white} />
                    </View>
                    <Text style={styles.subjectTitle}>A/L Combined Mathematics</Text>
                    <Text style={styles.gradeText}>Grade 11</Text>

                    <View style={styles.topStatsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>824</Text>
                            <Text style={styles.statLabel}>Total Students</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>Rs. 2,500</Text>
                            <Text style={styles.statLabel}>Monthly Fee</Text>
                        </View>
                    </View>
                </View>

                {/* Teacher Information */}
                <View style={styles.sectionHeader}>
                    <MaterialCommunityIcons name="account-tie-outline" size={20} color={COLORS.primary} />
                    <Text style={styles.sectionTitle}>Teacher Information</Text>
                </View>

                <View style={styles.teacherCard}>
                    <View style={styles.teacherHeader}>
                        <View style={styles.teacherAvatar}>
                            <MaterialCommunityIcons name="account" size={30} color={COLORS.primary} />
                        </View>
                        <View>
                            <Text style={styles.teacherName}>Mr. Kamal Silva</Text>
                            <Text style={styles.teacherSubject}>Combined Mathematics</Text>
                        </View>
                    </View>

                    <Text style={styles.teacherBio}>
                        Kamal Silva is leading Combined Mathematics specialist with 15+ years experience. He has helped many students achieve island rank in their various exams.
                    </Text>

                    <View style={styles.qualificationBadge}>
                        <MaterialCommunityIcons name="school-outline" size={16} color="#A855F7" />
                        <Text style={styles.qualificationText}>B.Sc (Hons) Mathematics University of Colombo</Text>
                    </View>

                    <View style={styles.contactInfo}>
                        <View style={styles.contactItem}>
                            <MaterialCommunityIcons name="email-outline" size={16} color={COLORS.textLight} />
                            <Text style={styles.contactText}>kamals@gmail.com</Text>
                        </View>
                        <View style={styles.contactItem}>
                            <MaterialCommunityIcons name="phone-outline" size={16} color={COLORS.textLight} />
                            <Text style={styles.contactText}>+071 67 22 434</Text>
                        </View>
                    </View>
                </View>

                {/* Class Schedule */}
                <View style={styles.sectionHeader}>
                    <MaterialCommunityIcons name="calendar-clock-outline" size={20} color={COLORS.primary} />
                    <Text style={styles.sectionTitle}>Class Schedule</Text>
                </View>

                <View style={styles.scheduleRow}>
                    <View style={styles.scheduleCard}>
                        <View style={styles.dayIcon}>
                            <Text style={styles.dayText}>Mo</Text>
                            <Text style={styles.daySub}>Monday</Text>
                        </View>
                        <Text style={styles.timeText}>4.00 PM - 6.00 PM</Text>
                        <Text style={styles.typeText}>Main Theory</Text>
                    </View>
                    <View style={styles.scheduleCard}>
                        <View style={styles.dayIcon}>
                            <Text style={styles.dayText}>Th</Text>
                            <Text style={styles.daySub}>Thursday</Text>
                        </View>
                        <Text style={styles.timeText}>4.00 PM - 6.00 PM</Text>
                        <Text style={styles.typeText}>Paper Discussion</Text>
                    </View>
                </View>

                {/* Class Information */}
                <View style={styles.sectionHeader}>
                    <MaterialCommunityIcons name="information-outline" size={20} color={COLORS.primary} />
                    <Text style={styles.sectionTitle}>Class Information</Text>
                </View>

                <View style={styles.infoCard}>
                    <Text style={styles.infoAboutTitle}>About this Class</Text>
                    <Text style={styles.infoDesc}>
                        Comprehensive A/L Combined Mathematics course covering the complete syllabus with focus on problem solving techniques and exam preparation.
                    </Text>

                    <View style={styles.infoDetailRow}>
                        <View style={[styles.infoDetailItem, { backgroundColor: '#F5F3FF' }]}>
                            <MaterialCommunityIcons name="map-marker-outline" size={16} color="#7C3AED" />
                            <Text style={[styles.infoDetailText, { color: '#7C3AED' }]}>LCO 03-1 Hall A-Second Floor</Text>
                        </View>
                        <View style={[styles.infoDetailItem, { backgroundColor: '#F0FDF4' }]}>
                            <MaterialCommunityIcons name="calendar-range" size={16} color="#15803D" />
                            <Text style={[styles.infoDetailText, { color: '#15803D' }]}>Started On 18 January 2026</Text>
                        </View>
                    </View>
                </View>

                {/* Topics / Syllabus */}
                <View style={styles.syllabusSection}>
                    <View style={styles.bulletPoint} />
                    <View style={styles.topicCard}>
                        <Text style={styles.topicText}>Applied Mathematics : Mechanics</Text>
                    </View>
                    <View style={styles.bulletPoint} />
                    <View style={styles.topicCard}>
                        <Text style={styles.topicText}>Pure Mathematics</Text>
                    </View>
                    <View style={styles.bulletPoint} />
                    <View style={styles.topicCard}>
                        <Text style={styles.topicText}>Real Paper / Medical Section</Text>
                    </View>
                </View>

                {/* Final Fee Card */}
                <View style={styles.finalFeeCard}>
                    <View style={styles.feeLeft}>
                        <Text style={styles.feeLabel}>Monthly Fee</Text>
                        <Text style={styles.feeValue}>Rs. 2,500</Text>
                        <Text style={styles.feeSub}>Monthly fee for A/L Combined Mathematics Course</Text>
                    </View>
                </View>

                <View style={{ height: SPACING.xl * 2 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    customHeader: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    headerTitle: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    profileCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
    },
    topSubjectCard: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.xl,
        paddingBottom: SPACING.xl,
        alignItems: 'center',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    iconBox: {
        width: 60,
        height: 60,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    subjectTitle: {
        color: COLORS.white,
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 4,
    },
    gradeText: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
        marginBottom: 20,
    },
    topStatsRow: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 12,
        alignItems: 'center',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: 'bold',
    },
    statLabel: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 10,
    },
    statDivider: {
        width: 1,
        height: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginHorizontal: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: SPACING.lg,
        marginTop: SPACING.xl,
        marginBottom: SPACING.md,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    teacherCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: SPACING.lg,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    teacherHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    teacherAvatar: {
        width: 50,
        height: 50,
        borderRadius: 12,
        backgroundColor: '#EFF6FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    teacherName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    teacherSubject: {
        fontSize: 11,
        color: COLORS.primary,
        fontWeight: '600',
    },
    teacherBio: {
        fontSize: 11,
        color: COLORS.textLight,
        lineHeight: 18,
        marginBottom: 12,
    },
    qualificationBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#F5F3FF',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
        marginBottom: 16,
    },
    qualificationText: {
        fontSize: 10,
        color: '#7C3AED',
        fontWeight: 'bold',
        flex: 1,
    },
    contactInfo: {
        flexDirection: 'row',
        gap: 20,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    contactText: {
        fontSize: 11,
        color: COLORS.textLight,
    },
    scheduleRow: {
        flexDirection: 'row',
        paddingHorizontal: SPACING.lg,
        gap: 12,
    },
    scheduleCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        padding: SPACING.md,
        borderRadius: BORDER_RADIUS.lg,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        alignItems: 'center',
    },
    dayIcon: {
        backgroundColor: COLORS.primary,
        width: '100%',
        paddingVertical: 8,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 10,
    },
    dayText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    daySub: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 10,
    },
    timeText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 4,
    },
    typeText: {
        fontSize: 10,
        color: COLORS.textLight,
    },
    infoCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: SPACING.lg,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    infoAboutTitle: {
        fontSize: 13,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 8,
    },
    infoDesc: {
        fontSize: 11,
        color: COLORS.textLight,
        lineHeight: 18,
        marginBottom: 16,
    },
    infoDetailRow: {
        gap: 8,
    },
    infoDetailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
    },
    infoDetailText: {
        fontSize: 11,
        fontWeight: 'bold',
    },
    syllabusSection: {
        marginTop: SPACING.xl,
        paddingHorizontal: SPACING.lg,
        gap: 12,
    },
    bulletPoint: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: COLORS.primary,
        position: 'absolute',
        left: 20,
        zIndex: 1,
    },
    topicCard: {
        backgroundColor: '#EFF6FF',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        marginLeft: 0,
        borderWidth: 1,
        borderColor: '#DBEAFE',
    },
    topicText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    finalFeeCard: {
        backgroundColor: '#EFF6FF',
        marginHorizontal: SPACING.lg,
        marginTop: SPACING.xl,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        borderWidth: 1,
        borderColor: '#DBEAFE',
    },
    feeLeft: {
        alignItems: 'center',
    },
    feeLabel: {
        fontSize: 11,
        color: COLORS.textLight,
        marginBottom: 4,
    },
    feeValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 4,
    },
    feeSub: {
        fontSize: 9,
        color: COLORS.textLight,
        textAlign: 'center',
    },
});

export default StudentClassDetailsScreen;
