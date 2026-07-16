export interface SystemConfig {
    PORT: string;
    URL: string;
    VERSION: string;
}

export interface DatabaseConfig {
    DB_HOST: string;
    DB_PORT: string;
    DB_USER: string;
    DB_PASSWORD: string;
    DB_ROOT_PASSWORD: string;
    DB_NAME: string;
}

export interface StorageConfig {
    MINIO_ENDPOINT: string;
    MINIO_PORT: string;
    MINIO_ACCESS_KEY: string;
    MINIO_SECRET_KEY: string;
    MINIO_BUCKET_NAME: string;
}