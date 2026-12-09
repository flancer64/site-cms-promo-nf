// @ts-check

/**
 * @namespace Host_Log_Formatter
 */
export default class Formatter {
    /**
     * @param {object} deps
     * @param {TeqFw_Log_Formatter} deps.text
     */
    constructor({text}) {
        /**
         * @param {TeqFw_Log_Record} record
         * @returns {string}
         */
        this.format = function (record) {
            const data = record.data;
            if (record.source !== 'TeqFw_Web_Back_AccessLog' || data?.event !== 'http.access') {
                return text.format(record);
            }
            const result = {
                event: 'access',
                time: String(data.timestamp).replace(/\.\d{3}Z$/, 'Z'),
                ip: data.clientIp,
                method: data.method,
                path: data.path,
                status: data.status,
                ua: data.userAgent,
                ref: data.referer,
                type: typeof data.contentType === 'string' ? data.contentType.split(';', 1)[0].trim() : null,
                bytes: data.responseBodyBytes,
                ms: typeof data.durationMs === 'number' ? Math.round(data.durationMs) : null,
                ...(data.outcome === 'finished' ? {} : {outcome: data.outcome}),
            };
            return JSON.stringify(result).replace(/[\u2028\u2029]/g, char =>
                char === '\u2028' ? '\\u2028' : '\\u2029');
        };
        Object.freeze(this);
    }
}

export const __deps__ = Object.freeze({
    default: Object.freeze({
        text: 'TeqFw_Log_Formatter_Text$',
    }),
});
