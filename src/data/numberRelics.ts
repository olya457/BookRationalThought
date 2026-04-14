export interface RelicQuestion {
  sequence: string;
  options: string[];
  answer: string;
}

export interface RelicLevel {
  levelNumber: number;
  levelName: string;
  questions: RelicQuestion[];
}

export const RELIC_LEVELS: RelicLevel[] = [
  {
    levelNumber: 1,
    levelName: 'Level 1 — Basic Patterns',
    questions: [
      { sequence: '3, 6, 9, 12, ?, 18',    options: ['A) 14','B) 15','C) 16','D) 13'], answer: 'B) 15' },
      { sequence: '2, 4, 8, 16, ?, 64',    options: ['A) 24','B) 28','C) 30','D) 32'], answer: 'D) 32' },
      { sequence: '5, 10, 15, 20, ?, 30',  options: ['A) 22','B) 24','C) 25','D) 28'], answer: 'C) 25' },
      { sequence: '1, 4, 7, 10, ?, 16',    options: ['A) 12','B) 13','C) 14','D) 15'], answer: 'B) 13' },
      { sequence: '6, 12, 18, ?, 30',      options: ['A) 22','B) 24','C) 25','D) 26'], answer: 'B) 24' },
      { sequence: '7, 14, 21, 28, ?, 42',  options: ['A) 32','B) 34','C) 35','D) 36'], answer: 'C) 35' },
      { sequence: '10, 9, 8, 7, ?, 5',     options: ['A) 4','B) 5','C) 6','D) 7'],    answer: 'C) 6'  },
    ],
  },
  {
    levelNumber: 2,
    levelName: 'Level 2 — Alternating Logic',
    questions: [
      { sequence: '2, 6, 3, 9, 4, ?, 5',     options: ['A) 10','B) 11','C) 12','D) 13'], answer: 'C) 12' },
      { sequence: '5, 7, 6, 8, 7, ?, 8',     options: ['A) 8','B) 9','C) 10','D) 11'],  answer: 'B) 9'  },
      { sequence: '1, 3, 2, 6, 3, ?, 4',     options: ['A) 10','B) 11','C) 12','D) 13'], answer: 'C) 12' },
      { sequence: '4, 8, 7, 14, 10, ?, 13',  options: ['A) 20','B) 21','C) 22','D) 24'], answer: 'A) 20' },
      { sequence: '3, 5, 4, 6, 5, ?, 6',     options: ['A) 6','B) 7','C) 8','D) 9'],    answer: 'B) 7'  },
      { sequence: '6, 12, 9, 18, 15, ?, 21', options: ['A) 24','B) 28','C) 30','D) 32'], answer: 'C) 30' },
      { sequence: '2, 5, 3, 7, 4, ?, 5',     options: ['A) 8','B) 9','C) 10','D) 11'],  answer: 'B) 9'  },
    ],
  },
  {
    levelNumber: 3,
    levelName: 'Level 3 — Growing Steps',
    questions: [
      { sequence: '1, 2, 4, 7, 11, ?, 22',    options: ['A) 14','B) 15','C) 16','D) 17'], answer: 'C) 16' },
      { sequence: '3, 6, 12, 21, 33, ?, 66',  options: ['A) 45','B) 46','C) 47','D) 48'], answer: 'D) 48' },
      { sequence: '2, 5, 9, 14, 20, ?, 35',   options: ['A) 25','B) 26','C) 27','D) 28'], answer: 'C) 27' },
      { sequence: '1, 3, 6, 10, 15, ?, 28',   options: ['A) 20','B) 21','C) 22','D) 23'], answer: 'B) 21' },
      { sequence: '4, 7, 11, 16, 22, ?, 37',  options: ['A) 27','B) 28','C) 29','D) 30'], answer: 'C) 29' },
      { sequence: '5, 9, 14, 20, 27, ?, 44',  options: ['A) 33','B) 34','C) 35','D) 36'], answer: 'C) 35' },
      { sequence: '2, 4, 7, 11, 16, ?, 29',   options: ['A) 20','B) 21','C) 22','D) 23'], answer: 'C) 22' },
    ],
  },
  {
    levelNumber: 4,
    levelName: 'Level 4 — Hidden Structure',
    questions: [
      { sequence: '2, 6, 7, 21, 22, ?, 23',      options: ['A) 60','B) 63','C) 66','D) 69'],    answer: 'C) 66'  },
      { sequence: '3, 9, 10, 30, 31, ?, 32',      options: ['A) 90','B) 91','C) 92','D) 93'],    answer: 'D) 93'  },
      { sequence: '4, 16, 8, 64, 16, ?, 32',      options: ['A) 128','B) 192','C) 256','D) 512'], answer: 'C) 256' },
      { sequence: '1, 2, 6, 7, 21, 22, ?',        options: ['A) 60','B) 63','C) 64','D) 66'],    answer: 'D) 66'  },
      { sequence: '5, 10, 8, 16, 14, ?, 20',      options: ['A) 24','B) 26','C) 28','D) 30'],    answer: 'C) 28'  },
      { sequence: '2, 3, 6, 7, 14, 15, ?',        options: ['A) 28','B) 29','C) 30','D) 31'],    answer: 'A) 28'  },
      { sequence: '3, 5, 15, 17, 51, 53, ?',      options: ['A) 150','B) 153','C) 156','D) 159'], answer: 'B) 153' },
    ],
  },
  {
    levelNumber: 5,
    levelName: 'Level 5 — Layered Alternation',
    questions: [
      { sequence: '2, 4, 12, 14, 42, 44, ?',   options: ['A) 88','B) 132','C) 134','D) 136'], answer: 'B) 132' },
      { sequence: '5, 8, 16, 19, 38, 41, ?',   options: ['A) 79','B) 80','C) 82','D) 84'],   answer: 'C) 82'  },
      { sequence: '3, 6, 7, 14, 15, 30, ?',    options: ['A) 31','B) 32','C) 33','D) 34'],   answer: 'A) 31'  },
      { sequence: '4, 9, 11, 16, 18, 23, ?',   options: ['A) 25','B) 27','C) 28','D) 30'],   answer: 'A) 25'  },
      { sequence: '6, 12, 10, 20, 18, 36, ?',  options: ['A) 32','B) 34','C) 36','D) 38'],   answer: 'B) 34'  },
      { sequence: '1, 5, 6, 10, 11, 15, ?',    options: ['A) 16','B) 18','C) 19','D) 20'],   answer: 'A) 16'  },
      { sequence: '7, 14, 12, 24, 22, 44, ?',  options: ['A) 40','B) 41','C) 42','D) 43'],   answer: 'C) 42'  },
    ],
  },
  {
    levelNumber: 6,
    levelName: 'Level 6 — Two Hidden Lines',
    questions: [
      { sequence: '2, 5, 4, 7, 6, 9, 8, ?',    options: ['A) 10','B) 11','C) 12','D) 13'], answer: 'B) 11' },
      { sequence: '3, 8, 5, 10, 7, 12, 9, ?',  options: ['A) 13','B) 14','C) 15','D) 16'], answer: 'B) 14' },
      { sequence: '1, 4, 2, 8, 3, 12, 4, ?',   options: ['A) 14','B) 15','C) 16','D) 18'], answer: 'C) 16' },
      { sequence: '10, 2, 13, 4, 16, 6, 19, ?', options: ['A) 7','B) 8','C) 9','D) 10'],  answer: 'B) 8'  },
      { sequence: '6, 18, 7, 21, 8, 24, 9, ?', options: ['A) 25','B) 26','C) 27','D) 28'], answer: 'C) 27' },
      { sequence: '4, 1, 9, 2, 16, 3, 25, ?',  options: ['A) 4','B) 5','C) 6','D) 7'],   answer: 'A) 4'  },
      { sequence: '5, 15, 6, 18, 7, 21, 8, ?', options: ['A) 22','B) 23','C) 24','D) 25'], answer: 'C) 24' },
    ],
  },
  {
    levelNumber: 7,
    levelName: 'Level 7 — Expanding Rules',
    questions: [
      { sequence: '2, 6, 12, 20, 30, ?, 56',    options: ['A) 40','B) 41','C) 42','D) 44'], answer: 'C) 42' },
      { sequence: '1, 2, 5, 10, 17, ?, 37',      options: ['A) 24','B) 25','C) 26','D) 27'], answer: 'C) 26' },
      { sequence: '3, 7, 13, 21, 31, ?, 57',     options: ['A) 41','B) 42','C) 43','D) 44'], answer: 'C) 43' },
      { sequence: '4, 9, 15, 22, 30, ?, 49',     options: ['A) 37','B) 38','C) 39','D) 40'], answer: 'B) 38' },
      { sequence: '2, 5, 11, 23, 47, ?, 191',    options: ['A) 91','B) 93','C) 95','D) 97'], answer: 'C) 95' },
      { sequence: '1, 4, 10, 19, 31, ?, 64',     options: ['A) 44','B) 45','C) 46','D) 47'], answer: 'C) 46' },
      { sequence: '5, 6, 10, 11, 17, 18, ?',     options: ['A) 24','B) 25','C) 26','D) 27'], answer: 'C) 26' },
    ],
  },
  {
    levelNumber: 8,
    levelName: 'Level 8 — Advanced Patterns',
    questions: [
      { sequence: '2, 6, 3, 12, 4, 20, 5, ?',      options: ['A) 25','B) 28','C) 30','D) 32'],   answer: 'C) 30'  },
      { sequence: '8, 4, 7, 14, 6, 24, 5, ?',      options: ['A) 30','B) 32','C) 34','D) 36'],   answer: 'C) 34'  },
      { sequence: '1, 3, 4, 7, 11, 18, 29, ?',     options: ['A) 43','B) 45','C) 47','D) 49'],   answer: 'C) 47'  },
      { sequence: '2, 7, 5, 10, 8, 13, 11, ?',     options: ['A) 14','B) 15','C) 16','D) 17'],   answer: 'C) 16'  },
      { sequence: '4, 16, 17, 68, 69, 276, ?',     options: ['A) 277','B) 278','C) 279','D) 280'], answer: 'A) 277' },
      { sequence: '3, 5, 15, 17, 51, 53, ?',       options: ['A) 106','B) 153','C) 156','D) 159'], answer: 'D) 159' },
      { sequence: '2, 3, 5, 9, 17, 33, ?',         options: ['A) 49','B) 57','C) 65','D) 71'],   answer: 'C) 65'  },
    ],
  },
  {
    levelNumber: 9,
    levelName: 'Level 9 — Split Sequences',
    questions: [
      { sequence: '2, 5, 4, 7, 6, 9, 8, ?',    options: ['A) 10','B) 11','C) 12','D) 13'], answer: 'B) 11' },
      { sequence: '3, 9, 4, 12, 5, 15, 6, ?',  options: ['A) 16','B) 17','C) 18','D) 19'], answer: 'C) 18' },
      { sequence: '1, 4, 2, 8, 3, 12, 4, ?',   options: ['A) 14','B) 15','C) 16','D) 18'], answer: 'C) 16' },
      { sequence: '10, 2, 13, 4, 16, 6, 19, ?', options: ['A) 7','B) 8','C) 9','D) 10'],  answer: 'B) 8'  },
      { sequence: '6, 18, 7, 21, 8, 24, 9, ?', options: ['A) 25','B) 26','C) 27','D) 28'], answer: 'C) 27' },
      { sequence: '4, 1, 9, 2, 16, 3, 25, ?',  options: ['A) 4','B) 5','C) 6','D) 7'],   answer: 'A) 4'  },
      { sequence: '5, 15, 6, 18, 7, 21, 8, ?', options: ['A) 22','B) 23','C) 24','D) 25'], answer: 'C) 24' },
    ],
  },
  {
    levelNumber: 10,
    levelName: 'Level 10 — Expanding Steps',
    questions: [
      { sequence: '1, 2, 4, 7, 11, 16, ?',   options: ['A) 20','B) 21','C) 22','D) 23'], answer: 'C) 22' },
      { sequence: '3, 7, 13, 21, 31, 43, ?', options: ['A) 55','B) 57','C) 59','D) 61'], answer: 'B) 57' },
      { sequence: '4, 9, 15, 22, 30, 39, ?', options: ['A) 47','B) 48','C) 49','D) 50'], answer: 'C) 49' },
      { sequence: '2, 5, 9, 14, 20, 27, ?',  options: ['A) 33','B) 34','C) 35','D) 36'], answer: 'C) 35' },
      { sequence: '5, 9, 14, 20, 27, 35, ?', options: ['A) 42','B) 43','C) 44','D) 45'], answer: 'C) 44' },
      { sequence: '6, 11, 17, 24, 32, 41, ?', options: ['A) 49','B) 50','C) 51','D) 52'], answer: 'C) 51' },
      { sequence: '2, 6, 11, 17, 24, 32, ?', options: ['A) 39','B) 40','C) 41','D) 42'], answer: 'C) 41' },
    ],
  },
  {
    levelNumber: 11,
    levelName: 'Level 11 — Alternation Traps',
    questions: [
      { sequence: '2, 4, 12, 14, 42, 44, ?',  options: ['A) 88','B) 130','C) 132','D) 134'], answer: 'C) 132' },
      { sequence: '5, 8, 16, 19, 38, 41, ?',  options: ['A) 79','B) 80','C) 82','D) 84'],   answer: 'C) 82'  },
      { sequence: '3, 6, 7, 14, 15, 30, ?',   options: ['A) 31','B) 32','C) 33','D) 34'],   answer: 'A) 31'  },
      { sequence: '6, 12, 10, 20, 18, 36, ?', options: ['A) 32','B) 34','C) 36','D) 38'],   answer: 'B) 34'  },
      { sequence: '7, 14, 12, 24, 22, 44, ?', options: ['A) 40','B) 41','C) 42','D) 43'],   answer: 'C) 42'  },
      { sequence: '4, 9, 11, 16, 18, 23, ?',  options: ['A) 24','B) 25','C) 26','D) 27'],   answer: 'B) 25'  },
      { sequence: '1, 5, 6, 10, 11, 15, ?',   options: ['A) 16','B) 17','C) 18','D) 19'],   answer: 'A) 16'  },
    ],
  },
  {
    levelNumber: 12,
    levelName: 'Level 12 — Multiplication Shadows',
    questions: [
      { sequence: '2, 5, 11, 23, 47, ?, 191', options: ['A) 91','B) 93','C) 95','D) 97'],    answer: 'C) 95'  },
      { sequence: '3, 7, 15, 31, 63, ?, 255', options: ['A) 111','B) 121','C) 127','D) 129'], answer: 'C) 127' },
      { sequence: '4, 9, 19, 39, 79, ?, 319', options: ['A) 149','B) 156','C) 159','D) 161'], answer: 'C) 159' },
      { sequence: '1, 3, 7, 15, 31, ?, 127',  options: ['A) 61','B) 62','C) 63','D) 64'],    answer: 'C) 63'  },
      { sequence: '6, 13, 27, 55, 111, ?, 447', options: ['A) 221','B) 222','C) 223','D) 224'], answer: 'C) 223' },
      { sequence: '5, 11, 23, 47, 95, ?, 383', options: ['A) 181','B) 189','C) 191','D) 193'], answer: 'C) 191' },
      { sequence: '2, 6, 14, 30, 62, ?, 254', options: ['A) 122','B) 124','C) 126','D) 128'], answer: 'C) 126' },
    ],
  },
  {
    levelNumber: 13,
    levelName: 'Level 13 — Deep Structure',
    questions: [
      { sequence: '2, 6, 3, 12, 4, 20, 5, 30, 6, ?', options: ['A) 36','B) 40','C) 42','D) 48'],    answer: 'C) 42'   },
      { sequence: '1, 3, 4, 7, 11, 18, 29, 47, ?',   options: ['A) 74','B) 75','C) 76','D) 77'],    answer: 'C) 76'   },
      { sequence: '4, 16, 17, 68, 69, 276, 277, ?',  options: ['A) 1104','B) 1106','C) 1108','D) 1112'], answer: 'C) 1108' },
      { sequence: '3, 5, 15, 17, 51, 53, 159, ?',    options: ['A) 161','B) 162','C) 164','D) 165'], answer: 'A) 161'  },
      { sequence: '2, 3, 5, 9, 17, 33, 65, ?',       options: ['A) 97','B) 121','C) 129','D) 131'],  answer: 'C) 129'  },
      { sequence: '5, 6, 9, 10, 13, 14, 17, ?',      options: ['A) 18','B) 19','C) 20','D) 21'],    answer: 'A) 18'   },
      { sequence: '8, 4, 7, 14, 6, 24, 5, 34, 4, ?', options: ['A) 40','B) 42','C) 44','D) 46'],    answer: 'C) 44'   },
    ],
  },
];