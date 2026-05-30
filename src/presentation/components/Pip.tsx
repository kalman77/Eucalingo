// @ts-nocheck
// Euca the Koala — the app mascot. High-res 3D character art, one PNG per
// mood (assets/mascot), transparent background, contain-fit into a square box.
// Mood names follow the Eucalingo design sheet; legacy aliases are kept so
// older screens keep rendering while they migrate.
import React from 'react';
import { Image } from 'react-native';

// Only transparent-background mascot art is used. The happy/laughing/calm/
// clipboard/hero-wave/thumbsup/reading/holdstar/react-* files ship with a
// solid background, so each mood maps to its transparent twin instead.
const ART = {
  // Eucalingo design moods
  happy: require('../../../assets/mascot/wink.png'),          // gentle smile · greet
  laughing: require('../../../assets/mascot/celebrate.png'),  // big laugh · correct
  thinking: require('../../../assets/mascot/think.png'),      // pondering · hint
  stareyes: require('../../../assets/mascot/star.png'),       // star-struck · level-up
  calm: require('../../../assets/mascot/sleepy.png'),         // serene · review
  clipboard: require('../../../assets/mascot/checklist.png'), // holding checklist · exam
  heroWave: require('../../../assets/mascot/wave.png'),       // full-body wave · hero
  thumbsup: require('../../../assets/mascot/success.png'),    // approval
  reading: require('../../../assets/mascot/study.png'),       // reading a book · AI passage
  holdstar: require('../../../assets/mascot/star.png'),       // holding a star
  cheer: require('../../../assets/mascot/celebrate.png'),     // celebration
  glad: require('../../../assets/mascot/wink.png'),           // pleased reaction
  sad: require('../../../assets/mascot/sleepy.png'),          // gentle "almost"

  // Legacy aliases (old screens / KoalaApp era)
  wave: require('../../../assets/mascot/wave.png'),
  wink: require('../../../assets/mascot/wink.png'),
  think: require('../../../assets/mascot/think.png'),
  excited: require('../../../assets/mascot/star.png'),
  success: require('../../../assets/mascot/success.png'),
  celebrate: require('../../../assets/mascot/celebrate.png'),
  study: require('../../../assets/mascot/study.png'),
  checklist: require('../../../assets/mascot/checklist.png'),
};

export default function Pip({ size = 96, mood = 'happy', style }: any) {
  const source = ART[mood] || ART.happy;
  return (
    <Image
      source={source}
      resizeMode="contain"
      style={[{ width: size, height: size }, style]}
    />
  );
}
