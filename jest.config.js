export default {
  testEnvironment: 'node',
  transform: {
    '^.+\\.jsx?$': 'babel-jest',
  },
  verbose: true,
  coverageDirectory: './coverage',
  collectCoverageFrom: ['src/**/*.js'],
};
