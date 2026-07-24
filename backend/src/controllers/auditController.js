const AuditService = require('../services/auditService');

/**
 * Controller handling audit endpoints
 */
class AuditController {
  /**
   * POST /api/audit
   * Body: { url: string }
   */
  static async auditUrl(req, res, next) {
    try {
      const { url } = req.body;
      const timeoutMs = parseInt(process.env.REQUEST_TIMEOUT_MS, 10) || 10000;

      if (!url) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'MISSING_URL',
            message: 'Please provide a "url" parameter in the request body.',
          },
        });
      }

      const report = await AuditService.auditUrl(url, timeoutMs);

      return res.status(200).json({
        success: true,
        data: report,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/health
   */
  static healthCheck(req, res) {
    return res.status(200).json({
      status: 'ok',
      service: 'Page Pulse Audit Engine',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
    });
  }
}

module.exports = AuditController;
