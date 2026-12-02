const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // Enable console logging
  page.on('console', msg => console.log('CONSOLE:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle', timeout: 30000 });

  // Wait a bit for animations
  await page.waitForTimeout(2000);

  // Check prefers-reduced-motion
  const reducedMotion = await page.evaluate(() => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  console.log('prefers-reduced-motion:', reducedMotion);

  // Check kinetic words
  const kineticWords = await page.$$eval('.kinetic-word', elements => {
    return elements.map(el => {
      const style = window.getComputedStyle(el);
      return {
        text: el.textContent,
        opacity: style.opacity,
        transform: style.transform,
        transition: style.transition,
      };
    });
  });
  console.log('Kinetic words:', JSON.stringify(kineticWords, null, 2));

  // Check Photo Ring canvas
  const photoRing = await page.$('.photo-ring-canvas');
  if (photoRing) {
    const canvasInfo = await photoRing.evaluate(el => ({
      width: el.width,
      height: el.height,
      offsetWidth: el.offsetWidth,
      offsetHeight: el.offsetHeight,
      style: window.getComputedStyle(el).cssText,
    }));
    console.log('Photo Ring canvas:', canvasInfo);
  } else {
    console.log('Photo Ring canvas: NOT FOUND');
  }

  // Check Photo Ring wrapper
  const photoRingWrapper = await page.$('.photo-ring-wrapper');
  if (photoRingWrapper) {
    const wrapperInfo = await photoRingWrapper.evaluate(el => ({
      offsetWidth: el.offsetWidth,
      offsetHeight: el.offsetHeight,
      style: window.getComputedStyle(el).cssText,
    }));
    console.log('Photo Ring wrapper:', wrapperInfo);
  } else {
    console.log('Photo Ring wrapper: NOT FOUND');
  }

  // Check Scroll Data Ring
  const scrollDataRing = await page.$('.scroll-data-ring');
  if (scrollDataRing) {
    const ringInfo = await scrollDataRing.evaluate(el => ({
      width: el.width,
      height: el.height,
      offsetWidth: el.offsetWidth,
      offsetHeight: el.offsetHeight,
      style: window.getComputedStyle(el).cssText,
    }));
    console.log('Scroll Data Ring SVG:', ringInfo);
  } else {
    console.log('Scroll Data Ring SVG: NOT FOUND');
  }

  // Check Diagonal Staircase
  const diagonalStaircase = await page.$('.diagonal-staircase');
  if (diagonalStaircase) {
    const tiles = await diagonalStaircase.$$('.diagonal-tile');
    console.log('Diagonal Staircase tiles count:', tiles.length);
    if (tiles.length > 0) {
      const tileInfo = await tiles[0].evaluate(el => ({
        opacity: window.getComputedStyle(el).opacity,
        transform: window.getComputedStyle(el).transform,
        offsetWidth: el.offsetWidth,
        offsetHeight: el.offsetHeight,
      }));
      console.log('First tile:', tileInfo);
    }
  } else {
    console.log('Diagonal Staircase: NOT FOUND');
  }

  // Check Scroll Hint
  const scrollHint = await page.$('.scroll-hint');
  if (scrollHint) {
    const hintInfo = await scrollHint.evaluate(el => ({
      opacity: window.getComputedStyle(el).opacity,
      animation: window.getComputedStyle(el).animation,
      offsetWidth: el.offsetWidth,
      offsetHeight: el.offsetHeight,
    }));
    console.log('Scroll Hint:', hintInfo);
  } else {
    console.log('Scroll Hint: NOT FOUND');
  }

  // Check Custom Scrollbar
  const scrollbar = await page.$('.custom-scrollbar');
  if (scrollbar) {
    const fill = await scrollbar.$('.scrollbar-fill');
    if (fill) {
      const fillInfo = await fill.evaluate(el => ({
        height: window.getComputedStyle(el).height,
        style: window.getComputedStyle(el).cssText,
      }));
      console.log('Scrollbar fill:', fillInfo);
    }
    const dots = await scrollbar.$$('.scrollbar-dot');
    console.log('Scrollbar dots count:', dots.length);
    if (dots.length > 0) {
      const dotInfo = await dots[0].evaluate(el => ({
        backgroundColor: window.getComputedStyle(el).backgroundColor,
        className: el.className,
      }));
      console.log('First dot:', dotInfo);
    }
  } else {
    console.log('Custom Scrollbar: NOT FOUND');
  }

  // Check scroll progress
  const scrollProgress = await page.evaluate(() => {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    return { scrollY, maxScroll, progress: maxScroll > 0 ? scrollY / maxScroll : 0 };
  });
  console.log('Scroll progress:', scrollProgress);

  // Take screenshot
  await page.screenshot({ path: 'kinetic-test.png', fullPage: true });
  console.log('Screenshot saved');

  await browser.close();
})();