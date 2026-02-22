import { parseLocalDateString, toLocalDateString } from '@/utils/date';

describe('date utils', () => {
  it('formats local date as YYYY-MM-DD', () => {
    const date = new Date(2024, 0, 15);

    expect(toLocalDateString(date)).toBe('2024-01-15');
  });

  it('parses local date string without shifting day', () => {
    const date = parseLocalDateString('2024-06-03');

    expect(date.getFullYear()).toBe(2024);
    expect(date.getMonth()).toBe(5);
    expect(date.getDate()).toBe(3);
  });
});
