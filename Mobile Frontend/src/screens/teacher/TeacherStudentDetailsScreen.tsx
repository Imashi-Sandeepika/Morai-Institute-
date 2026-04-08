import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TextInput, TouchableOpacity } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const TeacherStudentDetailsScreen = () => {
    const [search, setSearch] = useState('');

    const students = [
        { id: '1', name: 'Sandeepika Imashi', class: 'Grade 11 ICT', attendance: '92%' },
        { id: '2', name: 'John Doe', class: 'Grade 11 ICT', attendance: '85%' },
        { id: '3', name: 'Jane Smith', class: 'Grade 11 ICT', attendance: '78%' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Morai Institute" subtitle="Teacher Portal" />

            <View style={styles.searchSection}>
                <View style={styles.searchBar}>
                    <MaterialCommunityIcons name="magnify" size={20} color={COLORS.textLight} />
                    <TextInput
                        style={styles.input}
                        placeholder="Search by Student Name"
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>
                <TouchableOpacity style={styles.filterBtn}>
                    <MaterialCommunityIcons name="filter-variant" size={20} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={students}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.studentCard}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
                        </View>
                        <View style={styles.info}>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.class}>{item.class}</Text>
                        </View>
                        <View style={styles.attendanceBox}>
                            <Text style={styles.attendanceVal}>{item.attendance}</Text>
                            <Text style={styles.attendanceLabel}>Attendance</Text>
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    searchSection: {
        padding: SPACING.lg,
        flexDirection: 'row',
        gap: SPACING.sm,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        paddingHorizontal: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        height: 48,
        ...SHADOW.light,
    },
    input: {
        flex: 1,
        marginLeft: SPACING.sm,
        fontSize: 14,
    },
    filterBtn: {
        width: 48,
        height: 48,
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOW.light,
    },
    listContent: {
        paddingHorizontal: SPACING.lg,
        paddingBottom: SPACING.xl,
    },
    studentCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.md,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.md,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.md,
    },
    avatarText: {
        color: COLORS.primary,
        fontWeight: '700',
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
    },
    class: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    attendanceBox: {
        alignItems: 'flex-end',
    },
    attendanceVal: {
        fontSize: 16,
        fontWeight: '800',
        color: COLORS.success,
    },
    attendanceLabel: {
        fontSize: 9,
        color: COLORS.textLight,
        textTransform: 'uppercase',
    }
});

export default TeacherStudentDetailsScreen;
