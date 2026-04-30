const express = require('express')

const conf = require('@open-condo/config')
const { createProxy } = require('@open-condo/miniapp-utils/helpers/proxying')

class FileProxyMiddleware {
    constructor () {
        const cfg = JSON.parse(conf['CONDO_PROXY_CONFIG'] || 'null')

        this._proxy = createProxy({
            name: 'dev-portal-api-files',
            proxyPrefix: '/api/files',
            upstreamOrigin: conf['CONDO_DOMAIN'],
            upstreamPrefix: '/api/files',
            ipProxying: cfg ? {
                proxyId: cfg.proxyId,
                proxySecret: cfg.proxySecret,
                trustProxyFn: () => true,
            } : undefined,
        })
    }

    prepareMiddleware () {
        const app = express()

        app.use('/api/files', this._proxy)

        return app
    }
}

module.exports = { FileProxyMiddleware }