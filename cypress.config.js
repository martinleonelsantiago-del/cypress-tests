import { defineConfig } from 'cypress'
import createBundler from '@bahmutov/cypress-esbuild-preprocessor'
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor'
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild'
import fs from 'fs' 
import { generate } from 'multiple-cucumber-html-reporter' 
// Tus environments definidos
const environments = {
  dev: {
    tienda_url: 'https://www.demoblaze.com',
    simpsons_url: 'https://thesimpsonsapi.com',
  },
  tst: {
    tienda_url: 'https://www.demoblaze.com',
    simpsons_url: 'https://thesimpsonsapi.com',
  },
}

// Función para obtener environment
function getEnvironment(envName) {
  return environments[envName] || environments.dev
}

async function setupNodeEvents(on, config) {
  // Esto debe ser lo PRIMERO y con await
  await addCucumberPreprocessorPlugin(on, config)

  on(
    'file:preprocessor',
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    })
  )

  // Configurar el JSON reporter para Cucumber
  on('after:run', async (results) => {
    if (results) {
      // Asegurarse que la carpeta de reports existe
      const jsonDir = 'cypress/cucumber-json'
      const reportDir = 'cypress/reports/cucumber-html'
      
      if (!fs.existsSync(jsonDir)) {
        fs.mkdirSync(jsonDir, { recursive: true })
      }
      if (!fs.existsSync(reportDir)) {
        fs.mkdirSync(reportDir, { recursive: true })
      }

      // Generar reporte HTML
      generate({
        jsonDir: jsonDir,
        reportPath: reportDir,
        openReportInBrowser: false,
        displayDuration: true,
        displayReportTime: true,
        metadata: {
          browser: {
            name: 'chrome',
            version: 'latest'
          },
          device: 'Local machine',
          platform: {
            name: 'windows',
            version: '10'
          },
          environment: config.env.name || 'dev'
        },
        customData: {
          title: 'Run info',
          data: [
            { label: 'Project', value: 'Demoblaze Automation' },
            { label: 'Execution Date', value: new Date().toLocaleString() },
            { label: 'Environment', value: config.env.name || 'dev' },
            { label: 'Tienda URL', value: config.env.tienda_url || 'N/A' },
            { label: 'Simpsons URL', value: config.env.simpsons_url || 'N/A' }
          ]
        }
      })
      
      console.log('✅ Reporte Cucumber generado en: cypress/reports/cucumber-html/index.html')
    }
  })

  // Tu configuración de entorno
  const envName = config.env.name || 'dev'
  const selectedEnv = getEnvironment(envName)

  config.env = {
    ...config.env,
    ...selectedEnv,
    environmentName: envName,
  }

  return config
}

export default defineConfig({
  e2e: {
    specPattern: 'cypress/journeys/features/**/*.feature',
    setupNodeEvents,
    defaultCommandTimeout: 10000,
    supportFile: false,
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',
  }
})