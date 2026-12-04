import { test, expect } from '@playwright/test';

const MEU_RM   = '241637 E 241629'
const BASE_URL = 'https://prova.carvalho.cc';

test('submissão completa da prova', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: { 'x-exam-student-id': MEU_RM },
  });
  const page = await context.newPage();

  await page.goto(BASE_URL);

  // Dry-run banner should NOT appear
  await expect(page.locator('#dry-run-banner')).not.toBeVisible();

  // escreva o teste a partir daqui
  await page.getByRole('textbox', { name: 'Número de Matrícula' }).click();
  await page.getByRole('textbox', { name: 'Número de Matrícula' }).fill(MEU_RM);

  await page.getByRole('textbox', { name: 'Nome Completo' }).click();
  await page.getByRole('textbox', { name: 'Nome Completo' }).fill("RAPHAEL LUIS MESQUITA e VINICIUS KOBAYASHI");

  await page.getByRole('textbox', { name: 'URL do Repositório' }).click();
  await page.getByRole('textbox', { name: 'URL do Repositório' }).fill("https://github.com/kobayashissj/prova-template.git");
  await page.getByRole('button', { name: 'Iniciar Prova' }).click();

  await page.waitForTimeout(1000);

  await page.getByRole('radio', { name: 'Porque o teste fixa a data e' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Teste de regressão' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Porque toda mudança passa' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Executa a função que está' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Ler o código linha a linha' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'O código tem um bug: cobra' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Um conjunto de casos de teste' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'A facilidade de achar a causa' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'placeOrder(), que valida,' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Escrever o teste antes do có' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Porque acha o botão pelo' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'CTO' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Escopo dos testes, critérios' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Teste de integração' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Porque o expect repete a' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Os dois escrevem código,' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Testa um trecho de lógica' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Testes end-to-end' }).click();
  await page.getByRole('button', { name: 'Próxima' }).click();

  await page.getByRole('radio', { name: 'Teste exploratório' }).click();
  await page.getByRole('button', { name: 'Enviar' }).click();
  
  await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});
