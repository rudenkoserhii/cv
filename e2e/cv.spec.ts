import { test, expect, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.use({ viewport: { width: 1280, height: 800 } });

async function checkA11y(page: Page) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const results = await (new AxeBuilder({ page } as any) as any).run();
  expect(results.violations).toEqual([]);
}

test.describe('Home page', () => {
  test('renders hero, location and primary CTAs', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /backend software engineer/i })).toBeVisible();
    await expect(page.getByText(/ukraine · remote/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /contact me/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /view projects/i })).not.toBeVisible();
  });

  test('passes axe accessibility checks', async ({ page }) => {
    await page.goto('/');
    await checkA11y(page);
  });
});

test.describe('Navigation', () => {
  test('renders nav without portfolio link', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation')).toBeVisible();
    await expect(page.getByRole('link', { name: /portfolio/i })).not.toBeVisible();
    await expect(page.getByRole('link', { name: /home/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /about/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /education/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /experience/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /skills/i })).toBeVisible();
  });

  test('navigates to experience detail and back', async ({ page }) => {
    await page.goto('/experience');
    await expect(page.getByRole('heading', { name: /work experience/i })).toBeVisible();
    await page.getByRole('link', { name: /spendbase/i }).click();
    await expect(page.getByText(/design, develop, and maintain the backend architecture/i)).toBeVisible();
    await page.getByRole('link', { name: /back/i }).click();
    await expect(page.getByRole('heading', { name: /work experience/i })).toBeVisible();
  });
});

test.describe('Language switching', () => {
  test('switches EN <-> UA and updates content', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: 'UA' }).click();
    await expect(page.getByText(/програміст|Backend Software Engineer/i)).toBeVisible();
    await expect(page.getByRole('button', { name: 'UA' })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: 'EN' }).click();
    await expect(page.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('Skills', () => {
  test('renders exactly the 12 configured tech skills with icons', async ({ page }) => {
    await page.goto('/skills');
    await expect(page.getByRole('heading', { name: /skills/i })).toBeVisible();
    await page.getByRole('link', { name: /tech skills/i }).click();

    const skills = [
      'TypeScript',
      'JavaScript',
      'Node.js',
      'NestJS',
      'PostgreSQL',
      'Go',
      'Redis',
      'Apache Kafka',
      'Temporal',
      'gRPC',
      'Kubernetes',
      'Argo CD',
    ];
    for (const skill of skills) {
      await expect(page.getByText(skill)).toBeVisible();
    }

    for (const skill of skills) {
      const locator = page.getByText(skill).locator('..');
      await expect(locator.locator('img')).toBeVisible();
    }

    const outdated = ['React', 'Next.js', 'HTML5', 'CSS3', 'SCSS', 'Redux', 'MySQL', 'MongoDB'];
    for (const name of outdated) {
      await expect(page.getByText(name)).not.toBeVisible();
    }
  });

  test('renders soft skills', async ({ page }) => {
    await page.goto('/skills');
    await page.getByRole('link', { name: /soft skills/i }).click();
    await expect(page.getByText('Communication')).toBeVisible();
    await expect(page.getByText('Teamwork')).toBeVisible();
  });
});

test.describe('404 page', () => {
  test('renders not found and link home', async ({ page }) => {
    await page.goto('/does-not-exist');
    await expect(page.getByText('404')).toBeVisible();
    await expect(page.getByRole('link', { name: /back to home/i })).toBeVisible();
    await page.getByRole('link', { name: /back to home/i }).click();
    await expect(page).toHaveURL(/.*\/cv\/$/);
  });
});

test.describe('Print modal accessibility', () => {
  test('passes axe checks when print modal opened', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /print/i }).click();
    await checkA11y(page);
  });
});
