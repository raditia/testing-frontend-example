export default {
  default: {
    features: ['./tests/features/*.feature'],
    import: ['./tests/step-definitions/*.js'],
    format: [
      'progress-bar',
      'json:reports/cucumber-report.json',
      'html:reports/cucumber-report.html',
      '@cucumber/pretty-formatter'
    ],
    formatOptions: {
      snippetInterface: 'async-await',
      theme: 'hierarchy'
    },
    parallel: 1,
    retry: 1,
    timeout: 60000
  }
};
