import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const TeacherAnnounceScreen = () => {
    const [message, setMessage] = useState('');

    const announcements = [
        { id: '1', date: 'Feb 28, 2026', content: 'Reminder: The upcoming ICT exam will cover chapters 1-5.' },
        { id: '2', date: 'Feb 25, 2026', content: 'New study materials have been uploaded for Grade 11 ICT students.' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Morai Institute" subtitle="Teacher Portal" />

            <View style={styles.formCard}>
                <Text style={styles.label}>Send New Announcement</Text>
                <TextInput
                    style={styles.textArea}
                    placeholder="Type your announcement here..."
                    placeholderTextColor={COLORS.textLight}
                    multiline
                    numberOfLines={4}
                    value={message}
                    onChangeText={setMessage}
                />
                <TouchableOpacity
                    style={[styles.sendButton, !message && styles.sendButtonDisabled]}
                    disabled={!message}
                >
                    <MaterialCommunityIcons name="send" size={20} color={COLORS.white} />
                    <Text style={styles.sendButtonText}>Send Announcement</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.listHeader}>
                <Text style={styles.listTitle}>Previous <Text style={styles.listTitleBold}>Announcements</Text></Text>
            </View>

            <FlatList
                data={announcements}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.announceCard}>
                        <View style={styles.cardHeader}>
                            <MaterialCommunityIcons name="clock-outline" size={14} color={COLORS.textLight} />
                            <Text style={styles.dateText}>{item.date}</Text>
                        </View>
                        <Text style={styles.announceContent}>{item.content}</Text>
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
    formCard: {
        backgroundColor: COLORS.white,
        margin: SPACING.lg,
        padding: SPACING.lg,
        borderRadius: BORDER_RADIUS.lg,
        ...SHADOW.light,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    label: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    textArea: {
        backgroundColor: COLORS.inputBg,
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.md,
        height: 100,
        textAlignVertical: 'top',
        fontSize: 14,
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    sendButton: {
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: BORDER_RADIUS.md,
        gap: SPACING.sm,
    },
    sendButtonDisabled: {
        backgroundColor: COLORS.textLight,
    },
    sendButtonText: {
        color: COLORS.white,
        fontWeight: '600',
        fontSize: 14,
    },
    listHeader: {
        paddingHorizontal: SPACING.lg,
        marginBottom: SPACING.sm,
    },
    listTitle: {
        fontSize: 18,
        color: COLORS.text,
    },
    listTitleBold: {
        fontWeight: '700',
        color: COLORS.primary,
    },
    listContent: {
        padding: SPACING.lg,
    },
    announceCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
        ...SHADOW.light,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 6,
    },
    dateText: {
        fontSize: 11,
        color: COLORS.textLight,
    },
    announceContent: {
        fontSize: 14,
        color: COLORS.text,
        lineHeight: 20,
    }
});

export default TeacherAnnounceScreen;
