// Public, spoiler-free room briefs. Stable keys match the intro. Stamps belong only to this website.
const escapes = [
  {
    "key": "rail",
    "title": "Last Train from Blackpine",
    "tone": "A little tricky",
    "alt": "Snow blows across the empty platform at Blackpine station.",
    "mystery": "Snow has buried the only road out of Blackpine. Somewhere up the pass, a train is climbing toward you. But the signal is dark, and the ticket window is empty.",
    "goal": "Bring the station back to life and signal the last train to stop for you.",
    "focus": 59
  },
  {
    "key": "summer",
    "title": "Summer 1988",
    "tone": "An easy ride",
    "alt": "A television flickers in a bedroom set up for a sleepover.",
    "mystery": "It’s the midnight premiere of Star Circuit. The sleeping bags are out, the popcorn is hot, and somebody hooked up the game console. Now the only thing on TV is snow.",
    "goal": "Untangle the bedroom electronics and get the movie channel back for your friends.",
    "focus": 78,
    "stamp": {
      "name": "Screen",
      "digit": 6,
      "x": 81,
      "y": 37,
      "clue": "A screen full of snow",
      "hint": "Look for a glint on the television in Summer 1988."
    }
  },
  {
    "key": "river",
    "title": "When the River Goes Quiet",
    "tone": "Gentle waters",
    "alt": "A lantern glows beside a red canoe. The lookout is lit across the water.",
    "mystery": "The ranger missed the evening radio call. There’s still a light in the lookout across the valley, but the campers haven’t come home. A canoe knocks against the dock.",
    "goal": "Trace the ranger’s route and work out which shore to send the rescue canoe to.",
    "focus": 74
  },
  {
    "key": "tide",
    "title": "The Captain’s Last Tide",
    "tone": "Choppy waters",
    "alt": "A ship sits in moonlight beyond a sea cave and an old chest.",
    "mystery": "The captain hid her crew’s fortune in a cove that disappears at high tide. Her chart has one peculiar instruction. “Dig six feet up.”",
    "goal": "Read the changing shoreline and find the treasure the captain left behind.",
    "focus": 77,
    "stamp": {
      "name": "Ship",
      "digit": 8,
      "x": 77,
      "y": 34,
      "clue": "A ship without a crew",
      "hint": "Look above the deck in The Captain’s Last Tide."
    }
  },
  {
    "key": "house",
    "title": "The Midnight Portrait",
    "tone": "A few goosebumps",
    "alt": "A silver figure passes beneath a chandelier in an empty ballroom.",
    "mystery": "Every December, the lights come on in an empty mansion. Music drifts out of the ballroom. For a hundred years, its ghostly guests have tried to sit for one family photograph.",
    "goal": "Find the missing guests and bring the whole family together for a single portrait.",
    "focus": 66,
    "stamp": {
      "name": "Portrait",
      "digit": 3,
      "x": 61,
      "y": 37,
      "clue": "A portrait that watches you",
      "hint": "Look at the framed painting in The Midnight Portrait."
    }
  },
  {
    "key": "hotel",
    "title": "The Thirteenth Chime",
    "tone": "Master detective",
    "alt": "A brass bell and velvet case rest on the hotel desk beneath a clock.",
    "mystery": "At a lakeside hotel, a jewel has vanished from the charity auction. Four guests can account for every minute of the evening. Then the lobby clock strikes thirteen.",
    "goal": "Test the four alibis and identify the thief before the next jewel goes on display.",
    "focus": 64,
    "stamp": {
      "name": "Bell",
      "digit": 1,
      "x": 76,
      "y": 56,
      "clue": "A bell waiting for a guest",
      "hint": "Look for the brass desk bell in The Thirteenth Chime."
    }
  },
  {
    "key": "soon",
    "title": "More Escapes Coming Soon",
    "tone": "An invitation",
    "alt": "A brass key turns in a glowing door beside an envelope sealed with wax.",
    "mystery": "A key turns. A sliver of light spills across the hall. Someone has slipped an envelope under the door.",
    "goal": "More escape rooms are on the way. Until then, there’s a locker here on the website with your name on it.",
    "focus": 76
  }
];
