/**
 * Calculates a transparent SEO & Technical Health Score (0-100)
 * with explicit addition/deduction line items (+20, -15, etc.).
 * 
 * @param {Object} report 
 * @returns {Object} Score breakdown, category, color, and factors list
 */
export function calculateSeoScore(report) {
  if (!report) return { score: 0, status: 'Poor', color: 'rose', factors: [] };

  const {
    httpStatus,
    responseTimeMs,
    pageTitle,
    metaDescription,
    h1Count,
    imagesMissingAltCount,
    totalImages,
    wordCount,
    isClientSideRendered,
  } = report;

  let points = 100; // Base score
  const factors = [];

  // 1. HTTP Status Code (Max 20 pts)
  if (httpStatus >= 200 && httpStatus < 300) {
    factors.push({ name: 'HTTP Status', delta: '+20', pass: true, desc: `Status ${httpStatus} OK (+20 pts)` });
  } else if (httpStatus >= 300 && httpStatus < 400) {
    points -= 10;
    factors.push({ name: 'HTTP Status', delta: '-10', pass: true, desc: `Redirect status ${httpStatus} (-10 pts)` });
  } else {
    points -= 20;
    factors.push({ name: 'HTTP Status', delta: '-20', pass: false, desc: `Error status ${httpStatus} (-20 pts)` });
  }

  // 2. Response Time (Max 20 pts)
  if (responseTimeMs < 300) {
    factors.push({ name: 'Response Time', delta: '+20', pass: true, desc: `${responseTimeMs}ms ultra fast speed (+20 pts)` });
  } else if (responseTimeMs < 600) {
    points -= 5;
    factors.push({ name: 'Response Time', delta: '-5', pass: true, desc: `${responseTimeMs}ms good speed (-5 pts)` });
  } else if (responseTimeMs < 1200) {
    points -= 10;
    factors.push({ name: 'Response Time', delta: '-10', pass: true, desc: `${responseTimeMs}ms moderate latency (-10 pts)` });
  } else {
    points -= 18;
    factors.push({ name: 'Response Time', delta: '-18', pass: false, desc: `${responseTimeMs}ms slow response (-18 pts)` });
  }

  // 3. Page Title (Max 15 pts)
  if (pageTitle && pageTitle.trim().length >= 10 && pageTitle.trim().length <= 60) {
    factors.push({ name: 'Page Title', delta: '+15', pass: true, desc: `Optimal title length (${pageTitle.length} chars) (+15 pts)` });
  } else if (pageTitle && pageTitle.trim().length > 0) {
    points -= 5;
    factors.push({ name: 'Page Title', delta: '-5', pass: true, desc: `Title present but un-optimized length (-5 pts)` });
  } else {
    points -= 15;
    factors.push({ name: 'Page Title', delta: '-15', pass: false, desc: 'Missing <title> tag (-15 pts)' });
  }

  // 4. Meta Description (Max 15 pts)
  if (metaDescription && metaDescription.trim().length >= 50 && metaDescription.trim().length <= 160) {
    factors.push({ name: 'Meta Description', delta: '+15', pass: true, desc: `Optimal meta length (${metaDescription.length} chars) (+15 pts)` });
  } else if (metaDescription && metaDescription.trim().length > 0) {
    points -= 5;
    factors.push({ name: 'Meta Description', delta: '-5', pass: true, desc: `Meta description present (-5 pts)` });
  } else {
    points -= 15;
    factors.push({ name: 'Meta Description', delta: '-15', pass: false, desc: 'Missing meta description (-15 pts)' });
  }

  // 5. H1 Tag Hierarchy (Max 15 pts)
  if (h1Count === 1) {
    factors.push({ name: 'H1 Structure', delta: '+15', pass: true, desc: 'Single primary <h1> tag present (+15 pts)' });
  } else if (h1Count > 1) {
    points -= 7;
    factors.push({ name: 'H1 Structure', delta: '-7', pass: true, desc: `Multiple <h1> tags detected (${h1Count}) (-7 pts)` });
  } else {
    // If SPA/CSR, penalize slightly less because heading is rendered client-side
    const pen = isClientSideRendered ? 8 : 15;
    points -= pen;
    factors.push({ 
      name: 'H1 Structure', 
      delta: `-${pen}`, 
      pass: false, 
      desc: isClientSideRendered 
        ? 'No H1 in static HTML (Client-Side Rendered) (-8 pts)' 
        : 'Missing <h1> tag (-15 pts)' 
    });
  }

  // 6. Image Accessibility (Max 15 pts)
  if (totalImages === 0 || imagesMissingAltCount === 0) {
    factors.push({ name: 'Image Alt Text', delta: '+15', pass: true, desc: '100% images contain alt text (+15 pts)' });
  } else {
    const missingRatio = imagesMissingAltCount / totalImages;
    const pen = Math.min(15, Math.round(missingRatio * 15));
    points -= pen;
    factors.push({ name: 'Image Alt Text', delta: `-${pen}`, pass: pen < 8, desc: `${imagesMissingAltCount} image(s) missing alt text (-${pen} pts)` });
  }

  // 7. Word Count Volume Adjustment
  if (isClientSideRendered) {
    factors.push({ name: 'Content Volume', delta: 'N/A', pass: true, desc: 'CSR page detected (Dynamic JS rendering)' });
  } else if (wordCount < 100) {
    points -= 10;
    factors.push({ name: 'Content Volume', delta: '-10', pass: false, desc: `Thin content (${wordCount} words) (-10 pts)` });
  }

  const finalScore = Math.min(100, Math.max(0, points));

  let status = 'Poor';
  let color = 'rose';

  if (finalScore >= 85) {
    status = 'Excellent';
    color = 'emerald';
  } else if (finalScore >= 70) {
    status = 'Good';
    color = 'cyan';
  } else if (finalScore >= 50) {
    status = 'Needs Improvement';
    color = 'amber';
  } else {
    status = 'Poor';
    color = 'rose';
  }

  return {
    score: finalScore,
    status,
    color,
    factors,
  };
}
