import * as engine from 'e2e/engine';

// e2e 0.26 asks every engine for `spiVersion`; main (engine contract v2) refuses the key.
const contract = 'ENGINE_SPI_VERSION' in engine ? { spiVersion: 1 } : {};

export default {
  reporters: ['list', 'markdown', 'junit', 'ctrf'],
  targets: [{ engine: engine.defineEngine({ name: 'empty', version: '1.0.0', platform: 'none', ...contract }) }],
};
