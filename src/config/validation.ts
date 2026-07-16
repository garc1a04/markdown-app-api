import * as joi from 'joi';

export const schema: joi.ObjectSchema = joi.object({
    PORT: joi.string().required(),
    URL: joi.string().required().uri(),
    VERSION: joi.string().required(),

    DB_HOST: joi.string().required(),
    DB_PORT: joi.string().required(),
    DB_USER: joi.string().required(),
    DB_PASSWORD: joi.string().required(),
    DB_ROOT_PASSWORD: joi.string().required(),
    DB_NAME: joi.string().required(),

    MINIO_ENDPOINT: joi.string().required(),
    MINIO_PORT: joi.string().required(),
    MINIO_ACCESS_KEY: joi.string().required(),
    MINIO_SECRET_KEY: joi.string().required(),
    MINIO_BUCKET_NAME: joi.string().required()
});