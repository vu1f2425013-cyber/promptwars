/**
 * Security, sanitization, and PII protection module for Smart Bharat
 */

// Simple XOR and Base64 encryption to demonstrate client-side data protection for PII
const ENCRYPTION_KEY = 'SMART_BHARAT_SECURE_KEY_2026';

export const Security = {
  /**
   * Sanitizes user input to prevent HTML injection, XSS, and dangerous scripting.
   */
  sanitizeInput(text: string): string {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  },

  /**
   * Detects and blocks potential SQL injection keywords.
   */
  preventSqlInjection(text: string): string {
    if (!text) return '';
    const dangerousPatterns = [
      /UNION\s+SELECT/i,
      /SELECT\s+.*\s+FROM/i,
      /INSERT\s+INTO/i,
      /DROP\s+TABLE/i,
      /UPDATE\s+.*\s+SET/i,
      /OR\s+1\s*=\s*1/i,
      /--/
    ];
    let sanitized = text;
    dangerousPatterns.forEach((pattern) => {
      sanitized = sanitized.replace(pattern, '[REDACTED_QUERY_PATTERN]');
    });
    return sanitized;
  },

  /**
   * Simple client-side encryption to prevent plain text PII leakage in localStorage
   */
  encryptData(data: any): string {
    try {
      const jsonStr = JSON.stringify(data);
      let result = '';
      for (let i = 0; i < jsonStr.length; i++) {
        const charCode = jsonStr.charCodeAt(i) ^ ENCRYPTION_KEY.charCodeAt(i % ENCRYPTION_KEY.length);
        result += String.fromCharCode(charCode);
      }
      return btoa(result);
    } catch (e) {
      console.error('Encryption failure, fallback to plain text', e);
      return JSON.stringify(data);
    }
  },

  /**
   * Decrypts encrypted citizen data from local storage
   */
  decryptData(encryptedStr: string): any {
    try {
      if (!encryptedStr) return null;
      // If it's plain JSON object (legacy data), just return parsed JSON
      if (encryptedStr.startsWith('{') || encryptedStr.startsWith('[')) {
        return JSON.parse(encryptedStr);
      }
      
      const decoded = atob(encryptedStr);
      let result = '';
      for (let i = 0; i < decoded.length; i++) {
        const charCode = decoded.charCodeAt(i) ^ ENCRYPTION_KEY.charCodeAt(i % ENCRYPTION_KEY.length);
        result += String.fromCharCode(charCode);
      }
      return JSON.parse(result);
    } catch (e) {
      console.warn('Decryption failed, treating as raw string or standard JSON:', e);
      try {
        return JSON.parse(encryptedStr);
      } catch {
        return encryptedStr;
      }
    }
  },

  /**
   * Validates file upload format, file type, and maximum bytes.
   */
  validateUpload(fileSize: number, mimeType: string, allowedTypes: string[], maxBytes: number) {
    if (fileSize > maxBytes) {
      return {
        isValid: false,
        error: `File size exceeds the limit of ${(maxBytes / (1024 * 1024)).toFixed(0)}MB.`
      };
    }
    if (!allowedTypes.includes(mimeType)) {
      return {
        isValid: false,
        error: `Invalid file type. Supported formats: ${allowedTypes.map(t => t.split('/')[1].toUpperCase()).join(', ')}`
      };
    }
    return { isValid: true, error: null };
  },

  /**
   * Simulates a lightweight client-side rate limiter for public buttons or submissions
   */
  isRateLimited(actionKey: string, limitMs = 1500): boolean {
    const lastAction = localStorage.getItem(`rate_limit_${actionKey}`);
    const now = Date.now();
    if (lastAction) {
      const timeElapsed = now - parseInt(lastAction);
      if (timeElapsed < limitMs) {
        return true;
      }
    }
    localStorage.setItem(`rate_limit_${actionKey}`, now.toString());
    return false;
  }
};
