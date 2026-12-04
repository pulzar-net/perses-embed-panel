import { embeddable, frameSrc, ratioOf } from './embed';

describe('embeddable', () => {
  it.each(['https://camporesearch.com/embed?cam=cam1', 'http://localhost:5173/embed', 'http://localhost/'])(
    'allows %s',
    (url) => expect(embeddable(url)).toBeDefined(),
  );

  it.each([
    '',
    'camporesearch.com/embed',
    'http://camporesearch.com/embed',
    'http://localhost.example.com/',
    'javascript:alert(1)',
    'data:text/html,<p>hi</p>',
    'ftp://camporesearch.com/',
    'https://',
  ])('refuses %j', (url) => expect(embeddable(url)).toBeUndefined());
});

describe('frameSrc', () => {
  it('adds the theme to a URL without a query', () => {
    expect(frameSrc('https://example.com/embed', 'dark')).toBe('https://example.com/embed?theme=dark');
  });

  it('adds the theme after an existing query', () => {
    expect(frameSrc('https://camporesearch.com/embed?cam=cam1', 'light')).toBe(
      'https://camporesearch.com/embed?cam=cam1&theme=light',
    );
  });

  it('keeps the hash after the query', () => {
    expect(frameSrc('https://example.com/embed?cam=cam1#live', 'dark')).toBe(
      'https://example.com/embed?cam=cam1&theme=dark#live',
    );
  });

  it('replaces a theme already in the URL', () => {
    expect(frameSrc('https://example.com/?theme=light&cam=cam1', 'dark')).toBe(
      'https://example.com/?theme=dark&cam=cam1',
    );
  });

  it('leaves the URL as it is without a mode', () => {
    expect(frameSrc('https://example.com/embed?cam=cam1#live')).toBe('https://example.com/embed?cam=cam1#live');
  });

  it('gives nothing for a page that may not be embedded', () => {
    expect(frameSrc('http://example.com/', 'dark')).toBeUndefined();
  });
});

describe('ratioOf', () => {
  it.each([
    ['16 / 9', 16 / 9],
    ['4/3', 4 / 3],
    ['1.5', 1.5],
  ])('reads %s', (text, ratio) => expect(ratioOf(text)).toBeCloseTo(ratio));

  it.each([undefined, '', 'wide', '16 / 0', '0', '-1'])('refuses %j', (text) => expect(ratioOf(text)).toBeUndefined());
});
