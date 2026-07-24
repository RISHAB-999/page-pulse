/**
 * URL Validation and Normalization Utility
 */

/**
 * Validates whether a given string is a valid HTTP/HTTPS URL.
 * Automatically prepends http:// if missing standard protocol.
 * @param {string} inputUrl 
 * @returns {{ isValid: boolean, url: string|null, error: string|null }}
 */
function normalizeAndValidateUrl(inputUrl) {
  if (!inputUrl || typeof inputUrl !== 'string') {
    return { isValid: false, url: null, error: 'URL is required.' };
  }

  let trimmed = inputUrl.trim();
  
  // If no protocol is provided, default to https://
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = 'https://' + trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.toLowerCase();

    // Validate hostname contains valid host characters and format
    if (!hostname || !/^[a-z0-9.-]+$/i.test(hostname) || !hostname.includes('.')) {
      if (hostname !== 'localhost') {
        return { isValid: false, url: null, error: 'Invalid domain name format provided.' };
      }
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { isValid: false, url: null, error: 'Only HTTP and HTTPS protocols are supported.' };
    }

    return { isValid: true, url: parsed.toString(), error: null };
  } catch (err) {
    return { isValid: false, url: null, error: 'Invalid URL format provided.' };
  }
}

module.exports = {
  normalizeAndValidateUrl,
};
