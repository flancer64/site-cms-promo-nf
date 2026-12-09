// @ts-check

import {isIP} from 'node:net';

/**
 * @namespace Host_Cli_Plugin
 */
export default class Plugin {
    /**
     * @param {object} deps
     * @param {TeqFw_Web_Back_Config_Runtime__Factory} deps.runtimeFactory
     */
    constructor({runtimeFactory}) {
        this.onStartup = async function () {
            const trustIngress = process.env.HOST_TRUST_NORTHFLANK_INGRESS === 'true';
            runtimeFactory.configure({
                accessLog: {
                    enabled: true,
                    clientIp: (request) => {
                        const forwarded = request.headers['x-envoy-external-address'];
                        if (trustIngress && typeof forwarded === 'string' && isIP(forwarded)) {
                            return forwarded;
                        }
                        return request.socket.remoteAddress;
                    },
                },
            });
        };
        this.onShutdown = async function () {};
    }
}

export const __deps__ = Object.freeze({
    default: Object.freeze({
        runtimeFactory: 'TeqFw_Web_Back_Config_Runtime__Factory$',
    }),
});
