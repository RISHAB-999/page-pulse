const request = require('supertest');
const app = require('../src/app');
const AuditService = require('../src/services/auditService');

describe('Page Pulse - Audit Engine & API Comprehensive Test Suite', () => {

  let consoleSpy;

  beforeAll(() => {
    // Silence console error logs during test runs for ultra-clean test output
    consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterAll(() => {
    if (consoleSpy) consoleSpy.mockRestore();
  });

  // ==========================================
  // 1. UNIT TESTS: HTML Parsing Logic & SPA Detection
  // ==========================================
  describe('AuditService.parseHtmlContent() - Parsing & SPA Detection', () => {
    it('HAPPY PATH: should correctly parse title, meta description, H1 count, images missing alt, and word count', () => {
      const mockHtml = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <title>Digital Heroes - Growth Agency</title>
          <meta name="description" content="Empowering brands through top-tier Shopify engineering and design.">
        </head>
        <body>
          <h1>Welcome to Digital Heroes</h1>
          <h1>Second Main Heading</h1>
          <p>We build exceptional digital products and scale web applications for ambitious companies worldwide.</p>
          <img src="https://example.com/logo.png" alt="Company Logo" />
          <img src="https://example.com/banner.jpg" alt="" />
          <img src="https://example.com/team.jpg" />
        </body>
        </html>
      `;

      const result = AuditService.parseHtmlContent(mockHtml);

      expect(result.pageTitle).toBe('Digital Heroes - Growth Agency');
      expect(result.metaDescription).toBe('Empowering brands through top-tier Shopify engineering and design.');
      expect(result.h1Count).toBe(2);
      expect(result.h1Elements).toEqual(['Welcome to Digital Heroes', 'Second Main Heading']);
      expect(result.totalImages).toBe(3);
      expect(result.imagesMissingAltCount).toBe(2);
      expect(result.imagesMissingAlt).toEqual([
        { index: 2, src: 'https://example.com/banner.jpg' },
        { index: 3, src: 'https://example.com/team.jpg' },
      ]);
      expect(result.wordCount).toBeGreaterThan(10);
      expect(result.isClientSideRendered).toBe(false);
      expect(result.spaNotice).toBeNull();
    });

    it('SPA DETECTION: should flag Client-Side Rendered (CSR/SPA) applications correctly', () => {
      const spaHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>React SPA App</title>
        </head>
        <body>
          <div id="root"></div>
          <script src="/assets/index-bundle.js"></script>
        </body>
        </html>
      `;

      const result = AuditService.parseHtmlContent(spaHtml);

      expect(result.isClientSideRendered).toBe(true);
      expect(result.spaNotice).toContain('This website appears to render most content using JavaScript');
      expect(result.h1Count).toBe(0);
      expect(result.wordCount).toBeLessThan(10);
    });
  });

  // ==========================================
  // 2. INTEGRATION TESTS: Express API Endpoints
  // ==========================================
  describe('POST /api/audit Endpoint Integration Tests', () => {
    
    it('FAILURE CASE 1: should return 400 Bad Request when "url" parameter is missing', async () => {
      const res = await request(app)
        .post('/api/audit')
        .send({});

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('MISSING_URL');
      expect(res.body.error.message).toContain('Please provide a "url" parameter');
    });

    it('FAILURE CASE 2: should return 400 Bad Request when an invalid/malformed URL is provided', async () => {
      const res = await request(app)
        .post('/api/audit')
        .send({ url: 'not-a-valid-url-format-xyz!!!' });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('INVALID_URL');
    });

    it('FAILURE CASE 3: should return 415 Unsupported Media Type for non-HTML target response', async () => {
      jest.spyOn(AuditService, 'auditUrl').mockImplementationOnce(async () => {
        const err = new Error('Target URL returned non-HTML content type (application/pdf). Page Pulse only audits HTML documents.');
        err.statusCode = 415;
        err.code = 'NON_HTML_RESPONSE';
        throw err;
      });

      const res = await request(app)
        .post('/api/audit')
        .send({ url: 'https://example.com/document.pdf' });

      expect(res.statusCode).toBe(415);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('NON_HTML_RESPONSE');
    });

    it('FAILURE CASE 4: should return 504 Gateway Timeout when target site times out', async () => {
      jest.spyOn(AuditService, 'auditUrl').mockImplementationOnce(async () => {
        const err = new Error('Request timed out after 10 seconds when reaching https://slow-website.com');
        err.statusCode = 504;
        err.code = 'TIMEOUT';
        throw err;
      });

      const res = await request(app)
        .post('/api/audit')
        .send({ url: 'https://slow-website.com' });

      expect(res.statusCode).toBe(504);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('TIMEOUT');
    });

    it('HTTP 404 PAGE HANDLING: should return 200 OK with httpStatus=404 in payload for missing pages', async () => {
      jest.spyOn(AuditService, 'auditUrl').mockImplementationOnce(async () => {
        return {
          url: 'https://example.com/non-existent-page-404',
          hostname: 'example.com',
          auditedAt: new Date().toISOString(),
          httpStatus: 404,
          responseTimeMs: 95,
          contentType: 'text/html; charset=utf-8',
          redirectCount: 0,
          pageTitle: '404 Not Found',
          metaDescription: null,
          h1Count: 1,
          h1Elements: ['Page Not Found'],
          totalImages: 0,
          imagesMissingAltCount: 0,
          imagesMissingAlt: [],
          wordCount: 15,
          isClientSideRendered: false,
          spaNotice: null
        };
      });

      const res = await request(app)
        .post('/api/audit')
        .send({ url: 'https://example.com/non-existent-page-404' });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.httpStatus).toBe(404);
      expect(res.body.data.pageTitle).toBe('404 Not Found');
    });

    it('HAPPY PATH: should return 200 OK and complete audit payload for valid HTML site', async () => {
      jest.spyOn(AuditService, 'auditUrl').mockImplementationOnce(async () => {
        return {
          url: 'https://digitalheroesco.com/',
          hostname: 'digitalheroesco.com',
          auditedAt: new Date().toISOString(),
          httpStatus: 200,
          responseTimeMs: 142,
          contentType: 'text/html; charset=utf-8',
          redirectCount: 0,
          pageTitle: 'Digital Heroes | Agency',
          metaDescription: 'Shopify development and digital marketing agency.',
          h1Count: 1,
          h1Elements: ['Digital Heroes Agency'],
          totalImages: 12,
          imagesMissingAltCount: 2,
          imagesMissingAlt: [
            { index: 4, src: 'https://digitalheroesco.com/img/hero.jpg' },
            { index: 9, src: 'https://digitalheroesco.com/img/badge.png' }
          ],
          wordCount: 840,
          isClientSideRendered: false,
          spaNotice: null
        };
      });

      const res = await request(app)
        .post('/api/audit')
        .send({ url: 'https://digitalheroesco.com' });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('httpStatus', 200);
      expect(res.body.data).toHaveProperty('pageTitle', 'Digital Heroes | Agency');
      expect(res.body.data).toHaveProperty('h1Count', 1);
      expect(res.body.data).toHaveProperty('wordCount', 840);
    });
  });

  describe('GET /api/health Endpoint', () => {
    it('should return 200 OK and service health status', async () => {
      const res = await request(app).get('/api/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('ok');
      expect(res.body.service).toBe('Page Pulse Audit Engine');
    });
  });
});
