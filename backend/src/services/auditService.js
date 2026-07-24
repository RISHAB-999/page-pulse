const axios = require('axios');
const cheerio = require('cheerio');
const { normalizeAndValidateUrl } = require('../utils/urlValidator');

/**
 * Enterprise Service to execute URL audit, DOM analytics, and SPA detection across any public website
 */
class AuditService {
  /**
   * Perform comprehensive audit on target URL
   * @param {string} targetUrl 
   * @param {number} timeoutMs 
   * @returns {Promise<Object>} Audit report payload
   */
  static async auditUrl(targetUrl, timeoutMs = 10000) {
    const validation = normalizeAndValidateUrl(targetUrl);
    if (!validation.isValid) {
      const err = new Error(validation.error);
      err.statusCode = 400;
      err.code = 'INVALID_URL';
      throw err;
    }

    const finalUrl = validation.url;
    const startTime = Date.now();

    let response;
    let redirectCount = 0;

    try {
      response = await axios.get(finalUrl, {
        timeout: timeoutMs,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36 PagePulseAuditor/1.0',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
          'Cache-Control': 'no-cache',
        },
        maxRedirects: 5,
        validateStatus: () => true, // Capture 4xx/5xx HTTP statuses cleanly as audit findings
      });

      if (response.request && response.request._redirectable) {
        redirectCount = response.request._redirectable._redirectCount || 0;
      }
    } catch (error) {
      const responseTimeMs = Date.now() - startTime;
      
      if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        const timeoutErr = new Error(`Request timed out after ${timeoutMs / 1000} seconds when reaching ${finalUrl}`);
        timeoutErr.statusCode = 504;
        timeoutErr.code = 'TIMEOUT';
        timeoutErr.details = { url: finalUrl, responseTimeMs };
        throw timeoutErr;
      }
      
      if (error.code === 'ENOTFOUND' || error.code === 'EAI_AGAIN') {
        const dnsErr = new Error(`Unable to resolve host domain for ${finalUrl}. Please check the URL spelling or your internet connection.`);
        dnsErr.statusCode = 404;
        dnsErr.code = 'DNS_LOOKUP_FAILED';
        throw dnsErr;
      }

      if (error.code === 'ECONNREFUSED') {
        const connErr = new Error(`Connection refused by host at ${finalUrl}. Remote server may be offline or blocking automated requests.`);
        connErr.statusCode = 503;
        connErr.code = 'CONNECTION_REFUSED';
        throw connErr;
      }

      const genericErr = new Error(`Failed to fetch page: ${error.message}`);
      genericErr.statusCode = 500;
      genericErr.code = 'FETCH_ERROR';
      throw genericErr;
    }

    const responseTimeMs = Date.now() - startTime;
    const httpStatus = response.status;
    const contentType = response.headers['content-type'] || '';

    // Validate that response is HTML
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
      const nonHtmlErr = new Error(`Target URL returned non-HTML content type (${contentType || 'unknown'}). Page Pulse only audits HTML documents.`);
      nonHtmlErr.statusCode = 415;
      nonHtmlErr.code = 'NON_HTML_RESPONSE';
      nonHtmlErr.details = {
        httpStatus,
        contentType,
        responseTimeMs,
        url: finalUrl,
      };
      throw nonHtmlErr;
    }

    const html = response.data;
    if (typeof html !== 'string') {
      const parseErr = new Error('Failed to parse response body as text string.');
      parseErr.statusCode = 422;
      parseErr.code = 'PARSE_ERROR';
      throw parseErr;
    }

    // Parse HTML with Cheerio & perform relative path resolution and SPA detection
    const parsedData = AuditService.parseHtmlContent(html, finalUrl);

    return {
      url: finalUrl,
      hostname: new URL(finalUrl).hostname,
      auditedAt: new Date().toISOString(),
      httpStatus,
      responseTimeMs,
      contentType,
      redirectCount,
      ...parsedData,
    };
  }

  /**
   * Extract metrics from raw HTML using Cheerio, resolve relative URLs, and execute SPA detection
   * @param {string} html 
   * @param {string} baseUrl 
   * @returns {Object} Extracted metrics
   */
  static parseHtmlContent(html, baseUrl = 'https://example.com') {
    const $ = cheerio.load(html);

    // 1. Page Title with Fallbacks (<title> -> og:title -> twitter:title -> first <h1>)
    let pageTitle = $('title').first().text().trim();
    if (!pageTitle) {
      pageTitle = $('meta[property="og:title"]').attr('content')?.trim() || 
                  $('meta[name="twitter:title"]').attr('content')?.trim() || 
                  $('h1').first().text().trim() || 
                  null;
    }

    // 2. Meta Description with Fallbacks (description -> og:description -> twitter:description)
    let metaDescription = $('meta[name="description" i]').attr('content')?.trim() || null;
    if (!metaDescription) {
      metaDescription = $('meta[property="og:description"]').attr('content')?.trim() || 
                        $('meta[name="twitter:description"]').attr('content')?.trim() || 
                        null;
    }

    // 3. H1 Count & H1 elements list
    const h1Elements = [];
    $('h1').each((i, el) => {
      const text = $(el).text().trim();
      if (text) {
        h1Elements.push(text);
      }
    });
    const h1Count = $('h1').length;

    // 4. Images missing alt text (Resolving relative URLs to absolute URLs)
    const imagesMissingAlt = [];
    let totalImages = 0;

    $('img').each((idx, el) => {
      totalImages++;
      const alt = $(el).attr('alt');
      let src = $(el).attr('src') || $(el).attr('data-src') || $(el).attr('srcset') || '[No src attribute]';

      // Resolve relative image paths
      if (src && !src.startsWith('http') && !src.startsWith('data:') && !src.startsWith('[')) {
        try {
          src = new URL(src, baseUrl).href;
        } catch (e) {
          // Keep raw src if URL resolution fails
        }
      }

      if (alt === undefined || alt === null || alt.trim() === '') {
        imagesMissingAlt.push({
          index: idx + 1,
          src: src.length > 150 ? src.substring(0, 150) + '...' : src,
        });
      }
    });

    // 5. Word Count calculation
    const bodyCopy = $('body').clone();
    bodyCopy.find('script, style, noscript, svg, iframe, code, style').remove();

    const cleanText = bodyCopy.text().replace(/\s+/g, ' ').trim();
    const words = cleanText ? cleanText.split(/\s+/).filter(word => word.length > 0) : [];
    const wordCount = words.length;

    // 6. SPA / Client-Side Rendering (CSR) Detection
    const scriptSrcs = [];
    $('script').each((i, el) => {
      const src = $(el).attr('src') || '';
      if (src) scriptSrcs.push(src.toLowerCase());
    });

    const scriptText = $('script').text().toLowerCase();
    const hasSpaRoots = $('#root, #app, #__next, #__nuxt, div[data-reactroot], app-root').length > 0;
    const hasSpaFrameworkScripts = scriptSrcs.some(src => 
      src.includes('react') || src.includes('vue') || src.includes('angular') || 
      src.includes('next') || src.includes('nuxt') || src.includes('vite') || 
      src.includes('bundle') || src.includes('main.') || src.includes('app.') || src.includes('chunk')
    ) || scriptText.includes('window.__next_data__') || scriptText.includes('window.__nuxt__');

    const isClientSideRendered = (wordCount < 35 || h1Count === 0) && (hasSpaRoots || hasSpaFrameworkScripts);

    const spaNotice = isClientSideRendered
      ? 'This website appears to render most content using JavaScript (Client-Side Rendering). Results are based on the initial static HTML response.'
      : null;

    return {
      pageTitle,
      metaDescription,
      h1Count,
      h1Elements,
      totalImages,
      imagesMissingAltCount: imagesMissingAlt.length,
      imagesMissingAlt,
      wordCount,
      isClientSideRendered,
      spaNotice,
    };
  }
}

module.exports = AuditService;
