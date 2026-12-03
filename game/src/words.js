// WORDMELT word lists — plain, common English words, grouped by length.
// Every word here is exactly the length of its group; the game picks one
// per round and never repeats a word inside a single game.
globalThis.WM_WORDS = {
  4: [
    'ABLE', 'BAKE', 'CAKE', 'DARK', 'EASY', 'FISH', 'GLOW', 'HAND',
    'JUMP', 'KITE', 'LION', 'MOON', 'NEST', 'OPEN', 'PINK', 'QUIZ',
    'RAIN', 'STAR', 'TREE', 'VAST', 'WIND', 'YARN', 'ZEST', 'BIRD',
    'COLD', 'DUST', 'ECHO', 'FROG', 'GOLD', 'HILL', 'IRON', 'JAZZ',
    'KING', 'LAMP', 'MIST', 'NOON', 'PINE', 'ROSE', 'SILK', 'TIDE',
    'VINE', 'WOLF',
  ],
  5: [
    'APPLE', 'BRAVE', 'CLOUD', 'DANCE', 'EAGLE', 'FLAME', 'GRAPE', 'HEART',
    'IVORY', 'JUMBO', 'KOALA', 'LEMON', 'MAGIC', 'NIGHT', 'OCEAN', 'PIANO',
    'QUEEN', 'RIVER', 'SNAKE', 'TIGER', 'VIVID', 'WATER', 'YOUTH', 'ZEBRA',
    'BERRY', 'CHAIR', 'ELBOW', 'FROST', 'GIANT', 'HONEY', 'IGLOO', 'JELLY',
    'MANGO', 'NORTH', 'PEACH', 'ROBOT', 'SUNNY', 'TABLE', 'UNCLE', 'VALOR',
  ],
  6: [
    'BANANA', 'CASTLE', 'DRAGON', 'ENGINE', 'FLOWER', 'GUITAR', 'HAMMER',
    'ISLAND', 'JUNGLE', 'KITTEN', 'MARKET', 'NATURE', 'ORANGE', 'PENCIL',
    'ROCKET', 'SILVER', 'TEMPLE', 'VOYAGE', 'WALNUT', 'YELLOW', 'ZIPPER',
    'BRIDGE', 'CANDLE', 'COFFEE', 'DONKEY', 'FALCON', 'GARDEN', 'HARBOR',
    'INSECT', 'JACKET', 'LADDER', 'MARBLE', 'NEEDLE', 'POCKET', 'SADDLE',
    'TURTLE', 'VELVET', 'WINDOW',
  ],
  7: [
    'BALLOON', 'CAPTAIN', 'DOLPHIN', 'FREEDOM', 'JASMINE', 'KETCHUP',
    'LEOPARD', 'MYSTERY', 'OCTOPUS', 'PENGUIN', 'RAINBOW', 'SPARROW',
    'TORNADO', 'UNICORN', 'VOLCANO', 'WHISPER', 'BALANCE', 'COMPASS',
    'DIAMOND', 'ECLIPSE', 'FIREFLY', 'GLACIER', 'HARVEST', 'JOURNEY',
    'KITCHEN', 'LIBRARY', 'PANCAKE', 'THUNDER', 'VILLAGE',
  ],
  8: [
    'BACKPACK', 'ELEPHANT', 'KANGAROO', 'MOUNTAIN', 'NOTEBOOK', 'SANDWICH',
    'WINDMILL', 'BACKYARD', 'CAMPFIRE', 'FOOTBALL', 'KEYBOARD', 'BIRTHDAY',
    'DOORBELL', 'GOLDFISH', 'ICECREAM', 'NECKLACE', 'OVERCOAT', 'RAINCOAT',
    'UMBRELLA', 'VINEYARD', 'WARDROBE', 'ZUCCHINI',
  ],
};

// Word length per round: 10 rounds, words grow longer as the melt gets faster.
globalThis.WM_ROUND_LENGTHS = [4, 4, 5, 5, 5, 6, 6, 6, 7, 8];
