import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UserRole = 'Teacher' | 'Student' | 'Parent' | null;

interface AuthContextType {
    role: UserRole;
    login: (role: UserRole) => Promise<void>;
    logout: () => Promise<void>;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [role, setRole] = useState<UserRole>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadSession();
    }, []);

    const loadSession = async () => {
        try {
            const savedRole = await AsyncStorage.getItem('userRole');
            if (savedRole) {
                setRole(savedRole as UserRole);
            }
        } catch (e) {
            console.error('Failed to load session', e);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (newRole: UserRole) => {
        setRole(newRole);
        if (newRole) {
            await AsyncStorage.setItem('userRole', newRole);
        }
    };

    const logout = async () => {
        setRole(null);
        await AsyncStorage.removeItem('userRole');
    };

    return (
        <AuthContext.Provider value={{ role, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
