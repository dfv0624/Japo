export type DisplayMode = 'kanji' | 'hiragana' | 'romaji';

export interface KanaItem {
  id: string;
  type: 'hiragana' | 'katakana';
  char: string;
  romaji: string;
  group: 'basic' | 'dakuten' | 'handakuten' | 'yoon' | 'special';
  row: string;
  isException?: boolean;
  exceptionNote?: string;
  exampleWord?: {
    jp: string;
    reading: string;
    meaning: string;
  };
}

export interface VocabularyItem {
  id: string;
  lesson: 1 | 2 | 3;
  kanji?: string;
  kana: string;
  romaji: string;
  spanish: string;
  category: 'persona' | 'profesion' | 'pais' | 'objeto' | 'lugar' | 'expresion' | 'demostrativo' | 'numero' | 'otro';
  notes?: string;
  examples?: {
    jp: string;
    kana: string;
    romaji: string;
    es: string;
  }[];
}

export interface GrammarPoint {
  id: string;
  lesson: 1 | 2 | 3;
  pattern: string;
  title: string;
  explanation: string;
  keyRule: string;
  examples: {
    jp: string;
    kana: string;
    romaji: string;
    es: string;
    breakdown?: string;
  }[];
  tips?: string[];
}

export interface SentenceBuilderExercise {
  id: string;
  lesson: 1 | 2 | 3;
  promptEs: string;
  targetJp: string;
  targetKana: string;
  tokens: string[]; // shuffled tokens to tap
  correctOrder: string[];
  explanation: string;
}

export interface ParticleExercise {
  id: string;
  lesson: 1 | 2 | 3;
  sentencePre: string;
  sentencePost: string;
  sentencePreKana?: string;
  sentencePostKana?: string;
  romaji?: string;
  translation: string;
  correctParticle: string;
  options: string[];
  explanation: string;
}

export interface DemonstrativeScenario {
  id: string;
  lesson: 2 | 3;
  speakerLabel: string;
  listenerLabel: string;
  objectName: string;
  objectKana: string;
  objectSpanish: string;
  distance: 'near_speaker' | 'near_listener' | 'far_both';
  mode: 'pronoun' | 'adjective' | 'place' | 'direction'; // これ/それ/あれ vs この/その/あの vs ここ/そこ/あそこ vs こちら/そちら/あちら
  contextDescription: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
}

export interface DialogueLine {
  id: string;
  speaker: string;
  speakerRole: string;
  jp: string;
  kana: string;
  romaji: string;
  es: string;
  options?: {
    textJp: string;
    textKana: string;
    textEs: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface DialogueScenario {
  id: string;
  lesson: 1 | 2 | 3;
  title: string;
  description: string;
  lines: DialogueLine[];
}

export interface QuizQuestion {
  id: string;
  lesson: 1 | 2 | 3;
  type: 'meaning' | 'audio' | 'grammar' | 'fill_blank';
  prompt: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface UserStats {
  completedExercises: number;
  correctAnswers: number;
  masteredWords: string[];
  streakDays: number;
}

export type WritingCategory = 'kosoado' | 'particles' | 'word_building' | 'sentences';

export interface WritingBreakdownPart {
  text: string;
  kana: string;
  romaji: string;
  role: string;
  meaning: string;
  highlight?: 'demonstrative' | 'particle' | 'copula' | 'affix' | 'noun';
}

export interface WritingExercise {
  id: string;
  lesson: 1 | 2 | 3;
  category: WritingCategory;
  difficulty: 1 | 2 | 3;
  promptEs: string;
  contextHint?: string;
  formula: string;
  targetJp: string;
  targetKana: string;
  targetRomaji: string;
  acceptedAnswers: string[];
  breakdown: WritingBreakdownPart[];
  writingTip: string;
  focusParticle?: 'は' | 'も' | 'の' | 'か' | 'を';
  focusDemonstrative?: string;
}

export interface WritingEvaluationResult {
  isCorrect: boolean;
  normalizedInput: string;
  feedbackType:
    | 'exact'
    | 'kana_accepted'
    | 'particle_wa_error'
    | 'particle_wo_error'
    | 'demonstrative_confusion'
    | 'missing_question_ka'
    | 'mismatch';
  hintMessage: string;
}

export type WorkbookSectionId =
  | 'renshuu-b5'
  | 'renshuu-b6'
  | 'renshuu-b7'
  | 'renshuu-b8'
  | 'renshuu-c'
  | 'mondai-3'
  | 'mondai-4'
  | 'mondai-5';

export interface WorkbookReferenceCard {
  code: string;
  title: string;
  titleKana?: string;
  subtitle: string;
  detail?: string;
  badge?: string;
}

export interface WorkbookBlank {
  id: string;
  label?: string;
  options: string[];
  correctAnswer: string;
  altAccepted?: string[];
}

export type WorkbookSegment =
  | { type: 'text'; text: string; kana?: string }
  | { type: 'blank'; blankId: string };

export interface WorkbookExerciseItem {
  id: string;
  lesson: 1 | 2 | 3;
  sectionId: WorkbookSectionId;
  itemNumber: string;
  visualHint?: string;
  promptEs: string;
  segments: WorkbookSegment[];
  blanks: WorkbookBlank[];
  fullJp: string;
  fullKana: string;
  fullRomaji: string;
  fullEs: string;
  explanation: string;
}

export interface WorkbookSection {
  id: WorkbookSectionId;
  lesson: 1 | 2 | 3;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  pageRef: string;
  modelExample: {
    jp: string;
    kana: string;
    romaji: string;
    es: string;
  };
  referenceTableTitle?: string;
  referenceCards?: WorkbookReferenceCard[];
  items: WorkbookExerciseItem[];
}

