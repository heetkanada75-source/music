
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.heet.tmusic',
  appName: 'T MUSIC',
  webDir: 'out',
  server: {
    url: 'https://YOUR-WEBSITE-URL',
    cleartext: false,
  },
};

export default config;
