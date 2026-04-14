export interface CipherQuestion {
  equations: string[];
  options: string[];
  answer: string;
}

export interface CipherLevel {
  levelNumber: number;
  levelName: string;
  questions: CipherQuestion[];
}

export const CIPHER_LEVELS: CipherLevel[] = [
  {
    levelNumber: 1,
    levelName: 'Level 1',
    questions: [
      {
        equations: ['🔺 + ⬜ = 9', '🔺 × ⬜ = 20', '⚫ = 🔺 + ⬜'],
        options: ['A) 1', 'B) 2', 'C) 9', 'D) 4'],
        answer: 'C) 9',
      },
      {
        equations: ['🔺 + ⚫ = 11', '🔺 × ⚫ = 24', '⬜ = ⚫ − 🔺'],
        options: ['A) 1', 'B) 2', 'C) 3', 'D) 4'],
        answer: 'B) 2',
      },
      {
        equations: ['⬜ + ⚫ = 10', '⬜ × ⚫ = 21', '🔺 = ⚫ − ⬜'],
        options: ['A) 1', 'B) 2', 'C) 3', 'D) 4'],
        answer: 'A) 1',
      },
      {
        equations: ['🔺 + ⬜ + ⚫ = 12', '🔺 = 3', '⬜ = 4', '⚫ = ?'],
        options: ['A) 2', 'B) 4', 'C) 5', 'D) 6'],
        answer: 'C) 5',
      },
      {
        equations: ['🔺 × 2 = ⬜', '⬜ + ⚫ = 14', '🔺 = 3', '⚫ = ?'],
        options: ['A) 6', 'B) 7', 'C) 8', 'D) 9'],
        answer: 'C) 8',
      },
    ],
  },
  {
    levelNumber: 2,
    levelName: 'Level 2',
    questions: [
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 = 4', '⬜ = 5', '⚫ = ?'],
        options: ['A) 18', 'B) 20', 'C) 22', 'D) 24'],
        answer: 'B) 20',
      },
      {
        equations: ['🔺 + ⬜ = ⚫', '🔺 × 2 = 8', '⬜ = 3', '⚫ = ?'],
        options: ['A) 6', 'B) 7', 'C) 8', 'D) 9'],
        answer: 'B) 7',
      },
      {
        equations: ['⬜ × ⚫ = 30', '⬜ = 5', '⚫ + 🔺 = 10', '🔺 = ?'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 5'],
        answer: 'C) 4',
      },
      {
        equations: ['🔺 × 🔺 = ⬜', '⬜ + ⚫ = 20', '🔺 = 3', '⚫ = ?'],
        options: ['A) 9', 'B) 10', 'C) 11', 'D) 12'],
        answer: 'C) 11',
      },
      {
        equations: ['⬜ = 🔺 + 2', '⚫ = ⬜ × 2', '🔺 = 3', '⚫ = ?'],
        options: ['A) 8', 'B) 9', 'C) 10', 'D) 12'],
        answer: 'C) 10',
      },
    ],
  },
  {
    levelNumber: 3,
    levelName: 'Level 3',
    questions: [
      {
        equations: ['🔺 × ⬜ = 24', '⬜ + ⚫ = 10', '🔺 = 4', '⚫ = ?'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 5'],
        answer: 'C) 4',
      },
      {
        equations: ['🔺 + ⬜ = 10', '⬜ × ⚫ = 18', '🔺 = 4', '⚫ = ?'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 6'],
        answer: 'B) 3',
      },
      {
        equations: ['🔺 × ⚫ = 15', '⬜ = 🔺 + ⚫', '🔺 = 3', '⬜ = ?'],
        options: ['A) 6', 'B) 7', 'C) 8', 'D) 9'],
        answer: 'C) 8',
      },
      {
        equations: ['⬜ × 3 = ⚫', '🔺 + ⬜ = 9', '⬜ = 3', '🔺 = ?'],
        options: ['A) 4', 'B) 5', 'C) 6', 'D) 7'],
        answer: 'C) 6',
      },
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 = 2', '⬜ = 7', '⚫ + 🔺 = ?'],
        options: ['A) 14', 'B) 15', 'C) 16', 'D) 18'],
        answer: 'C) 16',
      },
    ],
  },
  {
    levelNumber: 4,
    levelName: 'Level 4',
    questions: [
      {
        equations: ['🔺 + ⬜ = ⚫', '🔺 × ⬜ = 32', '🔺 = 4', '⚫ = ?'],
        options: ['A) 10', 'B) 11', 'C) 12', 'D) 13'],
        answer: 'C) 12',
      },
      {
        equations: ['⬜ × ⚫ = 45', '🔺 + ⬜ = 8', '⬜ = 5', '🔺 = ?'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 5'],
        answer: 'B) 3',
      },
      {
        equations: ['🔺 × 🔺 = 16', '⬜ = 🔺 + 2', '⚫ = ⬜ × 2', '⚫ = ?'],
        options: ['A) 10', 'B) 12', 'C) 14', 'D) 16'],
        answer: 'B) 12',
      },
      {
        equations: ['⬜ + ⚫ = 14', '⬜ × ⚫ = 45', '🔺 = ⚫ − ⬜'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 5'],
        answer: 'C) 4',
      },
      {
        equations: ['🔺 × ⬜ = 18', '⬜ + ⚫ = 11', '🔺 = 3', '⚫ = ?'],
        options: ['A) 4', 'B) 5', 'C) 6', 'D) 7'],
        answer: 'B) 5',
      },
    ],
  },
  {
    levelNumber: 5,
    levelName: 'Level 5',
    questions: [
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 + ⬜ = 11', '⚫ = 30', '🔺 = ?'],
        options: ['A) 4', 'B) 5', 'C) 6', 'D) 7'],
        answer: 'B) 5',
      },
      {
        equations: ['⬜ × ⚫ = 56', '🔺 = ⬜ − 1', '⚫ = 7', '🔺 = ?'],
        options: ['A) 5', 'B) 6', 'C) 7', 'D) 8'],
        answer: 'C) 7',
      },
      {
        equations: ['🔺 × ⬜ = 20', '⬜ × ⚫ = 40', '⬜ = 5', '⚫ = ?'],
        options: ['A) 6', 'B) 7', 'C) 8', 'D) 9'],
        answer: 'C) 8',
      },
      {
        equations: ['🔺 + ⬜ + ⚫ = 18', '🔺 × ⬜ = 35', '⬜ = 5', '⚫ = ?'],
        options: ['A) 5', 'B) 6', 'C) 7', 'D) 8'],
        answer: 'B) 6',
      },
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 = 3', '⬜ = 8', '⚫ − 🔺 = ?'],
        options: ['A) 18', 'B) 19', 'C) 20', 'D) 21'],
        answer: 'D) 21',
      },
    ],
  },
  {
    levelNumber: 6,
    levelName: 'Level 6 — Trap Logic',
    questions: [
      {
        equations: ['🔺 × ⬜ = 36', '🔺 + ⬜ = 13', '⚫ = 🔺 − ⬜'],
        options: ['A) -1', 'B) 1', 'C) 3', 'D) 5'],
        answer: 'B) 1',
      },
      {
        equations: ['🔺 × ⚫ = 24', '⬜ = 🔺 + 2', '⬜ × ⚫ = ?'],
        options: ['A) 30', 'B) 32', 'C) 36', 'D) 40'],
        answer: 'B) 32',
      },
      {
        equations: ['🔺 + ⬜ = ⚫', '🔺 × ⬜ = 20', '⚫ = 9', '🔺 = ?'],
        options: ['A) 4', 'B) 5', 'C) 3', 'D) 2'],
        answer: 'A) 4',
      },
      {
        equations: ['⬜ × ⚫ = 48', '🔺 = ⚫ − 2', '🔺 × ⬜ = ?'],
        options: ['A) 32', 'B) 36', 'C) 40', 'D) 42'],
        answer: 'B) 36',
      },
      {
        equations: ['🔺 × 🔺 = ⬜', '⬜ + ⚫ = 29', '🔺 = 5', '⚫ = ?'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 5'],
        answer: 'C) 4',
      },
    ],
  },
  {
    levelNumber: 7,
    levelName: 'Level 7 — Hidden Dependency',
    questions: [
      {
        equations: ['🔺 + ⬜ = 11', '⬜ × ⚫ = 24', '🔺 × ⚫ = 28', '⚫ = ?'],
        options: ['A) 3', 'B) 4', 'C) 5', 'D) 6'],
        answer: 'B) 4',
      },
      {
        equations: ['🔺 × ⬜ = ⚫', '⬜ = 🔺 + 1', '⚫ = 20', '🔺 = ?'],
        options: ['A) 3', 'B) 4', 'C) 5', 'D) 6'],
        answer: 'B) 4',
      },
      {
        equations: ['⬜ × ⚫ = 63', '🔺 + ⬜ = 10', '⚫ = 7', '🔺 = ?'],
        options: ['A) 1', 'B) 2', 'C) 3', 'D) 4'],
        answer: 'A) 1',
      },
      {
        equations: ['🔺 + ⚫ = 13', '⬜ = 🔺 × 2', '⬜ + ⚫ = 19', '🔺 = ?'],
        options: ['A) 5', 'B) 6', 'C) 4', 'D) 3'],
        answer: 'B) 6',
      },
      {
        equations: ['🔺 × ⬜ = 42', '⬜ − ⚫ = 1', '🔺 × ⚫ = ?'],
        options: ['A) 30', 'B) 35', 'C) 36', 'D) 40'],
        answer: 'B) 35',
      },
    ],
  },
  {
    levelNumber: 8,
    levelName: 'Level 8 — Misleading Paths',
    questions: [
      {
        equations: ['🔺 + ⬜ = 14', '🔺 × ⬜ = 48', '⚫ = ⬜ − 🔺'],
        options: ['A) 2', 'B) 4', 'C) 6', 'D) 8'],
        answer: 'B) 4',
      },
      {
        equations: ['🔺 × ⚫ = 27', '⬜ = ⚫ + 1', '🔺 × ⬜ = ?'],
        options: ['A) 30', 'B) 32', 'C) 36', 'D) 40'],
        answer: 'C) 36',
      },
      {
        equations: ['⬜ × ⚫ = 40', '🔺 = ⚫ − 3', '🔺 × ⬜ = ?'],
        options: ['A) 20', 'B) 24', 'C) 28', 'D) 32'],
        answer: 'B) 24',
      },
      {
        equations: ['🔺 × ⬜ = 45', '⬜ = 🔺 + 4', '⚫ = ⬜ − 🔺', '⚫ = ?'],
        options: ['A) 3', 'B) 4', 'C) 5', 'D) 6'],
        answer: 'B) 4',
      },
      {
        equations: ['🔺 + ⬜ = 12', '⬜ × ⚫ = 35', '🔺 × ⚫ = 21', '⚫ = ?'],
        options: ['A) 3', 'B) 5', 'C) 7', 'D) 9'],
        answer: 'A) 3',
      },
    ],
  },
  {
    levelNumber: 9,
    levelName: 'Level 9 — Multi-Step Logic',
    questions: [
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 + ⬜ = 9', '⚫ + 🔺 = 23', '🔺 = ?'],
        options: ['A) 3', 'B) 4', 'C) 5', 'D) 6'],
        answer: 'C) 5',
      },
      {
        equations: ['⬜ × ⚫ = 56', '🔺 = ⬜ − 1', '🔺 × ⚫ = ?'],
        options: ['A) 35', 'B) 42', 'C) 48', 'D) 49'],
        answer: 'B) 42',
      },
      {
        equations: ['🔺 × 🔺 = 36', '⬜ = 🔺 − 2', '⚫ = ⬜ × 3', '⚫ = ?'],
        options: ['A) 9', 'B) 12', 'C) 15', 'D) 18'],
        answer: 'B) 12',
      },
      {
        equations: ['🔺 + ⬜ = ⚫', '🔺 × ⬜ = 32', '⚫ = 12', '🔺 × ⚫ = ?'],
        options: ['A) 36', 'B) 40', 'C) 48', 'D) 52'],
        answer: 'C) 48',
      },
      {
        equations: ['⬜ × ⚫ = 72', '🔺 = ⚫ − 4', '🔺 × ⬜ = ?'],
        options: ['A) 36', 'B) 40', 'C) 48', 'D) 56'],
        answer: 'C) 48',
      },
    ],
  },
  {
    levelNumber: 10,
    levelName: 'Level 10 — Brutal',
    questions: [
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 + ⬜ = 11', '⚫ + ⬜ = 45', '🔺 = ?'],
        options: ['A) 5', 'B) 6', 'C) 7', 'D) 8'],
        answer: 'B) 6',
      },
      {
        equations: ['⬜ × ⚫ = 81', '🔺 = ⬜ − 3', '🔺 × ⚫ = ?'],
        options: ['A) 36', 'B) 45', 'C) 54', 'D) 63'],
        answer: 'C) 54',
      },
      {
        equations: ['🔺 × ⬜ = 24', '⬜ × ⚫ = 48', '🔺 + ⚫ = ?'],
        options: ['A) 8', 'B) 10', 'C) 12', 'D) 14'],
        answer: 'B) 10',
      },
      {
        equations: ['🔺 + ⬜ = 10', '🔺 × ⚫ = 18', '⬜ × ⚫ = 24', '⚫ = ?'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 6'],
        answer: 'B) 3',
      },
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 = 4', '⬜ = 7', '⚫ × 🔺 = ?'],
        options: ['A) 96', 'B) 100', 'C) 112', 'D) 120'],
        answer: 'C) 112',
      },
    ],
  },
  {
    levelNumber: 11,
    levelName: 'Level 11 — Deep Link',
    questions: [
      {
        equations: ['🔺 + ⬜ = 13', '🔺 × ⚫ = 24', '⬜ × ⚫ = 40', '⚫ = ?'],
        options: ['A) 3', 'B) 4', 'C) 5', 'D) 6'],
        answer: 'B) 4',
      },
      {
        equations: ['🔺 × ⬜ = 28', '⬜ + ⚫ = 11', '🔺 + ⚫ = 8', '🔺 = ?'],
        options: ['A) 3', 'B) 4', 'C) 5', 'D) 6'],
        answer: 'B) 4',
      },
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 + ⬜ = 10', '⚫ = 24', '⬜ = ?'],
        options: ['A) 4', 'B) 5', 'C) 6', 'D) 7'],
        answer: 'C) 6',
      },
      {
        equations: ['⬜ × ⚫ = 54', '🔺 = ⚫ − 3', '🔺 + ⬜ = 12', '⬜ = ?'],
        options: ['A) 5', 'B) 6', 'C) 7', 'D) 8'],
        answer: 'B) 6',
      },
      {
        equations: ['🔺 × 🔺 = 49', '⬜ = 🔺 + 2', '⚫ = ⬜ + 3', '⚫ = ?'],
        options: ['A) 10', 'B) 11', 'C) 12', 'D) 13'],
        answer: 'C) 12',
      },
    ],
  },
  {
    levelNumber: 12,
    levelName: 'Level 12 — Side Trap',
    questions: [
      {
        equations: ['🔺 + ⬜ = 15', '🔺 × ⬜ = 54', '⚫ = ⬜ − 🔺', '⚫ = ?'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 5'],
        answer: 'B) 3',
      },
      {
        equations: ['⬜ × ⚫ = 36', '🔺 = ⬜ + 1', '🔺 × ⚫ = ?'],
        options: ['A) 42', 'B) 45', 'C) 48', 'D) 54'],
        answer: 'B) 45',
      },
      {
        equations: ['🔺 × ⚫ = 32', '⬜ = ⚫ − 2', '🔺 + ⬜ = 10', '🔺 = ?'],
        options: ['A) 4', 'B) 5', 'C) 6', 'D) 7'],
        answer: 'C) 6',
      },
      {
        equations: ['🔺 + ⚫ = 14', '⬜ = 🔺 − 1', '⬜ × ⚫ = 48', '⚫ = ?'],
        options: ['A) 6', 'B) 7', 'C) 8', 'D) 9'],
        answer: 'C) 8',
      },
      {
        equations: ['🔺 × ⬜ = 63', '⬜ − ⚫ = 2', '🔺 × ⚫ = 35', '⬜ = ?'],
        options: ['A) 7', 'B) 8', 'C) 9', 'D) 10'],
        answer: 'C) 9',
      },
    ],
  },
  {
    levelNumber: 13,
    levelName: 'Level 13 — Double Check',
    questions: [
      {
        equations: ['🔺 × ⬜ = 30', '🔺 + ⚫ = 11', '⬜ + ⚫ = 13', '⚫ = ?'],
        options: ['A) 4', 'B) 5', 'C) 6', 'D) 7'],
        answer: 'A) 4',
      },
      {
        equations: ['🔺 × ⚫ = 45', '⬜ = 🔺 + 1', '⬜ × ⚫ = ?'],
        options: ['A) 50', 'B) 54', 'C) 60', 'D) 63'],
        answer: 'B) 54',
      },
      {
        equations: ['🔺 + ⬜ = 17', '🔺 × ⬜ = 70', '⚫ = 🔺 + 1', '⚫ = ?'],
        options: ['A) 7', 'B) 8', 'C) 9', 'D) 10'],
        answer: 'B) 8',
      },
      {
        equations: ['⬜ × ⚫ = 64', '🔺 = ⚫ − 4', '🔺 + ⬜ = 12', '🔺 = ?'],
        options: ['A) 3', 'B) 4', 'C) 5', 'D) 6'],
        answer: 'B) 4',
      },
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 + ⬜ = 14', '⚫ − ⬜ = 24', '🔺 = ?'],
        options: ['A) 4', 'B) 5', 'C) 6', 'D) 8'],
        answer: 'A) 4',
      },
    ],
  },
  {
    levelNumber: 14,
    levelName: 'Level 14 — Hard Pattern',
    questions: [
      {
        equations: ['🔺 × ⬜ = 40', '⬜ + ⚫ = 13', '🔺 + ⚫ = 10', '⬜ = ?'],
        options: ['A) 5', 'B) 6', 'C) 7', 'D) 8'],
        answer: 'D) 8',
      },
      {
        equations: ['🔺 × ⚫ = 18', '⬜ = ⚫ + 2', '🔺 + ⬜ = 11', '⚫ = ?'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 5'],
        answer: 'B) 3',
      },
      {
        equations: ['⬜ × ⚫ = 42', '🔺 = ⬜ − 4', '🔺 + ⚫ = 9', '🔺 = ?'],
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 5'],
        answer: 'B) 3',
      },
      {
        equations: ['🔺 × 🔺 = 25', '⬜ = 🔺 + 4', '⚫ = ⬜ − 3', '⚫ = ?'],
        options: ['A) 5', 'B) 6', 'C) 7', 'D) 8'],
        answer: 'B) 6',
      },
      {
        equations: ['🔺 + ⬜ = ⚫', '🔺 × ⬜ = 18', '⚫ = 9', '⬜ = ?'],
        options: ['A) 2', 'B) 3', 'C) 6', 'D) 7'],
        answer: 'C) 6',
      },
    ],
  },
  {
    levelNumber: 15,
    levelName: 'Level 15 — Final Trap',
    questions: [
      {
        equations: ['🔺 × ⬜ = 48', '🔺 + ⚫ = 10', '⬜ − ⚫ = 2', '🔺 = ?'],
        options: ['A) 4', 'B) 5', 'C) 6', 'D) 8'],
        answer: 'C) 6',
      },
      {
        equations: ['⬜ × ⚫ = 72', '🔺 = ⬜ − 2', '🔺 + ⚫ = 13', '⚫ = ?'],
        options: ['A) 6', 'B) 7', 'C) 8', 'D) 9'],
        answer: 'C) 8',
      },
      {
        equations: ['🔺 × ⬜ = 56', '🔺 + ⬜ = 15', '⚫ = ⬜ − 🔺', '⚫ = ?'],
        options: ['A) 1', 'B) 2', 'C) 3', 'D) 4'],
        answer: 'A) 1',
      },
      {
        equations: ['🔺 × ⚫ = 28', '⬜ = 🔺 + 3', '⬜ + ⚫ = 11', '🔺 = ?'],
        options: ['A) 3', 'B) 4', 'C) 5', 'D) 6'],
        answer: 'B) 4',
      },
      {
        equations: ['🔺 × ⬜ = ⚫', '🔺 + ⬜ = 13', '⚫ + 🔺 = 47', '⬜ = ?'],
        options: ['A) 7', 'B) 8', 'C) 9', 'D) 10'],
        answer: 'B) 8',
      },
    ],
  },
];