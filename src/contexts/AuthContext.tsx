import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';

export type UserRole = 'CEO' | 'Director' | 'Admin' | 'Staff';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  teamTag?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (email: string, password: string, name: string, role: UserRole) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_STORAGE_KEY = 'raghava_users';
const CURRENT_USER_STORAGE_KEY = 'raghava_current_user';
const PASSWORD_KEY_PREFIX = 'raghava_pwd_';

const getPasswordKey = (email: string) => `${PASSWORD_KEY_PREFIX}${email}`;

const safeParse = <T,>(value: string | null): T | null => {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as T;
  } catch (error) {
    console.error('Failed to parse data from localStorage', error);
    return null;
  }
};

// Demo users seeded in localStorage - matches SEED_USERS
const DEMO_USERS: User[] = [
  { id: '1', email: 'ceo@raghava.ai', name: 'Dr (Maj) Jai Prathap Reddy', role: 'CEO' },
  { id: '2', email: 'director1@raghava.ai', name: 'Sarah Williams', role: 'Director', teamTag: 'Clinical' },
  { id: '3', email: 'director2@raghava.ai', name: 'Michael Chen', role: 'Director', teamTag: 'Operations' },
  { id: '4', email: 'admin@raghava.ai', name: 'Jane Admin', role: 'Admin' },
  { id: '5', email: 'staff1@raghava.ai', name: 'Alex Johnson', role: 'Staff', teamTag: 'Clinical' },
  { id: '6', email: 'staff2@raghava.ai', name: 'Maria Garcia', role: 'Staff', teamTag: 'Operations' },
  { id: '7', email: 'staff3@raghava.ai', name: 'David Lee', role: 'Staff', teamTag: 'Finance' },
  { id: '8', email: 'director@raghava.ai', name: 'Director Demo', role: 'Director', teamTag: 'Clinical' },
  { id: '9', email: 'staff@raghava.ai', name: 'Staff Demo', role: 'Staff', teamTag: 'Clinical' },
];

const seedDemoUsers = () => {
  const existingUsers = safeParse<User[]>(localStorage.getItem(USERS_STORAGE_KEY));

  if (existingUsers && existingUsers.length > 0) {
    return;
  }

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEMO_USERS));
  DEMO_USERS.forEach((user) => {
    localStorage.setItem(getPasswordKey(user.email), 'password123');
  });
};

const readUsers = () => safeParse<User[]>(localStorage.getItem(USERS_STORAGE_KEY)) ?? [];

const persistUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
    return;
  }

  localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
};

type AuthProviderProps = { children: ReactNode };

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    seedDemoUsers();

    const storedUser = safeParse<User>(localStorage.getItem(CURRENT_USER_STORAGE_KEY));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const login = useCallback((email: string, password: string): boolean => {
    const users = readUsers();
    const foundUser = users.find((candidate) => candidate.email === email);
    
    if (!foundUser) {
      return false;
    }

    const storedPassword = localStorage.getItem(getPasswordKey(email));
    if (storedPassword !== password) {
      return false;
    }

    setUser(foundUser);
    persistUser(foundUser);
    return true;
  }, []);

  const signup = useCallback((
    email: string,
    password: string,
    name: string,
    role: UserRole
  ): boolean => {
    const users = readUsers();
    
    // Check if user already exists
    if (users.find((existingUser) => existingUser.email === email)) {
      return false;
    }

    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role
    };

    users.push(newUser);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    localStorage.setItem(getPasswordKey(email), password);
    
    setUser(newUser);
    persistUser(newUser);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    persistUser(null);
  }, []);

  const value = useMemo(() => ({
    user,
    login,
    signup,
    logout,
    isAuthenticated: !!user
  }), [login, logout, signup, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
