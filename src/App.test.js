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

test('renders the AI essay with section headings in both languages', () => {
  navigate('#/blog/blog-3');
  render(<App />);
  const article = within(screen.getByRole('article'));
  expect(article.getByRole('heading', { level: 1 })).toHaveTextContent("Singularity. We're cooked");
  expect(article.getAllByRole('heading', { level: 2 })).toHaveLength(12);
  expect(article.getByRole('heading', { name: /education lost its meaning/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: '한국어' }));
  expect(article.getAllByRole('heading', { level: 2 })).toHaveLength(12);
  expect(article.getByRole('heading', { name: '교육은 의미를 잃었다' })).toBeInTheDocument();
  expect(article.queryByText(/^## /)).not.toBeInTheDocument();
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

test('main navigation opens home sections from a post and can return to the blog', () => {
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

test('keeps a full screenshot and source link for every project', () => {
  navigate('#projects');
  render(<App />);
  const projects = within(document.getElementById('projects')).getAllByRole('article');
  expect(projects).toHaveLength(4);
  for (const project of projects) {
    const image = within(project).getByRole('img');
    expect(image.closest('a')).toHaveAttribute('href', image.getAttribute('src'));
    expect(within(project).getByRole('link', { name: /Source code for/ })).toHaveAttribute('href', expect.stringContaining('https://github.com/'));
  }
});
