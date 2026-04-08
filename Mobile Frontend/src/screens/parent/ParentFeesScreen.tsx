import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const ParentFeesScreen = () => {
    const navigation = useNavigation<NavigationProp>();

    const history = [
        {
            id: '1',
            month: 'January 2024',
            amount: 'LKR 5,500',
            status: 'PAID',
            statusColor: '#22C55E',
            statusBg: '#F0FDF4',
            iconColor: '#22C55E'
        },
        {
            id: '2',
            month: 'February 2024',
            amount: 'LKR 5,500',
            status: 'UNPAID',
            statusColor: '#EF4444',
            statusBg: '#FEF2F2',
            iconColor: '#EF4444'
        },
        {
            id: '3',
            month: 'March 2024',
            amount: 'LKR 5,500',
            status: 'PENDING',
            statusColor: '#F59E0B',
            statusBg: '#FFFBEB',
            iconColor: '#F59E0B'
        }
    ];

    return (
        <SafeAreaView style={styles.container}>
            {/* Custom Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={styles.logoContainer}>
                        <MaterialCommunityIcons name="alpha-m-box" size={32} color={COLORS.white} />
                    </View>
                    <View>
                        <Text style={styles.headerTitle}>Morai Institute</Text>
                        <Text style={styles.headerSubtitle}>Student Portal</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.profileContainer}>
                    <View style={styles.profileBox}>
                        <MaterialCommunityIcons name="account" size={24} color={COLORS.primary} />
                    </View>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Outstanding Balance Card with Gradient */}
                <LinearGradient
                    colors={['#1E60BF', '#4285F4']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.balanceCard}
                >
                    <Text style={styles.balanceLabel}>Outstanding Balance</Text>
                    <Text style={styles.balanceValue}>LKR, 5,000</Text>
                    <Text style={styles.dueDate}>Due Date: Feb 25, 2026</Text>

                    <TouchableOpacity
                        style={styles.uploadButton}
                        onPress={() => navigation.navigate('FeesUpload')}
                    >
                        <MaterialCommunityIcons name="tray-arrow-up" size={16} color={COLORS.primary} />
                        <Text style={styles.uploadButtonText}>Upload Payment Slip</Text>
                    </TouchableOpacity>
                </LinearGradient>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Payment History</Text>
                </View>

                {history.map((item) => (
                    <View key={item.id} style={styles.historyCard}>
                        <View style={styles.historyLeft}>
                            <View style={[styles.iconCircle, { backgroundColor: item.statusBg }]}>
                                <MaterialCommunityIcons
                                    name="history"
                                    size={20}
                                    color={item.iconColor}
                                />
                            </View>
                            <View>
                                <Text style={styles.historyMonth}>{item.month}</Text>
                                <Text style={styles.historyAmount}>{item.amount}</Text>
                            </View>
                        </View>
                        <View style={[styles.statusBadge, { backgroundColor: item.statusBg }]}>
                            <Text style={[styles.statusText, { color: item.statusColor }]}>{item.status}</Text>
                        </View>
                    </View>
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
    header: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.md,
        paddingBottom: SPACING.xl,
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
    headerTitle: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
    },
    profileContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    profileBox: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
        paddingHorizontal: SPACING.lg,
        marginTop: -SPACING.md, // Pull up to overlap slightly with header
    },
    balanceCard: {
        borderRadius: 24,
        padding: SPACING.xl,
        alignItems: 'center',
        ...SHADOW.medium,
        marginBottom: SPACING.xl,
    },
    balanceLabel: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 14,
        fontWeight: '600',
    },
    balanceValue: {
        color: COLORS.white,
        fontSize: 32,
        fontWeight: '900',
        marginVertical: 4,
    },
    dueDate: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        marginBottom: 20,
    },
    uploadButton: {
        backgroundColor: '#FFFFFF',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
        gap: 8,
    },
    uploadButtonText: {
        color: COLORS.primary,
        fontSize: 12,
        fontWeight: 'bold',
    },
    sectionHeader: {
        marginBottom: SPACING.md,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    historyCard: {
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
    historyLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    historyMonth: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    historyAmount: {
        fontSize: 12,
        color: COLORS.textLight,
        marginTop: 2,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '900',
    },
});

export default ParentFeesScreen;
