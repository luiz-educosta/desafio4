module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  clearMocks: true,
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: './reports/jest',
        filename: 'report.html',
        pageTitle: 'Relatório de Testes - API Corrida',
      },
    ],
  ],
};
