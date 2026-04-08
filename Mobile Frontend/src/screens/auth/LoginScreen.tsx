import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    Image,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import { COLORS, SPACING, BORDER_RADIUS, SHADOW } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../../services/AuthContext';
import MoraiLogo from '../../components/MoraiLogo';

type LoginScreenProps = {
    navigation: StackNavigationProp<RootStackParamList, 'Login'>;
    route: RouteProp<RootStackParamList, 'Login'>;
};

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation, route }) => {
    const { role } = route.params;
    const { login } = useAuth();
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async () => {
        // In a real app, logic would go here
        await login(role);

        if (role === 'Teacher') {
            navigation.replace('TeacherTabs');
        } else if (role === 'Student') {
            navigation.replace('StudentTabs');
        } else {
            navigation.replace('ParentTabs');
        }
    };

    const idLabel = role === 'Teacher' ? 'Teacher ID' : role === 'Student' ? 'Student ID' : 'Parent ID';
    const portalTitle = `${role} Portal`;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.topHeader}>
                <View style={styles.topHeaderContent}>
                    <View style={styles.logoMini}>
                        <MoraiLogo size={24} />
                    </View>
                    <View>
                        <Text style={styles.headerTitle}>Morai Institute</Text>
                        <Text style={styles.headerSubtitle}>{portalTitle}</Text>
                    </View>
                </View>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.content}
            >
                <View style={styles.card}>
                    <View style={styles.logoContainer}>
                        <View style={styles.logoMain}>
                            <MoraiLogo size={48} />
                        </View>
                    </View>

                    <Text style={styles.welcomeText}>Welcome Back</Text>
                    <Text style={styles.infoText}>Sign in to access your {role.toLowerCase()} portal</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>{idLabel}</Text>
                        <View style={styles.inputWrapper}>
                            <MaterialCommunityIcons name="account-outline" size={20} color={COLORS.textLight} style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder={`Enter Your ${idLabel}`}
                                value={id}
                                onChangeText={setId}
                                placeholderTextColor={COLORS.textLight}
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Password</Text>
                        <View style={styles.inputWrapper}>
                            <MaterialCommunityIcons name="lock-outline" size={20} color={COLORS.textLight} style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Enter Your Password"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                placeholderTextColor={COLORS.textLight}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                <MaterialCommunityIcons
                                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                    size={20}
                                    color={COLORS.textLight}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
                        <Text style={styles.signInButtonText}>Sign In</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.footerText}>
                    Need help? <Text style={styles.linkText}>Contact institute administration</Text>
                </Text>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary,
    },
    topHeader: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
    },
    topHeaderContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoMini: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.sm,
    },
    logoMiniText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 18,
    },
    headerTitle: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
    headerSubtitle: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
    },
    content: {
        flex: 1,
        backgroundColor: COLORS.background,
        borderTopLeftRadius: BORDER_RADIUS.xl,
        borderTopRightRadius: BORDER_RADIUS.xl,
        paddingHorizontal: SPACING.xl,
        paddingTop: SPACING.xl * 2,
        alignItems: 'center',
    },
    card: {
        backgroundColor: COLORS.white,
        width: '100%',
        borderRadius: BORDER_RADIUS.xl,
        padding: SPACING.xl,
        ...SHADOW.medium,
        alignItems: 'center',
    },
    logoContainer: {
        marginBottom: SPACING.md,
    },
    logoMain: {
        width: 80,
        height: 80,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoMainText: {
        color: COLORS.primary,
        fontSize: 32,
        fontWeight: 'bold',
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    infoText: {
        fontSize: 14,
        color: COLORS.textLight,
        marginBottom: SPACING.xl,
    },
    inputGroup: {
        width: '100%',
        marginBottom: SPACING.lg,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: SPACING.sm,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.inputBg,
        borderRadius: BORDER_RADIUS.md,
        paddingHorizontal: SPACING.md,
        height: 50,
    },
    inputIcon: {
        marginRight: SPACING.sm,
    },
    input: {
        flex: 1,
        height: '100%',
        color: COLORS.text,
        fontSize: 14,
    },
    signInButton: {
        backgroundColor: COLORS.primary,
        width: '100%',
        height: 50,
        borderRadius: BORDER_RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: SPACING.md,
        ...SHADOW.light,
    },
    signInButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
    footerText: {
        marginTop: SPACING.xl,
        fontSize: 13,
        color: COLORS.textLight,
    },
    linkText: {
        color: COLORS.text,
        fontWeight: '500',
    },
});

export default LoginScreen;
