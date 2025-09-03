export const API_ERROR_CODES = {
    SUCCESS: 200,
    INVALID_PARAMS: 400,
    INVALID_TOKEN: 401,
    PUBKEY_EXISTED: 402,
    MISMATCH_REWARD_ADDRESS: 403,
    SYSTEM_ERROR:500
};


export class BizError extends Error {
    code?: number
    data?: any
    err_msg:any

    constructor(code?: number, data?: any, message?: string, err_msg?:string) {
        super(message || err_msg);
        this.code = code
        this.data = data
        this.err_msg = err_msg
    }
}


export class HttpError extends Error {
    httpCode?: number

    constructor(httpCode?: number, message?: string) {
        super(message);
        this.httpCode = httpCode
    }
}
