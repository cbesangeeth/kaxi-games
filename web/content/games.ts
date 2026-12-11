export type Side = { text?: string; emoji?: string; speak?: string };
export type Pair = { left: Side; right: Side };
export type Bucket = { name: string; emoji?: string; items: Side[] };

type Base = {
  id: string;
  title: string;
  emoji: string;
  color: string;
  gradeFrom: number; // 0 = KG / age 5
  gradeTo: number;
  instruction: string;
};
export type MatchGame = Base & { kind: "match"; pairs: Pair[] };
export type MemoryGame = Base & { kind: "memory"; pairs: Pair[] };
export type SortGame = Base & { kind: "sort"; buckets: Bucket[] };
export type Game = MatchGame | MemoryGame | SortGame;

const t = (text: string): Side => ({ text, speak: text });
const e = (emoji: string, speak: string): Side => ({ emoji, speak });
const et = (emoji: string, text: string): Side => ({ emoji, text, speak: text });
const p = (left: Side, right: Side): Pair => ({ left, right });

// Add new games here — the engines render any of them. Each game gets 5 levels automatically.
export const games: Game[] = [
  // ───────── MATCH ─────────
  {
    id: "letters", kind: "match", title: "Letters", emoji: "🔤", color: "#ff8a65",
    gradeFrom: 0, gradeTo: 1, instruction: "Match the picture to its first letter",
    pairs: [
      p(e("🍎", "apple"), t("A")), p(e("🏀", "ball"), t("B")), p(e("🐱", "cat"), t("C")),
      p(e("🐶", "dog"), t("D")), p(e("🐘", "elephant"), t("E")), p(e("🐟", "fish"), t("F")),
      p(e("🍇", "grapes"), t("G")), p(e("🏠", "house"), t("H")), p(e("🍦", "ice cream"), t("I")),
      p(e("🪁", "kite"), t("K")), p(e("🦁", "lion"), t("L")), p(e("🌙", "moon"), t("M")),
      p(e("🥜", "nut"), t("N")), p(e("🐙", "octopus"), t("O")), p(e("🐧", "penguin"), t("P")),
    ],
  },
  {
    id: "counting", kind: "match", title: "Counting", emoji: "🔢", color: "#4db6ac",
    gradeFrom: 0, gradeTo: 1, instruction: "Count the things and match the number",
    pairs: [
      p(e("⭐", "one star"), t("1")), p(e("🍎🍎", "two apples"), t("2")),
      p(e("🐸🐸🐸", "three frogs"), t("3")), p(e("🚗🚗🚗🚗", "four cars"), t("4")),
      p(e("🌸🌸🌸🌸🌸", "five flowers"), t("5")), p(e("🐞🐞🐞🐞🐞🐞", "six ladybugs"), t("6")),
      p(e("🍪🍪🍪🍪🍪🍪🍪", "seven cookies"), t("7")), p(e("🎈🎈🎈🎈🎈🎈🎈🎈", "eight balloons"), t("8")),
    ],
  },
  {
    id: "colors", kind: "match", title: "Colors", emoji: "🎨", color: "#ba68c8",
    gradeFrom: 0, gradeTo: 1, instruction: "Match the thing to its color",
    pairs: [
      p(e("🍓", "strawberry"), e("🟥", "red")), p(e("🍌", "banana"), e("🟨", "yellow")),
      p(e("🌳", "tree"), e("🟩", "green")), p(e("🌊", "water"), e("🟦", "blue")),
      p(e("🍊", "orange"), e("🟧", "orange")), p(e("🍆", "brinjal"), e("🟪", "purple")),
      p(e("🐻", "bear"), e("🟫", "brown")), p(e("☁️", "cloud"), e("⬜", "white")),
    ],
  },
  {
    id: "animals", kind: "match", title: "Animal Sounds", emoji: "🐮", color: "#7cb342",
    gradeFrom: 0, gradeTo: 2, instruction: "Which animal makes this sound?",
    pairs: [
      p(e("🐮", "cow"), t("Moo")), p(e("🐶", "dog"), t("Woof")), p(e("🐱", "cat"), t("Meow")),
      p(e("🐑", "sheep"), t("Baa")), p(e("🐸", "frog"), t("Ribbit")), p(e("🐝", "bee"), t("Buzz")),
      p(e("🦆", "duck"), t("Quack")), p(e("🐴", "horse"), t("Neigh")), p(e("🐷", "pig"), t("Oink")),
    ],
  },
  {
    id: "opposites", kind: "match", title: "Opposites", emoji: "↔️", color: "#42a5f5",
    gradeFrom: 1, gradeTo: 3, instruction: "Match each word to its opposite",
    pairs: [
      p(t("hot"), t("cold")), p(t("big"), t("small")), p(t("up"), t("down")), p(t("happy"), t("sad")),
      p(t("fast"), t("slow")), p(t("day"), t("night")), p(t("open"), t("close")), p(t("tall"), t("short")),
      p(t("full"), t("empty")), p(t("heavy"), t("light")),
    ],
  },
  {
    id: "addition", kind: "match", title: "Quick Maths", emoji: "➕", color: "#ffb300",
    gradeFrom: 1, gradeTo: 3, instruction: "Match the sum to the answer",
    pairs: [
      p(t("2 + 3"), t("5")), p(t("4 + 4"), t("8")), p(t("6 + 3"), t("9")), p(t("7 + 5"), t("12")),
      p(t("9 + 6"), t("15")), p(t("8 + 8"), t("16")), p(t("12 + 7"), t("19")), p(t("15 + 9"), t("24")),
      p(t("18 + 7"), t("25")), p(t("20 + 13"), t("33")),
    ],
  },
  {
    id: "synonyms", kind: "match", title: "Same Meaning", emoji: "🟰", color: "#ec407a",
    gradeFrom: 3, gradeTo: 6, instruction: "Match the words that mean the same",
    pairs: [
      p(t("big"), t("huge")), p(t("small"), t("tiny")), p(t("happy"), t("joyful")), p(t("fast"), t("quick")),
      p(t("smart"), t("clever")), p(t("begin"), t("start")), p(t("angry"), t("furious")), p(t("tired"), t("sleepy")),
      p(t("brave"), t("fearless")), p(t("silent"), t("quiet")),
    ],
  },
  {
    id: "capitals", kind: "match", title: "Capitals", emoji: "🌍", color: "#26a69a",
    gradeFrom: 4, gradeTo: 8, instruction: "Match the country to its capital",
    pairs: [
      p(t("India"), t("New Delhi")), p(t("France"), t("Paris")), p(t("Japan"), t("Tokyo")),
      p(t("Egypt"), t("Cairo")), p(t("Italy"), t("Rome")), p(t("Canada"), t("Ottawa")),
      p(t("Australia"), t("Canberra")), p(t("Brazil"), t("Brasília")), p(t("Germany"), t("Berlin")),
      p(t("China"), t("Beijing")),
    ],
  },
  {
    id: "fractions", kind: "match", title: "Fractions & %", emoji: "🍕", color: "#ef5350",
    gradeFrom: 5, gradeTo: 8, instruction: "Match the fraction to its percentage",
    pairs: [
      p(t("1/2"), t("50%")), p(t("1/4"), t("25%")), p(t("3/4"), t("75%")), p(t("1/5"), t("20%")),
      p(t("2/5"), t("40%")), p(t("1/10"), t("10%")), p(t("3/10"), t("30%")), p(t("4/5"), t("80%")),
      p(t("1/8"), t("12.5%")), p(t("9/10"), t("90%")),
    ],
  },

  // ───────── MEMORY ─────────
  {
    id: "mem-words", kind: "memory", title: "Picture Memory", emoji: "🃏", color: "#5c6bc0",
    gradeFrom: 0, gradeTo: 2, instruction: "Flip two cards. Find the picture and its word!",
    pairs: [
      p(e("🍎", "apple"), t("apple")), p(e("🐶", "dog"), t("dog")), p(e("🐱", "cat"), t("cat")),
      p(e("🌞", "sun"), t("sun")), p(e("🚗", "car"), t("car")), p(e("🌳", "tree"), t("tree")),
      p(e("🏠", "house"), t("house")), p(e("🐟", "fish"), t("fish")), p(e("📖", "book"), t("book")),
      p(e("⚽", "ball"), t("ball")),
    ],
  },
  {
    id: "mem-shapes", kind: "memory", title: "Shapes Memory", emoji: "🔷", color: "#29b6f6",
    gradeFrom: 0, gradeTo: 2, instruction: "Find the shape and its name!",
    pairs: [
      p(e("🔴", "circle"), t("circle")), p(e("🟦", "square"), t("square")), p(e("🔺", "triangle"), t("triangle")),
      p(e("⭐", "star"), t("star")), p(e("❤️", "heart"), t("heart")), p(e("🔶", "diamond"), t("diamond")),
      p(e("🌙", "moon"), t("crescent")), p(e("⬛", "box"), t("block")),
    ],
  },
  {
    id: "mem-times", kind: "memory", title: "Times Tables", emoji: "✖️", color: "#ff7043",
    gradeFrom: 2, gradeTo: 5, instruction: "Find each sum and its answer!",
    pairs: [
      p(t("2 × 3"), t("6")), p(t("3 × 4"), t("12")), p(t("5 × 5"), t("25")), p(t("6 × 4"), t("24")),
      p(t("7 × 3"), t("21")), p(t("8 × 4"), t("32")), p(t("9 × 5"), t("45")), p(t("6 × 7"), t("42")),
      p(t("8 × 8"), t("64")), p(t("9 × 7"), t("63")),
    ],
  },
  {
    id: "mem-elements", kind: "memory", title: "Elements", emoji: "⚗️", color: "#8d6e63",
    gradeFrom: 6, gradeTo: 10, instruction: "Match the symbol to the element!",
    pairs: [
      p(t("H"), t("Hydrogen")), p(t("O"), t("Oxygen")), p(t("Fe"), t("Iron")), p(t("Na"), t("Sodium")),
      p(t("Au"), t("Gold")), p(t("Ag"), t("Silver")), p(t("C"), t("Carbon")), p(t("Cu"), t("Copper")),
      p(t("K"), t("Potassium")), p(t("Pb"), t("Lead")),
    ],
  },

  // ───────── SORT ─────────
  {
    id: "sort-things", kind: "sort", title: "Sort It Out", emoji: "🧺", color: "#26c6da",
    gradeFrom: 0, gradeTo: 1, instruction: "Drag each picture to the right basket",
    buckets: [
      { name: "Animals", emoji: "🐾", items: [e("🐶", "dog"), e("🐱", "cat"), e("🐘", "elephant"), e("🦁", "lion"), e("🐸", "frog"), e("🐰", "rabbit")] },
      { name: "Fruits", emoji: "🍓", items: [e("🍎", "apple"), e("🍌", "banana"), e("🍇", "grapes"), e("🍊", "orange"), e("🍓", "strawberry"), e("🍉", "watermelon")] },
      { name: "Vehicles", emoji: "🚗", items: [e("🚗", "car"), e("🚌", "bus"), e("🚲", "bicycle"), e("✈️", "aeroplane"), e("🚂", "train"), e("🚢", "ship")] },
    ],
  },
  {
    id: "sort-habitat", kind: "sort", title: "Land, Water, Air", emoji: "🦅", color: "#66bb6a",
    gradeFrom: 0, gradeTo: 2, instruction: "Where does each animal live or move?",
    buckets: [
      { name: "Land", emoji: "🌳", items: [e("🐘", "elephant"), e("🐅", "tiger"), e("🐄", "cow"), e("🐇", "rabbit"), e("🐕", "dog")] },
      { name: "Water", emoji: "🌊", items: [e("🐟", "fish"), e("🐙", "octopus"), e("🐬", "dolphin"), e("🦀", "crab"), e("🐳", "whale")] },
      { name: "Air", emoji: "☁️", items: [e("🦅", "eagle"), e("🦋", "butterfly"), e("🦜", "parrot"), e("🐝", "bee"), e("🦉", "owl")] },
    ],
  },
  {
    id: "sort-oddeven", kind: "sort", title: "Odd or Even", emoji: "🎲", color: "#ab47bc",
    gradeFrom: 1, gradeTo: 4, instruction: "Is the number odd or even?",
    buckets: [
      { name: "Odd", emoji: "1️⃣", items: ["1", "3", "5", "7", "9", "11", "13", "15", "17", "19"].map(t) },
      { name: "Even", emoji: "2️⃣", items: ["2", "4", "6", "8", "10", "12", "14", "16", "18", "20"].map(t) },
    ],
  },
  {
    id: "sort-states", kind: "sort", title: "Solid, Liquid, Gas", emoji: "🧊", color: "#42a5f5",
    gradeFrom: 3, gradeTo: 6, instruction: "Sort by state of matter",
    buckets: [
      { name: "Solid", emoji: "🪨", items: [et("🧊", "ice"), et("🪨", "rock"), et("🪵", "wood"), et("🧱", "brick"), et("🔑", "key")] },
      { name: "Liquid", emoji: "💧", items: [et("💧", "water"), et("🥛", "milk"), et("🧃", "juice"), et("🛢️", "oil"), et("🍯", "honey")] },
      { name: "Gas", emoji: "💨", items: [t("steam"), t("air"), t("oxygen"), t("smoke"), t("helium")] },
    ],
  },
  {
    id: "sort-grammar", kind: "sort", title: "Noun, Verb, Adjective", emoji: "📝", color: "#ff7043",
    gradeFrom: 3, gradeTo: 6, instruction: "What kind of word is it?",
    buckets: [
      { name: "Noun", emoji: "🏷️", items: ["table", "teacher", "river", "garden", "school", "pencil"].map(t) },
      { name: "Verb", emoji: "🏃", items: ["jump", "write", "sing", "swim", "read", "laugh"].map(t) },
      { name: "Adjective", emoji: "🎨", items: ["happy", "tall", "red", "soft", "heavy", "bright"].map(t) },
    ],
  },
  {
    id: "sort-metal", kind: "sort", title: "Metals & Non-metals", emoji: "🔩", color: "#78909c",
    gradeFrom: 6, gradeTo: 10, instruction: "Is the element a metal or a non-metal?",
    buckets: [
      { name: "Metal", emoji: "🔩", items: ["Iron", "Copper", "Gold", "Sodium", "Zinc", "Silver", "Aluminium"].map(t) },
      { name: "Non-metal", emoji: "🫧", items: ["Oxygen", "Carbon", "Sulphur", "Nitrogen", "Hydrogen", "Chlorine", "Neon"].map(t) },
    ],
  },

  // ───────── ENGLISH: vowels, blends, words ─────────
  {
    id: "sort-vowels", kind: "sort", title: "Vowel or Consonant", emoji: "🅰️", color: "#e53935",
    gradeFrom: 0, gradeTo: 2, instruction: "Is the letter a vowel or a consonant?",
    buckets: [
      { name: "Vowel", emoji: "🔴", items: ["A", "E", "I", "O", "U"].map(t) },
      { name: "Consonant", emoji: "🔵", items: ["B", "C", "D", "F", "G", "H", "K", "L", "M", "N", "P", "R", "S", "T"].map(t) },
    ],
  },
  {
    id: "missing-vowel", kind: "match", title: "Missing Vowel", emoji: "❓", color: "#fb8c00",
    gradeFrom: 0, gradeTo: 2, instruction: "Which vowel is missing from the word?",
    pairs: [
      p({ emoji: "🐱", text: "c_t", speak: "cat" }, t("a")), p({ emoji: "🛏️", text: "b_d", speak: "bed" }, t("e")), p({ emoji: "🐷", text: "p_g", speak: "pig" }, t("i")),
      p({ emoji: "🐶", text: "d_g", speak: "dog" }, t("o")), p({ emoji: "☀️", text: "s_n", speak: "sun" }, t("u")),
    ],
  },
  {
    id: "sort-vowel-sounds", kind: "sort", title: "Vowel Sounds", emoji: "🔊", color: "#8e24aa",
    gradeFrom: 0, gradeTo: 2, instruction: "Which vowel sound is in the middle of the word?",
    buckets: [
      { name: "a", emoji: "🅰️", items: [et("🐱", "cat"), et("🎩", "hat"), et("🎒", "bag"), et("🗺️", "map"), et("🚐", "van")] },
      { name: "e", emoji: "🇪", items: [et("🛏️", "bed"), et("🖊️", "pen"), et("🥚", "egg"), et("🕸️", "web"), et("🦌", "deer")] },
      { name: "i", emoji: "🇮", items: [et("🐷", "pig"), et("🥁", "drum"), et("🖐️", "six"), et("🪞", "mirror"), et("🐟", "fish")] },
      { name: "o", emoji: "🇴", items: [et("🐶", "dog"), et("🍳", "pot"), et("🧹", "mop"), et("🦊", "fox"), et("🐸", "frog")] },
      { name: "u", emoji: "🇺", items: [et("☀️", "sun"), et("🥤", "cup"), et("🚌", "bus"), et("🐞", "bug"), et("🏕️", "tub")] },
    ],
  },
  {
    id: "match-blends", kind: "match", title: "Blend Starters", emoji: "🔠", color: "#00acc1",
    gradeFrom: 1, gradeTo: 3, instruction: "Which blend does the word start with?",
    pairs: [
      p(et("🐸", "frog"), t("fr")), p(et("🌳", "tree"), t("tr")), p(et("🕷️", "spider"), t("sp")),
      p(et("⭐", "star"), t("st")), p(et("🐌", "snail"), t("sn")), p(et("🥁", "drum"), t("dr")),
      p(et("🕐", "clock"), t("cl")), p(et("🚩", "flag"), t("fl")), p(et("✈️", "plane"), t("pl")),
      p(et("🦀", "crab"), t("cr")), p(et("🖌️", "brush"), t("br")), p(et("🧤", "glove"), t("gl")),
      p(et("🛷", "sled"), t("sl")), p(et("⛸️", "skate"), t("sk")),
    ],
  },
  {
    id: "sort-blends-1", kind: "sort", title: "Blends: bl, cl, fl", emoji: "🧩", color: "#3949ab",
    gradeFrom: 1, gradeTo: 3, instruction: "Sort the words by their starting blend",
    buckets: [
      { name: "bl", emoji: "🔵", items: [et("🫐", "blueberry"), et("🧱", "block"), et("🛏️", "blanket"), t("black"), t("blow")] },
      { name: "cl", emoji: "🟢", items: [et("🕐", "clock"), et("☁️", "cloud"), et("🤡", "clown"), t("clap"), t("clean")] },
      { name: "fl", emoji: "🟠", items: [et("🚩", "flag"), et("🌸", "flower"), et("🪰", "fly"), t("flat"), t("float")] },
    ],
  },
  {
    id: "sort-blends-2", kind: "sort", title: "Blends: tr, dr, cr", emoji: "🧩", color: "#d81b60",
    gradeFrom: 1, gradeTo: 3, instruction: "Sort the words by their starting blend",
    buckets: [
      { name: "tr", emoji: "🌳", items: [et("🌳", "tree"), et("🚂", "train"), et("🚚", "truck"), et("🏆", "trophy"), t("trip")] },
      { name: "dr", emoji: "🥁", items: [et("🥁", "drum"), et("🐉", "dragon"), et("🥤", "drink"), et("💧", "drop"), t("dress")] },
      { name: "cr", emoji: "🦀", items: [et("🦀", "crab"), et("👑", "crown"), et("🐊", "crocodile"), t("cry"), t("crisp")] },
    ],
  },
  {
    id: "sort-digraphs", kind: "sort", title: "sh, ch, th", emoji: "🤫", color: "#00897b",
    gradeFrom: 1, gradeTo: 3, instruction: "Which sound does the word start with: sh, ch or th?",
    buckets: [
      { name: "sh", emoji: "🤫", items: [et("🚢", "ship"), et("🐚", "shell"), et("🛍️", "shop"), et("🦈", "shark"), t("shine")] },
      { name: "ch", emoji: "🪑", items: [et("🪑", "chair"), et("🧀", "cheese"), et("🐥", "chick"), et("🍫", "chocolate"), t("chin")] },
      { name: "th", emoji: "👍", items: [et("👍", "thumb"), t("three"), t("think"), t("thin"), t("thank")] },
    ],
  },
  {
    id: "match-rhymes", kind: "match", title: "Rhyming Words", emoji: "🎵", color: "#f06292",
    gradeFrom: 0, gradeTo: 3, instruction: "Match the words that rhyme",
    pairs: [
      p(et("🐱", "cat"), et("🎩", "hat")), p(et("🐶", "dog"), et("🪵", "log")), p(et("☀️", "sun"), et("🏃", "run")),
      p(et("🌳", "tree"), et("🐝", "bee")), p(et("⭐", "star"), et("🚗", "car")), p(et("🐟", "fish"), et("🍽️", "dish")),
      p(et("🏠", "house"), et("🐭", "mouse")), p(et("🌧️", "rain"), et("🚂", "train")),
    ],
  },
  {
    id: "mem-rhymes", kind: "memory", title: "Rhyme Memory", emoji: "🎶", color: "#7e57c2",
    gradeFrom: 1, gradeTo: 3, instruction: "Flip cards to find words that rhyme",
    pairs: [
      p(t("cake"), t("lake")), p(t("book"), t("look")), p(t("light"), t("night")), p(t("ball"), t("tall")),
      p(t("bed"), t("red")), p(t("moon"), t("spoon")), p(t("sing"), t("ring")), p(t("boat"), t("coat")),
    ],
  },
  {
    id: "match-plurals", kind: "match", title: "One and Many", emoji: "👯", color: "#43a047",
    gradeFrom: 2, gradeTo: 4, instruction: "Match the word to its plural",
    pairs: [
      p(t("cat"), t("cats")), p(t("box"), t("boxes")), p(t("child"), t("children")), p(t("mouse"), t("mice")),
      p(t("foot"), t("feet")), p(t("baby"), t("babies")), p(t("leaf"), t("leaves")), p(t("man"), t("men")),
      p(t("tooth"), t("teeth")), p(t("bus"), t("buses")),
    ],
  },
  {
    id: "match-past", kind: "match", title: "Yesterday Words", emoji: "⏪", color: "#6d4c41",
    gradeFrom: 2, gradeTo: 5, instruction: "Match the verb to its past tense",
    pairs: [
      p(t("go"), t("went")), p(t("eat"), t("ate")), p(t("run"), t("ran")), p(t("see"), t("saw")),
      p(t("buy"), t("bought")), p(t("sing"), t("sang")), p(t("swim"), t("swam")), p(t("write"), t("wrote")),
      p(t("take"), t("took")), p(t("come"), t("came")),
    ],
  },
];

export const gameKindLabel = { match: "Match", memory: "Memory", sort: "Sort" } as const;
