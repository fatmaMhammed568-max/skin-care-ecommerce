import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import toast from 'react-hot-toast';
import { User, AuthContextType, RegisterData } from '../types';  // ✅ استيراد صحيح

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

// مفتاح التخزين في Local Storage
const STORAGE_KEYS = {
  USERS: 'beautycare_users',
  CURRENT_USER: 'beautycare_current_user',
  TOKEN: 'beautycare_token'
};

// إنشاء مستخدم افتراضي (أدمن) لأول مرة
const createDefaultUsers = (): User[] => {
  const defaultUsers: User[] = [
    {
      id: 1,
      name: 'مدير النظام',
      email: 'admin@beautycare.com',
      phone: '+966 50 000 0000',
      address: 'الرياض، المملكة العربية السعودية',
      role: 1,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      name: 'أحمد محمد',
      email: 'ahmed@example.com',
      phone: '+966 50 123 4567',
      address: 'جدة، المملكة العربية السعودية',
      role: 0,
      createdAt: new Date().toISOString()
    }
  ];
  
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
  return defaultUsers;
};

// تخزين كلمات المرور بشكل منفصل
const PASSWORD_STORAGE_KEY = 'beautycare_passwords';

const hashPassword = (password: string): string => {
  return btoa(password);
};

const verifyPassword = (plainPassword: string, userId: number): boolean => {
  try {
    const passwords = JSON.parse(localStorage.getItem(PASSWORD_STORAGE_KEY) || '{}');
    return passwords[userId] === hashPassword(plainPassword);
  } catch {
    return false;
  }
};

const savePassword = (userId: number, password: string) => {
  const passwords = JSON.parse(localStorage.getItem(PASSWORD_STORAGE_KEY) || '{}');
  passwords[userId] = hashPassword(password);
  localStorage.setItem(PASSWORD_STORAGE_KEY, JSON.stringify(passwords));
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = () => {
    try {
      const storedUsers = localStorage.getItem(STORAGE_KEYS.USERS);
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      } else {
        const defaultUsers = createDefaultUsers();
        setUsers(defaultUsers);
        savePassword(1, 'admin123');
        savePassword(2, '123456');
      }

      const currentUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      if (currentUser) {
        setUser(JSON.parse(currentUser));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const foundUser = users.find(u => u.email === email);
      
      if (!foundUser) {
        toast.error('البريد الإلكتروني غير مسجل');
        return false;
      }

      if (!verifyPassword(password, foundUser.id)) {
        toast.error('كلمة المرور غير صحيحة');
        return false;
      }

      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(foundUser));
      localStorage.setItem(STORAGE_KEYS.TOKEN, `fake-token-${foundUser.id}-${Date.now()}`);
      
      setUser(foundUser);
      toast.success(`مرحباً بعودتك يا ${foundUser.name}!`);
      
      return true;
    } catch (error) {
      console.error('Login error:', error);
      toast.error('حدث خطأ في تسجيل الدخول');
      return false;
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const existingUser = users.find(u => u.email === userData.email);
      
      if (existingUser) {
        toast.error('البريد الإلكتروني مسجل بالفعل');
        return false;
      }

      if (userData.password !== userData.password_confirmation) {
        toast.error('كلمة المرور غير متطابقة');
        return false;
      }

      if (userData.password.length < 6) {
        toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
        return false;
      }

      const newUser: User = {
        id: users.length + 1,
        name: userData.name,
        email: userData.email,
        phone: userData.phone || '',
        address: userData.address || '',
        role: 0,
        createdAt: new Date().toISOString()
      };

      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updatedUsers));
      savePassword(newUser.id, userData.password);

      toast.success('تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن');
      return true;
    } catch (error) {
      console.error('Register error:', error);
      toast.error('حدث خطأ في إنشاء الحساب');
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      
      setUser(null);
      toast.success('تم تسجيل الخروج بنجاح');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 1,
    users,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};