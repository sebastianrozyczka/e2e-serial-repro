import { defineEngine } from 'e2e/engine';

export default {
  reporters: ['list', 'markdown', 'junit', 'ctrf'],
  targets: [{ engine: defineEngine({ name: 'empty', version: '1.0.0', spiVersion: 1, platform: 'none' }) }],
};
