// Easypanel API Types

export interface EasypanelConfig {
  endpoint: string;
  email: string;
  password: string;
}

export interface TrpcResponse<T> {
  result: {
    data: {
      json: T;
    };
  };
}

// Project Types
export interface Project {
  name: string;
  createdAt: string;
}

export interface ProjectWithServices extends Project {
  services: Service[];
}

export interface Service {
  name: string;
  type: ServiceType;
  enabled: boolean;
}

export type ServiceType = 
  | 'app' 
  | 'mysql' 
  | 'mariadb' 
  | 'postgres' 
  | 'mongo' 
  | 'redis' 
  | 'minio';

// Service Domain
export interface Domain {
  host: string;
  https?: boolean;
  port?: number;
  path?: string;
}

// Monitor Types
export interface SystemStats {
  cpu: number;
  memory: {
    used: number;
    total: number;
  };
  disk: {
    used: number;
    total: number;
  };
}

export interface ServiceStats {
  cpu: number;
  memory: number;
}

// User Types
export interface User {
  id: string;
  email: string;
  admin: boolean;
  createdAt: string;
}
