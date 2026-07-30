// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
 
  use: {
    
  browserName: 'chromium' ,  

  /* Collect trace when retrying the failed test. */
  trace: 'on-first-retry',
},

  

  
});
