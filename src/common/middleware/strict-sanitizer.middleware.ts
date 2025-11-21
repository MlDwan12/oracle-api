/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Request, Response, NextFunction } from 'express';

// Правильный импорт для CommonJS
import sanitizeHtml from 'sanitize-html';

function sanitizeDeep(obj: any): void {
  if (!obj || typeof obj !== 'object') return;

  for (const key of Object.keys(obj)) {
    const val = obj[key];

    if (typeof val === 'string') {
      obj[key] = sanitizeHtml(val, {
        allowedTags: [], // удаляем ВСЕ теги
        allowedAttributes: {}, // удаляем ВСЕ атрибуты
      }).trim();
    } else if (typeof val === 'object') {
      sanitizeDeep(val);
    }
  }
}

export function strictSanitizer(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (req.body) sanitizeDeep(req.body);
  if (req.query) sanitizeDeep(req.query);
  if (req.params) sanitizeDeep(req.params);

  next();
}
