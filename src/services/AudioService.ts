import Sound from 'react-native-sound';

Sound.setCategory('Playback'); // iOS: play over silent mode

let athanSound: Sound | null = null;

export const AudioService = {
  preload(): void {
    athanSound = new Sound('athan.mp3', Sound.MAIN_BUNDLE, error => {
      if (error) {
        console.warn('AudioService: failed to load athan.mp3', error);
        athanSound = null;
      }
    });
  },

  play(): void {
    if (!athanSound) {
      this.preload();
      // Give it a moment to load then play
      setTimeout(() => athanSound?.play(), 500);
      return;
    }
    athanSound.stop(() => {
      athanSound?.play(success => {
        if (!success) {
          console.warn('AudioService: playback failed');
        }
      });
    });
  },

  stop(): void {
    athanSound?.stop();
  },

  release(): void {
    athanSound?.release();
    athanSound = null;
  },
};
