// @ts-nocheck
// Euca the Koala — the app mascot. High-res 3D character art, one PNG per
// mood (assets/mascot), transparent background, contain-fit into a square box.
import React from 'react';
import { Image } from 'react-native';

const ART = {
  happy: require('../../../assets/mascot/happy.png'),       // laughing
  wave: require('../../../assets/mascot/wave.png'),         // full-body wave (hero)
  wink: require('../../../assets/mascot/wink.png'),         // smiling face
  think: require('../../../assets/mascot/think.png'),       // pondering "?"
  sad: require('../../../assets/mascot/think.png'),         // reuse pondering for "hmm"
  excited: require('../../../assets/mascot/star.png'),      // star-struck
  sleepy: require('../../../assets/mascot/sleepy.png'),     // dozing
  success: require('../../../assets/mascot/success.png'),   // thumbs up
  celebrate: require('../../../assets/mascot/celebrate.png'),// confetti jump
  study: require('../../../assets/mascot/study.png'),       // reading a book
  checklist: require('../../../assets/mascot/checklist.png'),// holding a checklist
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
