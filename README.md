# Cypress Automation Framework

Framework de automatización con Cypress, Cucumber y soporte para pruebas API y E2E.

## Requisitos Previos

- **Node.js** version 16 o superior
- **npm** version 8 o superior  
- **Git** para control de versiones
- **Navegador** Chrome, Firefox o Edge

### Verificar instalaciones:
```bash
node --version
npm --version
git --version
```

## Instalacion
### 1. Clonar el repositorio

```bash
git clone https://github.com/martinleonelsantiago-del/cypress-tests
```
### 2. Instalar dependencias

```bash
npm install
```
### 3. Verificar instalacion de Cypress
```bash
npx cypress verify
```
## Estructura del proyecto
```
cypress/
├── journeys/
│   ├── features/
│   │   ├── e2e/           # Features de pruebas end-to-end
│   │   └── api/           # Features de pruebas API
│   └── step_definitions/  # Implementacion de steps
├── screenshots/          # Capturas de error
└── reports/              # Reportes HTML
```

## Scrips para ejecutar
```
cy:open (abre cypress)
```
```
test:dev (corre todos los test con ambiente dev)
```
```
test:tst (corre todos los test con ambiente test)
```
```
test:report:dev (corre todos los test con ambiente dev y genera reporte)
```
```
test:report:tst (corre todos los test con ambiente tst y genera reporte)
```
```
report:open (abre el reporte)
```

