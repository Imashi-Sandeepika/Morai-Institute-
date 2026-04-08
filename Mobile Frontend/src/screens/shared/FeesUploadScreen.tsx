import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Alert, Platform } from 'react-native';
import Header from '../../components/Header';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';

const FeesUploadScreen = () => {
    const navigation = useNavigation();
    const [uploadStatus, setUploadStatus] = useState<string | null>(null);

    const handleUpload = async () => {
        try {
            let result = await DocumentPicker.getDocumentAsync({
                type: ['image/*', 'application/pdf'],
            });

            if (!result.canceled) {
                processUpload(result.assets[0].uri);
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to pick document');
        }
    };

    const takePhoto = async () => {
        try {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission Denied', 'We need camera permission to take a photo.');
                return;
            }

            let result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                quality: 1,
            });

            if (!result.canceled) {
                processUpload(result.assets[0].uri);
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to open camera');
        }
    };

    const processUpload = (uri: string) => {
        setUploadStatus('Processing...');
        // Simulate upload
        setTimeout(() => {
            setUploadStatus('Uploaded Successfully');
            Alert.alert('Success', 'Your payment proof has been uploaded and will be verified soon.', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        }, 2000);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Upload Payment Proof</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Instructions Card */}
                <View style={styles.instructionsCard}>
                    <View style={styles.instructionHeader}>
                        <MaterialCommunityIcons name="file-document-outline" size={20} color={COLORS.primary} />
                        <Text style={styles.instructionTitle}>Upload Instructions</Text>
                    </View>
                    <View style={styles.instructionList}>
                        <View style={styles.instructionItem}>
                            <View style={styles.dot} />
                            <Text style={styles.instructionText}>Upload clear image of bank slip or payment receipt</Text>
                        </View>
                        <View style={styles.instructionItem}>
                            <View style={styles.dot} />
                            <Text style={styles.instructionText}>Supported formats: JPG, PNG, PDF</Text>
                        </View>
                        <View style={styles.instructionItem}>
                            <View style={styles.dot} />
                            <Text style={styles.instructionText}>Maximum file size: 5MB</Text>
                        </View>
                        <View style={styles.instructionItem}>
                            <View style={styles.dot} />
                            <Text style={styles.instructionText}>Payment will be verified within 24 hours</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.uploadLabelRow}>
                    <Text style={styles.uploadLabel}>Payment Slip / Receipt</Text>
                </View>

                {/* Upload Box */}
                <TouchableOpacity style={styles.dashedUploadBox} onPress={handleUpload}>
                    <View style={styles.uploadIconCircle}>
                        <MaterialCommunityIcons name="cloud-upload" size={24} color={COLORS.primary} />
                    </View>
                    <Text style={styles.clickToUploadText}>Click to upload</Text>
                    <Text style={styles.dragAndDropText}>or select a file from your device</Text>
                    <Text style={styles.formatsText}>(JPG, PNG or PDF | max. 5MB)</Text>
                </TouchableOpacity>

                <Text style={styles.orText}>OR</Text>

                {/* Camera Button */}
                <TouchableOpacity style={styles.cameraButton} onPress={takePhoto}>
                    <MaterialCommunityIcons name="camera-outline" size={20} color={COLORS.primary} />
                    <Text style={styles.cameraButtonText}>Take Photo with Camera</Text>
                </TouchableOpacity>

                {/* Verification Process Alert */}
                <View style={styles.verificationAlert}>
                    <View style={styles.verificationHeader}>
                        <View style={styles.alertIconCircle}>
                            <MaterialCommunityIcons name="shield-check" size={16} color={COLORS.white} />
                        </View>
                        <View style={styles.verificationBody}>
                            <Text style={styles.verificationTitle}>Verification Process</Text>
                            <Text style={styles.verificationDesc}>
                                Once uploaded, your payment proof will be reviewed by the administration. You will receive a confirmation notification once the payment is verified.
                            </Text>
                        </View>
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
    header: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.lg,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    backButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
    content: {
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.lg,
    },
    instructionsCard: {
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        ...SHADOW.light,
        marginBottom: SPACING.xl,
    },
    instructionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    instructionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    instructionList: {
        gap: 6,
    },
    instructionItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.textLight,
        marginTop: 6,
    },
    instructionText: {
        fontSize: 11,
        color: COLORS.textLight,
        lineHeight: 16,
    },
    uploadLabelRow: {
        marginBottom: SPACING.md,
    },
    uploadLabel: {
        fontSize: 13,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    dashedUploadBox: {
        borderWidth: 1,
        borderColor: COLORS.primary,
        borderStyle: 'dashed',
        backgroundColor: '#F8FAFF',
        borderRadius: BORDER_RADIUS.md,
        paddingVertical: 30,
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    uploadIconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#EFF6FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    clickToUploadText: {
        fontSize: 13,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    dragAndDropText: {
        fontSize: 11,
        color: COLORS.textLight,
        marginTop: 2,
    },
    formatsText: {
        fontSize: 10,
        color: COLORS.textLight,
        fontWeight: '500',
        marginTop: 2,
    },
    orText: {
        textAlign: 'center',
        marginVertical: 12,
        color: COLORS.textLight,
        fontWeight: '700',
        fontSize: 12,
    },
    cameraButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 12,
        borderRadius: BORDER_RADIUS.md,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        backgroundColor: COLORS.white,
        marginBottom: SPACING.xl,
    },
    cameraButtonText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    verificationAlert: {
        backgroundColor: '#FEF2F2',
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        borderWidth: 1,
        borderColor: '#FECACA',
    },
    verificationHeader: {
        flexDirection: 'row',
        gap: 12,
    },
    alertIconCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.danger,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 2,
    },
    verificationBody: {
        flex: 1,
    },
    verificationTitle: {
        fontSize: 13,
        fontWeight: 'bold',
        color: COLORS.danger,
        marginBottom: 4,
    },
    verificationDesc: {
        fontSize: 11,
        color: '#991B1B',
        lineHeight: 16,
    },
});

export default FeesUploadScreen;
