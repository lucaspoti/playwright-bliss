require('dotenv').config();
const { chromium } = require('playwright');

async function preencherFormulario() {
  let browser;
  
  try {
    const browserlessEndpoint = process.env.BROWSERLESS_WS_ENDPOINT;
    if (browserlessEndpoint) {
      console.log('🌐 Conectando ao Browserless...');
      browser = await chromium.connect(browserlessEndpoint);
    } else {
      console.log('💻 Usando browser local...');
      browser = await chromium.launch({ headless: false });
    }
    const context = await browser.newContext();
    const page = await context.newPage();

    console.log('📄 Acessando o formulário...');
    await page.goto('https://www.selenium.dev/selenium/web/web-form.html');
    await page.waitForLoadState('networkidle');

    console.log('✏️ Preenchendo o formulário...');

    await page.fill('input[name="my-text"]', 'Lucas Teste');
    await page.fill('textarea[name="my-textarea"]', 'Cadastro de teste via Playwright');
    await page.selectOption('select[name="my-select"]', '2');
    await page.check('input[name="my-check-1"]');

    console.log('📤 Enviando o formulário...');

    await page.click('button[type="submit"]');
    await page.waitForLoadState('networkidle');

    console.log('✅ Validando resultado...');
    
    const successMessage = await page.locator('h1').textContent();

    if (successMessage && successMessage.includes('Formulário preenchido')) {
      console.log('✅ Formulário enviado com sucesso');
      console.log(`Mensagem exibida: "${successMessage}"`);
    } else {
      console.log('❌ Falha ao enviar o formulário');
      console.log(`Mensagem encontrada: "${successMessage}"`);
    }
  } catch (error) {
    console.error('❌ Erro durante a execução:', error.message);
    throw error;
  } finally {
    if (browser) {
      await browser.close();
      console.log('Browser fechado');
    }
  }
}
preencherFormulario()
  .then(() => {
    console.log('Script finalizado com sucesso!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Erro:', error);
    process.exit(1);
  });