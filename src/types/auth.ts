// Authentication related types and interfaces

export interface User {
  id: string;
  email: string;
  name?: string;
  role: "user" | "admin";
  createdAt: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthSession {
  user: User;
  expires: Date;
  accessToken?: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  user?: User;
  message: string;
}

// Mock Authentication Credentials
export interface MockCredentials {
  email: "admin@treeparadise.com";
  password: "treeparadise123";
}

// NextAuth Configuration Types (for optional implementation)
export interface NextAuthConfig {
  providers: any[];
  session: {
    strategy: "jwt" | "database";
    maxAge: number;
  };
  callbacks: {
    jwt: any;
    session: any;
  };
}