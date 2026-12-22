export interface Scene {
  text: string
  choices?: { label: string; to: string }[]
  /** Set on final scenes. */
  ending?: string
}

export const START = 'start'

export const SCENES: Record<string, Scene> = {
  start: {
    text: 'Nine o’clock. The storm arrives exactly when it promised. You are Inkwell, keeper of the Gull Rock light, and you have eight arms, one great lamp, and a scarf that is very nearly finished. Out past the rocks, a small red boat is trying very hard not to be where it is.',
    choices: [
      { label: 'Turn the lamp up full', to: 'lamp' },
      { label: 'Ring the fog bell', to: 'bell' },
      { label: 'Finish the scarf. It’s two rows.', to: 'scarf' },
    ],
  },
  lamp: {
    text: 'You feed the lamp until the glass hums. The beam swings out, finds the boat, and holds. A boy stands up at the tiller and waves both arms, then stops waving and yanks a cord. Yanks it again. His engine has drowned.',
    choices: [
      { label: 'Go down into the water', to: 'swim' },
      { label: 'Keep the beam on him so he can row to it', to: 'dawn' },
    ],
  },
  bell: {
    text: 'BONG. The sound goes out through the rain. The boat swings toward it. Toward you, and also toward the teeth of the rocks.',
    choices: [
      { label: 'Ring two short, one long', to: 'code' },
      { label: 'Stop ringing and grab the lamp', to: 'lamp' },
    ],
  },
  scarf: {
    text: 'You knit faster than anyone has ever knit. The needles blur. You look up: the boat is much closer to the rocks. You look down: the scarf is extremely long.',
    choices: [
      { label: 'Throw him the scarf', to: 'rope' },
      { label: 'Run for the lamp', to: 'lamp' },
    ],
  },
  code: {
    ending: 'Old Signals',
    text: 'Two short, one long: rocks here. Nobody has rung it that way in forty years, but the boy’s grandmother used to hum it over the washing-up, and his hands remember before he does. He throws the tiller hard over and slides past the last black rock with a coat of paint to spare. In the morning there’s a tin of shortbread on your step, and a note: “She says you got the rhythm right.”',
  },
  swim: {
    ending: 'Eight Arms',
    text: 'The sea is cold, loud and, to an octopus, mostly just a very big room. You get two arms on the stern and push. Two more bail. One holds his hat on. By the time the keel scrapes shingle he is laughing so hard he can’t get out of the boat. You climb back up the tower, dripping, and put the kettle on.',
  },
  dawn: {
    ending: 'The Long Night',
    text: 'You hold the beam on him for six hours while he rows. You don’t look away once, not even to count stitches. At dawn he drags the boat up below the tower, too tired to talk, and you make two mugs of tea and sit beside him until he can.',
  },
  rope: {
    ending: 'The Very Long Scarf',
    text: 'The scarf unspools across the water, blue and white, on and on, and lands across his lap. He ties it to the bow without asking what it is. You reel him in gently, hand over hand over hand over hand over hand over hand. He asks if he can keep it. Obviously he can keep it.',
  },
}

export const ENDINGS = Object.values(SCENES).flatMap((s) => (s.ending ? [s.ending] : []))
