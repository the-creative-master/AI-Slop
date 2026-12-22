export interface Story {
  id: string
  title: string
  kind: string
  image: string
  alt: string
  /** One paragraph per entry. `*text*` renders in italics; a leading `## ` makes a small heading. */
  body: string[]
}

export const STORIES: Story[] = [
  {
    id: 'lost-property',
    title: 'Lost Property',
    kind: 'Tender · 2 min',
    image: 'story-lost',
    alt: 'A woman in a yellow coat speaks with a clerk across the counter of a cramped, lamp-lit lost property office',
    body: [
      'Aurelio has worked the lost property counter at Harrow Street station for nineteen years. In that time he has logged four thousand umbrellas, two prosthetic legs, an entire wedding cake and, according to the tag, a live tortoise named Gerald.',
      'He is good at the job because he does not ask questions. You lose a thing, you describe it, he looks. *Green scarf, moth hole, left on the 8:14.* Yes. Sign here.',
      'On the first cold evening in November, a woman in a yellow coat stands at his counter for a long time before she speaks.',
      '“I’ve lost my mother’s voice,” she says. “I was on the platform, trying to remember how she sounded, and it just wasn’t there.”',
      'Aurelio, who does not ask questions, opens the ledger. “Description?”',
      'She thinks. “Low. Scratchy in the mornings. She said *right then* before anything she didn’t want to do.”',
      'He writes: *Voice, female. Low. Says right then.* He takes the key from his belt and goes into the back, past the umbrellas and the single gloves and the shoebox that still says GERALD, and he stands among the shelves for some minutes. He has found stranger things. He has not found this.',
      'When he comes back, his hands are empty. She sees them and nods, as if she expected it, and starts buttoning her coat.',
      '“What was it,” says Aurelio, “that she didn’t want to do?”',
      'The woman stops with her hand on the third button.',
      'The dentist, it turns out. Taking the bins out in the rain. Phoning her sister Bernadette. Letting the dog out at four in the morning, every morning, for the last two years of the dog. He puts the kettle on. Somewhere around the dog she begins, without noticing, to do the voice: the little sigh first, then the scratch in it, and then, exactly the way it was always said, *“Right then.”*',
      'She stops. Her hand goes to her mouth.',
      'Aurelio waits until the kettle has clicked off. Then he turns the ledger to face her, and beside her entry, in careful capitals, he writes RETURNED TO OWNER, and shows her where to sign.',
    ],
  },
  {
    id: 'senate',
    title: 'Minutes of the Capybara Senate',
    kind: 'Comedy · 1 min',
    image: 'capybara',
    alt: 'Capybaras in Roman togas debating in a marble hall, one standing mid-speech with a paw raised',
    body: [
      '*Session 4,112, held in the Warm Shallows. Minutes taken by Senator Pudding.*',
      '*Present:* Senators Marguerite (Chair), Octavian, Pudding, and Bartholomew (asleep).',
      '*Absent:* Senator Reginald, who on closer inspection is a log.',
      '## 1. Minutes of the last meeting',
      'Approved without being read, as is tradition.',
      '## 2. The Goose',
      'Senator Octavian reported that the Goose has returned and is “doing the noise again.” Asked to describe the noise, Senator Octavian did the noise. It was agreed that this was worse than the Goose.',
      'The Chair asked whether anyone had tried asking the Goose to stop. A long silence followed, during which your secretary volunteered and then could not recall doing so.',
      'Senator Octavian moved that the Senate declare war on the Goose. The Chair asked what war involves. Senator Octavian said, “Mostly standing up.” The motion failed for want of anyone willing to stand up.',
      '## 3. A motion to get into the warm water',
      'Carried unanimously. Senator Bartholomew voted in favour without waking.',
      '## 4. The Goose (again)',
      'The Goose arrived during item 3. It was not invited. It made the noise once, looked at everyone, and then got into the warm water as well, at the end next to Bartholomew, where it has now remained for two hours without saying anything at all.',
      'The Chair wishes it recorded that this may have been what the Goose wanted the whole time.',
      'Senator Octavian wishes it recorded that he is still prepared to stand up.',
      '*Actions:* none. *Next meeting:* whenever.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms and Conditions',
    kind: 'Whimsy · 2 min',
    image: 'story-cake',
    alt: 'An elderly lawyer lifts a glass dome off a lemon cake as a surprised young woman holding a leaflet stands in his office doorway',
    body: [
      'Nobody reads them. This is one of the load-bearing agreements of modern civilisation, and Priya Raman broke it on a delayed train, with a dead phone and only the leaflet from her new electric toothbrush for company.',
      'She read about the warranty. She read about the safe disposal of lithium cells. She read, with growing respect, a clause forbidding use of the toothbrush “on or near any reptile.”',
      'Then she read clause 31.4:',
      '*If you are reading this, you are the first. You are entitled to one (1) slice of cake, collectable from Unit 6, Alder Trading Estate, any Friday between two and four.*',
      'She checked the front of the leaflet, then the back, for the word *competition*. It wasn’t there.',
      'On Friday she found Unit 6 between a tyre shop and a company that makes only very large spoons. The man who opened the door wore a mustard cardigan and the expression of someone who has rehearsed a moment and is now finding that rehearsal didn’t help.',
      '“Thirty-one four?” he said.',
      '“Thirty-one four.”',
      'His name was Mr. Okonjo, and he was Head of Legal, and also the whole of Legal. Behind him, on a desk walled in with binders, under a glass dome, sat a lemon cake.',
      '“Eleven years,” said Mr. Okonjo, lifting the dome. “I’ve baked one every Friday. Mostly I eat it myself.”',
      '“Why would you put that in a toothbrush leaflet?”',
      'He thought about this while cutting her slice, which was enormous. “I write forty pages nobody reads,” he said. “I wanted to know if there was anybody at the other end.”',
      'It was very good cake. On her way out she paused at the door. “What if I’d been allergic to lemon?”',
      'Mr. Okonjo went very still.',
      'Then he handed her the leaflet. “Clause thirty-one *five*,” he said, and went to get the other cake.',
    ],
  },
]
