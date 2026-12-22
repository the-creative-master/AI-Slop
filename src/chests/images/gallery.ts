export interface Piece {
  id: string
  title: string
  medium: string
  /** Exactly the text the image model was given. */
  prompt: string
  lookFor: string
  alt: string
}

export const GALLERY: Piece[] = [
  {
    id: 'capybara',
    title: 'The Capybara Senate',
    medium: 'Renaissance oil painting',
    prompt:
      'Grand Renaissance oil painting of a solemn senate of capybaras wearing white togas with purple trim, debating in a marble hall; one capybara orator stands mid-speech with a paw raised while another dozes off. Dramatic chiaroscuro, cracked varnish, museum masterpiece, square composition, no text.',
    lookFor: 'The senator on the right with his chin on his paw, who has clearly heard this speech before.',
    alt: 'Capybaras in togas debating in a marble Roman hall',
  },
  {
    id: 'octopus',
    title: 'The Night Shift',
    medium: 'Picture-book gouache',
    prompt:
      'Cozy children’s picture-book illustration in watercolor and gouache: a gentle orange octopus lighthouse keeper knitting a striped scarf beside the great lamp, while a storm rages outside the round windows and a tiny red fishing boat finds its way home. Warm lamplight, soft textures, square composition, no text.',
    lookFor: 'The red boat through the right-hand porthole, and the cat, who is not helping.',
    alt: 'An orange octopus knitting in a lighthouse while a storm blows outside',
  },
  {
    id: 'teapot',
    title: 'Teapot Town',
    medium: 'Tilt-shift macro photo',
    prompt:
      'Macro tilt-shift photograph of a tiny mountain village built inside a broken blue-and-white porcelain teapot: moss hills, miniature houses with glowing windows, a tiny waterfall pouring from the spout, morning mist, shallow depth of field, square composition.',
    lookFor: 'The little stone bridge, and the waterfall leaving through the spout.',
    alt: 'A miniature mountain village inside a broken blue-and-white teapot',
  },
  {
    id: 'jazz',
    title: 'The Anglerfish Trio',
    medium: 'Art Deco poster',
    prompt:
      '1920s Art Deco jazz-club poster art of a deep-sea band: an anglerfish playing trumpet under the spotlight of its own glowing lure, an octopus on drums, a seahorse on double bass, swirling bubbles and gold geometric rays, deep navy and teal, square composition, no text, no lettering.',
    lookFor: 'The anglerfish is its own spotlight. The jellyfish has a front-row seat.',
    alt: 'An anglerfish plays trumpet with an octopus drummer and seahorse bassist',
  },
  {
    id: 'dragon',
    title: 'Baking with Gran',
    medium: 'Watercolor',
    prompt:
      'Tender watercolor of a silver-haired grandmother in a sunny kitchen teaching a small green baby dragon to bake; the dragon carefully caramelizes the top of a crème brûlée with a tiny puff of flame, flour dust in the air, both laughing, square composition, no text.',
    lookFor: 'The prompt asked for a puff of flame. The dragon went with a kitchen torch. Very responsible.',
    alt: 'A grandmother and a small green dragon making crème brûlée together',
  },
  {
    id: 'mars',
    title: 'Market Day on Mars',
    medium: 'Retro travel poster',
    prompt:
      'Mid-century retro travel poster of a bustling farmers’ market under a glass dome on Mars: astronauts selling giant red tomatoes, purple cabbages and sunflowers, two small moons in a butterscotch sky, bold flat colors, screenprint grain, square composition, no text, no lettering.',
    lookFor: 'Two moons, top left. Mars really does have two.',
    alt: 'Astronauts trading tomatoes at a domed market on Mars',
  },
  {
    id: 'ramen',
    title: 'Night Noodles',
    medium: 'Claymation still',
    prompt:
      'Claymation stop-motion still of a ginger cat chef running a tiny ramen stall on a rainy night, a frog and a hedgehog slurping noodles on little stools, paper lanterns glowing, rising steam, visible fingerprints in the clay, cinematic depth of field, square composition, no text.',
    lookFor: 'The hedgehog’s eyes, closed in pure noodle joy.',
    alt: 'A clay cat serving ramen to a frog and a hedgehog on a rainy night',
  },
  {
    id: 'whale',
    title: 'The Library Whale',
    medium: 'Linocut print',
    prompt:
      'Linocut woodblock print in indigo and warm cream: an enormous whale swimming through a starry night sky above small rooftops, its open side revealing a cozy library with ladders, lamps and a reader in an armchair, carved line textures, square composition, no text.',
    lookFor: 'The reader in the armchair, feet up, entirely unbothered by altitude.',
    alt: 'A whale flying over a town with a library inside it',
  },
  {
    id: 'yarn',
    title: 'Yarn System',
    medium: 'Crochet, photographed',
    prompt:
      'Studio photograph of the solar system crocheted from colorful yarn: the sun and planets with visible stitches, Saturn with a knitted ring, hanging from threads against a dark felt backdrop with embroidered stars, soft directional light, tactile handmade feel, square composition.',
    lookFor: 'Saturn’s knitted ring, and the visible stitches on every planet.',
    alt: 'A crocheted solar system hanging against a starry felt backdrop',
  },
]

export const COMPARE = {
  lazy: { name: 'lazy-cat', prompt: 'a cat' },
  careful: {
    name: 'chef-cat',
    prompt:
      'An old lighthouse cat with one notched ear, asleep on a coil of thick rope beside a brass lantern, salt spray on the window, a storm clearing to gold at dusk, painted like a quiet 19th-century oil portrait',
  },
}
