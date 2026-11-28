import { describe, expect, it } from 'vitest';
import { loadConfig } from '../src/config';

describe('loadConfig: ONLINE_ENABLED', () => {
  it('vem desligado por padrão', () => {
    expect(loadConfig({}).onlineEnabled).toBe(false);
  });

  it('liga só com um "sim" explícito', () => {
    for (const v of ['true', 'TRUE', '1', 'yes', 'on', ' true ']) {
      expect(loadConfig({ ONLINE_ENABLED: v }).onlineEnabled).toBe(true);
    }
  });

  it('qualquer outra coisa mantém desligado', () => {
    for (const v of ['', 'false', '0', 'no', 'off', 'talvez']) {
      expect(loadConfig({ ONLINE_ENABLED: v }).onlineEnabled).toBe(false);
    }
  });
});
