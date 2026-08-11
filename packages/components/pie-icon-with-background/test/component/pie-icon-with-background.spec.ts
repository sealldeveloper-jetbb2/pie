import { test, expect } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import {
    sizes, variants, defaultProps,
} from '../../src/defs.ts';

const componentSelector = '[data-test-id="pie-icon-with-background"]';

test.describe('PieIconWithBackground - Component tests', () => {
    test('should render successfully', async ({ page }) => {
        // Arrange
        const basePage = new BasePage(page, 'icon-with-background--default');

        await basePage.load();

        // Act
        const iconWithBackground = page.locator(componentSelector);

        // Assert
        await expect(iconWithBackground).toBeVisible();
    });

    test.describe('shape prop', () => {
        [
            { shape: 'circle', storyId: 'icon-with-background--circle' },
            { shape: 'square', storyId: 'icon-with-background--square' },
        ].forEach(({ shape, storyId }) => {
            test(`should apply the ${shape} shape class`, async ({ page }) => {
                // Arrange
                const basePage = new BasePage(page, storyId);

                await basePage.load();

                // Act
                const iconWithBackground = page.locator(componentSelector);

                // Assert
                await expect(iconWithBackground).toHaveClass(new RegExp(`c-iconWithBackground--${shape}`));
            });
        });
    });

    test.describe('size prop', () => {
        sizes.forEach((size) => {
            test(`should apply the ${size} size class`, async ({ page }) => {
                // Arrange
                const basePage = new BasePage(page, 'icon-with-background--default');

                await basePage.load({ size });

                // Act
                const iconWithBackground = page.locator(componentSelector);

                // Assert
                await expect(iconWithBackground).toHaveClass(new RegExp(`c-iconWithBackground--${size}`));
            });
        });
    });

    test.describe('variant prop', () => {
        variants.forEach((variant) => {
            test(`should apply the ${variant} variant class`, async ({ page }) => {
                // Arrange
                const basePage = new BasePage(page, 'icon-with-background--default');

                await basePage.load({ variant });

                // Act
                const iconWithBackground = page.locator(componentSelector);

                // Assert
                await expect(iconWithBackground).toHaveClass(new RegExp(`c-iconWithBackground--${variant}(\\s|$)`));
            });
        });
    });

    test.describe('isStrong prop', () => {
        test('should apply the strong class when isStrong is true', async ({ page }) => {
            // Arrange
            const basePage = new BasePage(page, 'icon-with-background--default');

            await basePage.load({ variant: 'brand-05', isStrong: true });

            // Act
            const iconWithBackground = page.locator(componentSelector);

            // Assert
            await expect(iconWithBackground).toHaveClass(/c-iconWithBackground--strong/);
        });

        // The arg is deliberately omitted rather than passed as `isStrong: false`.
        // `BasePage.composePath` serialises booleans as the bare string `false`, so
        // passing it would depend on Storybook coercing `"false"` back to a boolean.
        test('should not apply the strong class when isStrong is not set', async ({ page }) => {
            // Arrange
            const basePage = new BasePage(page, 'icon-with-background--default');

            await basePage.load({ variant: 'brand-05' });

            // Act
            const iconWithBackground = page.locator(componentSelector);

            // Assert
            await expect(iconWithBackground).not.toHaveClass(/c-iconWithBackground--strong/);
        });
    });

    test.describe('isDimmed prop', () => {
        test('should apply the is-dimmed class when isDimmed is true', async ({ page }) => {
            // Arrange
            const basePage = new BasePage(page, 'icon-with-background--default');

            await basePage.load({ isDimmed: true });

            // Act
            const iconWithBackground = page.locator(componentSelector);

            // Assert
            await expect(iconWithBackground).toHaveClass(/is-dimmed/);
        });

        // The arg is deliberately omitted rather than passed as `isDimmed: false`, for the
        // same boolean serialisation reason noted on the isStrong negative case above.
        test('should not apply the is-dimmed class when isDimmed is not set', async ({ page }) => {
            // Arrange
            const basePage = new BasePage(page, 'icon-with-background--default');

            await basePage.load();

            // Act
            const iconWithBackground = page.locator(componentSelector);

            // Assert
            await expect(iconWithBackground).not.toHaveClass(/is-dimmed/);
        });
    });

    test('should fall back to the default variant when an invalid value is provided', async ({ page }) => {
        // Arrange
        const invalidVariant = 'purple';
        const basePage = new BasePage(page, 'icon-with-background--default');

        // The fallback is also the default, so asserting the class alone cannot tell a
        // successful fallback apart from the arg never arriving. Waiting for the
        // `validPropertyValues` error proves the value reached the setter.
        // The listener is attached before navigating so the error cannot be missed.
        const consoleError = page.waitForEvent('console', (msg) => msg.type() === 'error' && msg.text().includes(`Invalid value "${invalidVariant}"`));

        await basePage.load({ variant: invalidVariant });

        // Act
        const iconWithBackground = page.locator(componentSelector);

        // Assert
        await consoleError;
        await expect(iconWithBackground).toHaveClass(new RegExp(`c-iconWithBackground--${defaultProps.variant}(\\s|$)`));
    });
});
