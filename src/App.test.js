import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import blogPosts from './blogpage/blogPosts.json';
import { LANGUAGE_STORAGE_KEY } from './blogpage/blogLanguage';

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '#/blog');
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  window.IntersectionObserver = jest.fn(() => ({ observe: jest.fn(), disconnect: jest.fn() }));
  Element.prototype.scrollIntoView = jest.fn();
});

afterEach(() => {
  jest.restoreAllMocks();
  delete window.IntersectionObserver;
  delete Element.prototype.scrollIntoView;
});

const navigate = (hash) => {
  act(() => {
    window.history.replaceState(null, '', hash);
    window.dispatchEvent(new Event('hashchange'));
  });
};

test('switches article text while keeping titles and preserving the choice across navigation and reloads', () => {
  const { unmount } = render(<App />);
  expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('button', { name: '한국어' }));
  expect(screen.getByRole('link', { name: /Ulysses Contract/ })).toBeInTheDocument();
  expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('ko');

  navigate('#/blog/blog-1');
  expect(screen.getByRole('main')).toHaveAttribute('lang', 'ko');
  expect(screen.getByText(blogPosts[0].translations.ko.content[0])).toBeInTheDocument();
  navigate('#/blog');
  expect(screen.getByRole('heading', { name: '블로그' })).toBeInTheDocument();
  unmount();

  render(<App />);
  expect(screen.getByRole('button', { name: '한국어' })).toHaveAttribute('aria-pressed', 'true');
  navigate('#/blog/blog-2');
  expect(screen.getByText(blogPosts[1].content[0].trim())).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: blogPosts[1].title })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'English' }));
  expect(screen.getByText(blogPosts[1].translations.en.content[0])).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: blogPosts[1].title })).toBeInTheDocument();
  expect(screen.getByRole('main')).toHaveAttribute('lang', 'en');
  navigate('#/blog/blog-1');
  expect(screen.getByText(blogPosts[0].content[0])).toBeInTheDocument();
});

test('localizes the missing-post screen', () => {
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, 'ko');
  navigate('#/blog/missing');
  render(<App />);
  expect(screen.getByRole('heading', { name: '글을 찾을 수 없습니다' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'English' }));
  expect(screen.getByRole('heading', { name: 'Post not found' })).toBeInTheDocument();
});

test('keeps language selection working when browser storage is unavailable', () => {
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Unavailable'); });
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Unavailable'); });
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: '한국어' }));
  navigate('#/blog/blog-1');
  expect(screen.getByRole('heading', { name: blogPosts[0].title })).toBeInTheDocument();
});

test('sidebar opens home sections from a post and can return to the blog', () => {
  navigate('#/blog/blog-1');
  render(<App />);
  const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }));
  expect(navigation.getByRole('link', { name: 'Blog' })).toHaveAttribute('aria-current', 'page');

  for (const [name, section] of [['Projects', 'projects'], ['Work experience', 'work-experience'], ['Education', 'education']]) {
    const link = navigation.getByRole('link', { name });
    fireEvent.click(link);
    expect(window.location.hash).toBe(`#${section}`);
    expect(link).toHaveAttribute('aria-current', 'location');
    const scroll = Element.prototype.scrollIntoView;
    expect(scroll.mock.instances[scroll.mock.instances.length - 1]).toBe(document.getElementById(section));
    scroll.mockClear();
    fireEvent.click(link);
    expect(scroll).toHaveBeenCalledTimes(1);
  }

  fireEvent.click(navigation.getByRole('link', { name: 'Blog' }));
  expect(screen.getByRole('heading', { name: 'Blog' })).toBeInTheDocument();
  expect(window.location.hash).toBe('#/blog');
});

test('direct section links scroll to their destination after the home page renders', () => {
  navigate('#education');
  render(<App />);
  expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ block: 'start' });
  expect(Element.prototype.scrollIntoView.mock.instances[0]).toBe(document.getElementById('education'));
});

test('theme button switches both ways on blog pages', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  navigate('#/blog/blog-1');
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
});

test('scrolling changes themes at section boundaries and preserves manual choices within a section', async () => {
  navigate('#/');
  render(<App />);
  const positions = { projects: 1000, 'work-experience': 2000, education: 3000 };
  for (const id of Object.keys(positions)) {
    jest.spyOn(document.getElementById(id), 'getBoundingClientRect').mockImplementation(() => ({ top: positions[id] }));
  }
  const scroll = async () => {
    await act(async () => {
      fireEvent.scroll(window);
      await new Promise(resolve => window.requestAnimationFrame(resolve));
    });
  };
  await scroll();
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  positions.projects = 100;
  await scroll();
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }));
  positions.projects = 50;
  await scroll();
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  positions['work-experience'] = 100;
  await scroll();
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  positions.education = 100;
  await scroll();
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  positions.education = 3000;
  positions['work-experience'] = 2000;
  await scroll();
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
});
