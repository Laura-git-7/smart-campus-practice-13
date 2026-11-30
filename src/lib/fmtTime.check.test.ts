import { describe, it, expect } from 'vitest';
import { fmtTime } from './availability';

describe('finding 2', () => {
  it('formats 1440 minutes as 24:00', () => {
    expect(fmtTime(1440)).toBe('24:00');
  });
});
