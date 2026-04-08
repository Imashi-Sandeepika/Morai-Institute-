import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { G, Circle } from 'react-native-svg';

const TeacherAttendanceScreen = ({ navigation }: any) => {
    // Simple Pie Chart Data
    const size = 120;
    const strokeWidth = 20;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const presentPercentage = 70;
    const presentStrokeDashoffset = circumference - (circumference * presentPercentage) / 100;

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Morai Institute" subtitle="Teacher Portal" />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.titleSection}>
                    <Text style={styles.title}>Student <Text style={styles.titleBold}>Attendance</Text></Text>
                </View>

                <View style={styles.filterRow}>
                    <View style={styles.filterItem}>
                        <Text style={styles.filterText}>February 22</Text>
                        <MaterialCommunityIcons name="check-circle" size={18} color={COLORS.success} />
                    </View>
                    <View style={styles.filterItem}>
                        <Text style={styles.filterText}>Grade 11 ICT</Text>
                        <MaterialCommunityIcons name="check-circle" size={18} color={COLORS.success} />
                    </View>
                </View>

                <View style={styles.chartCard}>
                    <View style={styles.chartWrapper}>
                        <Svg width={size} height={size}>
                            <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
                                <Circle
                                    cx={size / 2}
                                    cy={size / 2}
                                    r={radius}
                                    stroke={COLORS.danger}
                                    strokeWidth={strokeWidth}
                                    fill="transparent"
                                />
                                <Circle
                                    cx={size / 2}
                                    cy={size / 2}
                                    r={radius}
                                    stroke={COLORS.success}
                                    strokeWidth={strokeWidth}
                                    strokeDasharray={circumference}
                                    strokeDashoffset={presentStrokeDashoffset}
                                    strokeLinecap="round"
                                    fill="transparent"
                                />
                            </G>
                        </Svg>
                        <View style={styles.chartInternalText}>
                            <Text style={styles.percentageText}>{presentPercentage}%</Text>
                            <Text style={styles.percentageLabel}>Present</Text>
                        </View>
                    </View>

                    <View style={styles.legendContainer}>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: COLORS.success }]} />
                            <Text style={styles.legendText}>Present: 70 (70.0%)</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: COLORS.danger }]} />
                            <Text style={styles.legendText}>Absent: 30 (30.0%)</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.tableCard}>
                    <View style={styles.tableHeader}>
                        <Text style={styles.tableHeaderText}>Present</Text>
                        <Text style={styles.tableHeaderValue}>140</Text>
                        <Text style={[styles.tableHeaderPercent, { color: COLORS.success }]}>70%</Text>
                    </View>
                    <View style={styles.tableDivider} />
                    <View style={styles.tableHeader}>
                        <Text style={styles.tableHeaderText}>Absent</Text>
                        <Text style={styles.tableHeaderValue}>60</Text>
                        <Text style={[styles.tableHeaderPercent, { color: COLORS.danger }]}>30%</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.studentDetailsButton}
                    onPress={() => navigation.navigate('TeacherStudentDetails')}
                >
                    <Text style={styles.studentDetailsText}>View Student Details</Text>
                </TouchableOpacity>

                <View style={{ height: SPACING.xl }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.lg,
    },
    titleSection: {
        marginBottom: SPACING.lg,
    },
    title: {
        fontSize: 22,
        color: COLORS.text,
    },
    titleBold: {
        fontWeight: '700',
        color: COLORS.primary,
    },
    filterRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.lg,
        gap: SPACING.md,
    },
    filterItem: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        paddingHorizontal: SPACING.md,
        paddingVertical: 12,
        borderRadius: BORDER_RADIUS.md,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    filterText: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.text,
    },
    chartCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.xl,
        alignItems: 'center',
        marginBottom: SPACING.lg,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    chartWrapper: {
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    chartInternalText: {
        position: 'absolute',
        alignItems: 'center',
    },
    percentageText: {
        fontSize: 24,
        fontWeight: '800',
        color: COLORS.primary,
    },
    percentageLabel: {
        fontSize: 10,
        color: COLORS.textLight,
    },
    legendContainer: {
        width: '100%',
        paddingTop: SPACING.md,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        gap: SPACING.sm,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 2,
        marginRight: SPACING.sm,
    },
    legendText: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    tableCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.md,
        marginBottom: SPACING.lg,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    tableHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.sm,
    },
    tableHeaderText: {
        flex: 2,
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.text,
    },
    tableHeaderValue: {
        flex: 1,
        fontSize: 15,
        textAlign: 'center',
        color: COLORS.text,
    },
    tableHeaderPercent: {
        flex: 1,
        fontSize: 15,
        textAlign: 'right',
        fontWeight: '600',
    },
    tableDivider: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: 4,
    },
    studentDetailsButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        alignItems: 'center',
        marginTop: SPACING.sm,
        ...SHADOW.medium,
    },
    studentDetailsText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});

export default TeacherAttendanceScreen;
