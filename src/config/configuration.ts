export default () => ({
    system: {
        PORT: process.env.PORT || '8080',
        URL: process.env.URL || 'http://localhost:8080',
        VERSION: process.env.VERSION || '1',
    },
    database: {
        DB_HOST: process.env.DB_HOST || 'localhost',
        DB_PORT: process.env.DB_PORT || '3306',
        DB_USER: process.env.DB_USER || 'mysql',
        DB_PASSWORD: process.env.DB_PASSWORD || '12345678',
        DB_ROOT_PASSWORD: process.env.DB_ROOT_PASSWORD || '12345678',
        DB_NAME: process.env.DB_NAME || 'notes',
    },
    Storage: {
        MINIO_ENDPOINT: process.env.MINIO_ENDPOINT || 'localhost',
        MINIO_PORT: process.env.MINIO_PORT || '9000',
        MINIO_ACCESS_KEY: process.env.MINIO_ACCESS_KEY || 'admin',
        MINIO_SECRET_KEY: process.env.MINIO_SECRET_KEY || '123456789',
        MINIO_BUCKET_NAME: process.env.MINIO_BUCKET_NAME || 'default'
    }
})