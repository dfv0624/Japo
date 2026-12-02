import { WorkbookReferenceCard, WorkbookSection } from '../models/japanese.models';

const CHARACTER_REFERENCE_CARDS: WorkbookReferenceCard[] = [
  {
    code: '例',
    title: 'ミラー',
    titleKana: 'みらー',
    subtitle: 'アメリカ',
    detail: 'IMC',
    badge: 'Modelo'
  },
  {
    code: '1)',
    title: 'サントス',
    titleKana: 'さんとす',
    subtitle: 'ブラジル',
    detail: 'ブラジルエアー'
  },
  {
    code: '2)',
    title: 'ワット',
    titleKana: 'わっと',
    subtitle: 'イギリス',
    detail: 'さくら大学（さくらだいがく）'
  },
  {
    code: '3)',
    title: 'シュミット',
    titleKana: 'しゅみっと',
    subtitle: 'ドイツ',
    detail: 'パワー電気（ぱわーでんき）'
  },
  {
    code: '4)',
    title: 'カリナ',
    titleKana: 'かりな',
    subtitle: 'インドネシア',
    detail: '富士大学（ふじだいがく）'
  }
];

const PRODUCT_REFERENCE_CARDS: WorkbookReferenceCard[] = [
  {
    code: '例',
    title: 'かばん',
    subtitle: '韓国（かんこく）',
    detail: '¥7,300',
    badge: 'Modelo'
  },
  {
    code: '1)',
    title: 'ワイン',
    subtitle: 'フランス',
    detail: '¥3,200'
  },
  {
    code: '2)',
    title: 'カメラ',
    subtitle: '日本（にほん）',
    detail: '¥25,800'
  },
  {
    code: '3)',
    title: 'コンピューター',
    subtitle: 'アメリカ',
    detail: '¥143,000'
  },
  {
    code: '4)',
    title: '車（くるま）',
    subtitle: 'ドイツ',
    detail: '¥4,500,000'
  }
];

export const WORKBOOK_SECTIONS: WorkbookSection[] = [
  {
    id: 'renshuu-b5',
    lesson: 3,
    tabLabel: '練習B-5',
    badge: 'Lección 3 • 練習B-5',
    title: 'País de origen (お国は どちらですか)',
    subtitle: 'Observa el cuadro de personajes y forma preguntas corteses sobre su país.',
    pageRef: 'Pág. 26 • 練習B-5',
    modelExample: {
      jp: 'ミラーさんの お国は どちらですか。……アメリカです。',
      kana: 'ミラーさんの おくには どちらですか。……アメリカです。',
      romaji: 'Miraa-san no okuni wa dochira desu ka. ... Amerika desu.',
      es: '¿De qué país es el Sr. Miller? ... De Estados Unidos.'
    },
    referenceTableTitle: 'Cuadro de referencia — Personas, países e instituciones',
    referenceCards: CHARACTER_REFERENCE_CARDS,
    items: [
      {
        id: 'wb-b5-1',
        lesson: 3,
        sectionId: 'renshuu-b5',
        itemNumber: '1)',
        visualHint: 'Cuadro 1): サントス • ブラジル • ブラジルエアー',
        promptEs: 'Pregunta por el país de Santos y responde según el cuadro.',
        segments: [
          { type: 'text', text: 'サントスさんの お国は ', kana: 'サントスさんの おくには ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。……', kana: ' ですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Interrogativo cortés',
            options: ['どちら', 'だれ', 'いくら'],
            correctAnswer: 'どちら',
            altAccepted: ['どこ']
          },
          {
            id: 'b2',
            label: 'País (cuadro 1)',
            options: ['ブラジル', 'イギリス', 'ドイツ', 'インドネシア'],
            correctAnswer: 'ブラジル'
          }
        ],
        fullJp: 'サントスさんの お国は どちらですか。……ブラジルです。',
        fullKana: 'サントスさんの おくには どちらですか。……ブラジルです。',
        fullRomaji: 'Santosu-san no okuni wa dochira desu ka. ... Burajiru desu.',
        fullEs: '¿De qué país es el Sr. Santos? ... De Brasil.',
        explanation: 'Para preguntar el país con cortesía se usa お国は どちらですか. Según el cuadro 1), Santos es de Brasil (ブラジル).'
      },
      {
        id: 'wb-b5-2',
        lesson: 3,
        sectionId: 'renshuu-b5',
        itemNumber: '2)',
        visualHint: 'Cuadro 2): ワット • イギリス • さくら大学',
        promptEs: 'Pregunta por el país de Watt y responde según el cuadro.',
        segments: [
          { type: 'text', text: 'ワットさんの お国は ', kana: 'ワットさんの おくには ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。……', kana: ' ですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Interrogativo cortés',
            options: ['どちら', 'なん', 'どれ'],
            correctAnswer: 'どちら',
            altAccepted: ['どこ']
          },
          {
            id: 'b2',
            label: 'País (cuadro 2)',
            options: ['イギリス', 'ブラジル', 'ドイツ', 'アメリカ'],
            correctAnswer: 'イギリス'
          }
        ],
        fullJp: 'ワットさんの お国は どちらですか。……イギリスです。',
        fullKana: 'ワットさんの おくには どちらですか。……イギリスです。',
        fullRomaji: 'Watto-san no okuni wa dochira desu ka. ... Igirisu desu.',
        fullEs: '¿De qué país es el Sr. Watt? ... De Reino Unido.',
        explanation: 'El cuadro 2) muestra a Watt (ワット) junto al mapa de Reino Unido (イギリス).'
      },
      {
        id: 'wb-b5-3',
        lesson: 3,
        sectionId: 'renshuu-b5',
        itemNumber: '3)',
        visualHint: 'Cuadro 3): シュミット • ドイツ • パワー電気',
        promptEs: 'Pregunta por el país de Schmidt y responde según el cuadro.',
        segments: [
          { type: 'text', text: 'シュミットさんの お国は ', kana: 'シュミットさんの おくには ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。……', kana: ' ですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Interrogativo cortés',
            options: ['どちら', 'なに', 'だれ'],
            correctAnswer: 'どちら',
            altAccepted: ['どこ']
          },
          {
            id: 'b2',
            label: 'País (cuadro 3)',
            options: ['ドイツ', 'イギリス', 'インドネシア', 'ブラジル'],
            correctAnswer: 'ドイツ'
          }
        ],
        fullJp: 'シュミットさんの お国は どちらですか。……ドイツです。',
        fullKana: 'シュミットさんの おくには どちらですか。……ドイツです。',
        fullRomaji: 'Shumitto-san no okuni wa dochira desu ka. ... Doitsu desu.',
        fullEs: '¿De qué país es el Sr. Schmidt? ... De Alemania.',
        explanation: 'En el cuadro 3), Schmidt (シュミット) es de Alemania (ドイツ).'
      },
      {
        id: 'wb-b5-4',
        lesson: 3,
        sectionId: 'renshuu-b5',
        itemNumber: '4)',
        visualHint: 'Cuadro 4): カリナ • インドネシア • 富士大学',
        promptEs: 'Pregunta por el país de Karina y responde según el cuadro.',
        segments: [
          { type: 'text', text: 'カリナさんの お国は ', kana: 'カリナさんの おくには ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。……', kana: ' ですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Interrogativo cortés',
            options: ['どちら', 'いくら', 'なんがい'],
            correctAnswer: 'どちら',
            altAccepted: ['どこ']
          },
          {
            id: 'b2',
            label: 'País (cuadro 4)',
            options: ['インドネシア', 'ドイツ', 'イギリス', 'ブラジル'],
            correctAnswer: 'インドネシア'
          }
        ],
        fullJp: 'カリナさんの お国は どちらですか。……インドネシアです。',
        fullKana: 'カリナさんの おくには どちらですか。……インドネシアです。',
        fullRomaji: 'Karina-san no okuni wa dochira desu ka. ... Indoneshia desu.',
        fullEs: '¿De qué país es Karina? ... De Indonesia.',
        explanation: 'En el cuadro 4), Karina (カリナ) proviene de Indonesia (インドネシア).'
      }
    ]
  },
  {
    id: 'renshuu-b6',
    lesson: 3,
    tabLabel: '練習B-6',
    badge: 'Lección 3 • 練習B-6',
    title: 'Empresa o Universidad (会社・大学は どちらですか)',
    subtitle: 'Elige si la persona pertenece a una empresa (会社) o universidad (大学) y su nombre.',
    pageRef: 'Pág. 26 • 練習B-6',
    modelExample: {
      jp: '会社 → ミラーさんの 会社は どちらですか。……IMCです。',
      kana: 'かいしゃ → ミラーさんの かいしゃは どちらですか。……IMCです。',
      romaji: 'Kaisha -> Miraa-san no kaisha wa dochira desu ka. ... IMC desu.',
      es: 'Empresa → ¿En qué empresa trabaja el Sr. Miller? ... En IMC.'
    },
    referenceTableTitle: 'Cuadro de referencia — Personas, países e instituciones',
    referenceCards: CHARACTER_REFERENCE_CARDS,
    items: [
      {
        id: 'wb-b6-1',
        lesson: 3,
        sectionId: 'renshuu-b6',
        itemNumber: '1)',
        visualHint: 'Consigna: 会社 (かいしゃ) • Cuadro 1): サントス → ブラジルエアー',
        promptEs: 'Pregunta por la empresa de Santos y selecciona la compañía.',
        segments: [
          { type: 'text', text: 'サントスさんの ', kana: 'サントスさんの ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' は どちらですか。……', kana: ' は どちらですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Tipo de entidad',
            options: ['会社', '大学', 'お国'],
            correctAnswer: '会社'
          },
          {
            id: 'b2',
            label: 'Nombre de la empresa',
            options: ['ブラジルエアー', 'パワー電気', 'さくら大学', 'IMC'],
            correctAnswer: 'ブラジルエアー'
          }
        ],
        fullJp: 'サントスさんの 会社は どちらですか。……ブラジルエアーです。',
        fullKana: 'サントスさんの かいしゃは どちらですか。……ブラジルエアーです。',
        fullRomaji: 'Santosu-san no kaisha wa dochira desu ka. ... Burajiru Eaa desu.',
        fullEs: '¿Cuál es la empresa del Sr. Santos? ... Brazil Air.',
        explanation: 'Al preguntar por empresa se usa 会社は どちらですか. Según el cuadro 1), Santos trabaja en ブラジルエアー.'
      },
      {
        id: 'wb-b6-2',
        lesson: 3,
        sectionId: 'renshuu-b6',
        itemNumber: '2)',
        visualHint: 'Consigna: 大学 (だいがく) • Cuadro 2): ワット → さくら大学',
        promptEs: 'Pregunta por la universidad de Watt y selecciona el nombre correcto.',
        segments: [
          { type: 'text', text: 'ワットさんの ', kana: 'ワットさんの ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' は どちらですか。……', kana: ' は どちらですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Tipo de entidad',
            options: ['大学', '会社', '部屋'],
            correctAnswer: '大学'
          },
          {
            id: 'b2',
            label: 'Nombre de la universidad',
            options: ['さくら大学', '富士大学', 'パワー電気', 'ブラジルエアー'],
            correctAnswer: 'さくら大学'
          }
        ],
        fullJp: 'ワットさんの 大学は どちらですか。……さくら大学です。',
        fullKana: 'ワットさんの だいがくは どちらですか。……さくらだいがくです。',
        fullRomaji: 'Watto-san no daigaku wa dochira desu ka. ... Sakura Daigaku desu.',
        fullEs: '¿Cuál es la universidad del Sr. Watt? ... La Universidad Sakura.',
        explanation: 'Para escuela o universidad también se pregunta con どちらですか. Watt enseña en さくら大学.'
      },
      {
        id: 'wb-b6-3',
        lesson: 3,
        sectionId: 'renshuu-b6',
        itemNumber: '3)',
        visualHint: 'Consigna: 会社 (かいしゃ) • Cuadro 3): シュミット → パワー電気',
        promptEs: 'Pregunta por la empresa de Schmidt y selecciona la respuesta.',
        segments: [
          { type: 'text', text: 'シュミットさんの ', kana: 'シュミットさんの ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' は どちらですか。……', kana: ' は どちらですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Tipo de entidad',
            options: ['会社', '大学', '教室'],
            correctAnswer: '会社'
          },
          {
            id: 'b2',
            label: 'Nombre de la empresa',
            options: ['パワー電気', 'ブラジルエアー', 'IMC', '富士大学'],
            correctAnswer: 'パワー電気'
          }
        ],
        fullJp: 'シュミットさんの 会社は どちらですか。……パワー電気です。',
        fullKana: 'シュミットさんの かいしゃは どちらですか。……パワーでんきです。',
        fullRomaji: 'Shumitto-san no kaisha wa dochira desu ka. ... Pawaa Denki desu.',
        fullEs: '¿En qué empresa trabaja el Sr. Schmidt? ... En Power Electric.',
        explanation: 'Schmidt pertenece a パワー電気 (Pawaa Denki).'
      },
      {
        id: 'wb-b6-4',
        lesson: 3,
        sectionId: 'renshuu-b6',
        itemNumber: '4)',
        visualHint: 'Consigna: 大学 (だいがく) • Cuadro 4): カリナ → 富士大学',
        promptEs: 'Pregunta por la universidad de Karina y selecciona su institución.',
        segments: [
          { type: 'text', text: 'カリナさんの ', kana: 'カリナさんの ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' は どちらですか。……', kana: ' は どちらですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Tipo de entidad',
            options: ['大学', '会社', '食堂'],
            correctAnswer: '大学'
          },
          {
            id: 'b2',
            label: 'Nombre de la universidad',
            options: ['富士大学', 'さくら大学', 'パワー電気', 'IMC'],
            correctAnswer: '富士大学'
          }
        ],
        fullJp: 'カリナさんの 大学は どちらですか。……富士大学です。',
        fullKana: 'カリナさんの だいがくは どちらですか。……ふじだいがくです。',
        fullRomaji: 'Karina-san no daigaku wa dochira desu ka. ... Fuji Daigaku desu.',
        fullEs: '¿Cuál es la universidad de Karina? ... La Universidad Fuji.',
        explanation: 'Karina estudia en 富士大学 (ふじだいがく / Fuji Daigaku).'
      }
    ]
  },
  {
    id: 'renshuu-b7',
    lesson: 3,
    tabLabel: '練習B-7',
    badge: 'Lección 3 • 練習B-7',
    title: 'Procedencia de productos (どこの 〜ですか)',
    subtitle: 'Usa el cuadro de productos para preguntar y responder de qué país es cada artículo.',
    pageRef: 'Pág. 26 • 練習B-7',
    modelExample: {
      jp: 'これは どこの かばんですか。……韓国の かばんです。',
      kana: 'これは どこの かばんですか。……かんこくの かばんです。',
      romaji: 'Kore wa doko no kaban desu ka. ... Kankoku no kaban desu.',
      es: '¿De dónde es este bolso? ... Es un bolso de Corea.'
    },
    referenceTableTitle: 'Cuadro de referencia — Productos, procedencia y precios',
    referenceCards: PRODUCT_REFERENCE_CARDS,
    items: [
      {
        id: 'wb-b7-1',
        lesson: 3,
        sectionId: 'renshuu-b7',
        itemNumber: '1)',
        visualHint: 'Cuadro 1): Botella de vino • フランス • ¥3,200',
        promptEs: 'Pregunta de dónde es el vino y responde con su país de origen.',
        segments: [
          { type: 'text', text: 'これは ', kana: 'これは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ワインですか。……', kana: ' ワインですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' ワインです。', kana: ' ワインです。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: '¿De qué país?',
            options: ['どこの', 'だれの', 'なんの'],
            correctAnswer: 'どこの'
          },
          {
            id: 'b2',
            label: 'País + の',
            options: ['フランスの', '日本の', 'ドイツの', 'アメリカの'],
            correctAnswer: 'フランスの'
          }
        ],
        fullJp: 'これは どこの ワインですか。……フランスの ワインです。',
        fullKana: 'これは どこの ワインですか。……フランスの ワインです。',
        fullRomaji: 'Kore wa doko no wain desu ka. ... Furansu no wain desu.',
        fullEs: '¿De dónde es este vino? ... Es vino de Francia.',
        explanation: 'どこの + [producto] pregunta por el país o fabricante. El cuadro 1) indica フランス.'
      },
      {
        id: 'wb-b7-2',
        lesson: 3,
        sectionId: 'renshuu-b7',
        itemNumber: '2)',
        visualHint: 'Cuadro 2): Cámara • 日本 • ¥25,800',
        promptEs: 'Pregunta de dónde es la cámara y responde según el cuadro.',
        segments: [
          { type: 'text', text: 'これは ', kana: 'これは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' カメラですか。……', kana: ' カメラですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' カメラです。', kana: ' カメラです。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: '¿De qué país?',
            options: ['どこの', 'いくらの', 'だれの'],
            correctAnswer: 'どこの'
          },
          {
            id: 'b2',
            label: 'País + の',
            options: ['日本の', 'フランスの', '韓国の', 'アメリカの'],
            correctAnswer: '日本の'
          }
        ],
        fullJp: 'これは どこの カメラですか。……日本の カメラです。',
        fullKana: 'これは どこの カメラですか。……にほんの カメラです。',
        fullRomaji: 'Kore wa doko no kamera desu ka. ... Nihon no kamera desu.',
        fullEs: '¿De dónde es esta cámara? ... Es una cámara de Japón.',
        explanation: 'La cámara del cuadro 2) es de Japón (日本 → にほんの カメラです).'
      },
      {
        id: 'wb-b7-3',
        lesson: 3,
        sectionId: 'renshuu-b7',
        itemNumber: '3)',
        visualHint: 'Cuadro 3): Computadora • アメリカ • ¥143,000',
        promptEs: 'Pregunta de dónde es la computadora y responde según el cuadro.',
        segments: [
          { type: 'text', text: 'これは ', kana: 'これは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' コンピューターですか。……', kana: ' コンピューターですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' コンピューターです。', kana: ' コンピューターです。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: '¿De qué país?',
            options: ['どこの', 'どちらの', 'なんの'],
            correctAnswer: 'どこの'
          },
          {
            id: 'b2',
            label: 'País + の',
            options: ['アメリカの', 'ドイツの', '日本の', '韓国の'],
            correctAnswer: 'アメリカの'
          }
        ],
        fullJp: 'これは どこの コンピューターですか。……アメリカの コンピューターです。',
        fullKana: 'これは どこの コンピューターですか。……アメリカの コンピューターです。',
        fullRomaji: 'Kore wa doko no konpyuutaa desu ka. ... Amerika no konpyuutaa desu.',
        fullEs: '¿De dónde es esta computadora? ... Es una computadora de Estados Unidos.',
        explanation: 'En el cuadro 3), la computadora procede de Estados Unidos (アメリカ).'
      },
      {
        id: 'wb-b7-4',
        lesson: 3,
        sectionId: 'renshuu-b7',
        itemNumber: '4)',
        visualHint: 'Cuadro 4): Automóvil • ドイツ • ¥4,500,000',
        promptEs: 'Pregunta de dónde es el automóvil y responde según el cuadro.',
        segments: [
          { type: 'text', text: 'これは ', kana: 'これは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' 車ですか。……', kana: ' くるまですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' 車です。', kana: ' くるまです。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: '¿De qué país?',
            options: ['どこの', 'だれの', 'どこに'],
            correctAnswer: 'どこの'
          },
          {
            id: 'b2',
            label: 'País + の',
            options: ['ドイツの', 'アメリカの', 'フランスの', '日本の'],
            correctAnswer: 'ドイツの'
          }
        ],
        fullJp: 'これは どこの 車ですか。……ドイツの 車です。',
        fullKana: 'これは どこの くるまですか。……ドイツの くるまです。',
        fullRomaji: 'Kore wa doko no kuruma desu ka. ... Doitsu no kuruma desu.',
        fullEs: '¿De dónde es este automóvil? ... Es un automóvil de Alemania.',
        explanation: 'El automóvil del cuadro 4) es alemán (ドイツの 車です).'
      }
    ]
  },
  {
    id: 'renshuu-b8',
    lesson: 3,
    tabLabel: '練習B-8',
    badge: 'Lección 3 • 練習B-8',
    title: 'Precios en yenes (この 〜は いくらですか)',
    subtitle: 'Practica preguntar el precio y reconocer la lectura correcta en yenes.',
    pageRef: 'Pág. 26 • 練習B-8',
    modelExample: {
      jp: 'この かばんは いくらですか。……7,300円です。',
      kana: 'この かばんは いくらですか。……ななせんさんびゃくえんです。',
      romaji: 'Kono kaban wa ikura desu ka. ... Nanasen sanbyaku en desu.',
      es: '¿Cuánto cuesta este bolso? ... Cuesta 7.300 yenes.'
    },
    referenceTableTitle: 'Cuadro de referencia — Productos, procedencia y precios',
    referenceCards: PRODUCT_REFERENCE_CARDS,
    items: [
      {
        id: 'wb-b8-1',
        lesson: 3,
        sectionId: 'renshuu-b8',
        itemNumber: '1)',
        visualHint: 'Cuadro 1): ワイン • ¥3,200',
        promptEs: 'Pregunta cuánto cuesta el vino y elige la lectura exacta de ¥3,200.',
        segments: [
          { type: 'text', text: 'この ワインは ', kana: 'この ワインは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。……', kana: ' ですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Interrogativo de precio',
            options: ['いくら', 'なんがい', 'どちら'],
            correctAnswer: 'いくら'
          },
          {
            id: 'b2',
            label: 'Lectura de ¥3,200',
            options: [
              '3,200円（さんぜんにひゃくえん）',
              '3,200円（さんせんにひゃくえん）',
              '3,200円（さんびゃくにじゅうえん）'
            ],
            correctAnswer: '3,200円（さんぜんにひゃくえん）'
          }
        ],
        fullJp: 'この ワインは いくらですか。……3,200円です。',
        fullKana: 'この ワインは いくらですか。……さんぜんにひゃくえんです。',
        fullRomaji: 'Kono wain wa ikura desu ka. ... Sanzen nihyaku en desu.',
        fullEs: '¿Cuánto cuesta este vino? ... 3.200 yenes.',
        explanation: 'Atención fonética: 3,000 se pronuncia さんぜん (sanzen, con "z"), no さんせん.'
      },
      {
        id: 'wb-b8-2',
        lesson: 3,
        sectionId: 'renshuu-b8',
        itemNumber: '2)',
        visualHint: 'Cuadro 2): カメラ • ¥25,800',
        promptEs: 'Pregunta el precio de la cámara y elige la lectura exacta de ¥25,800.',
        segments: [
          { type: 'text', text: 'この カメラは ', kana: 'この カメラは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。……', kana: ' ですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Interrogativo de precio',
            options: ['いくら', 'どこ', 'なん'],
            correctAnswer: 'いくら'
          },
          {
            id: 'b2',
            label: 'Lectura de ¥25,800',
            options: [
              '25,800円（にまんごせんはっぴゃくえん）',
              '25,800円（にまんごせんはちひゃくえん）',
              '25,800円（にせんごひゃくはちじゅうえん）'
            ],
            correctAnswer: '25,800円（にまんごせんはっぴゃくえん）'
          }
        ],
        fullJp: 'この カメラは いくらですか。……25,800円です。',
        fullKana: 'この カメラは いくらですか。……にまんごせんはっぴゃくえんです。',
        fullRomaji: 'Kono kamera wa ikura desu ka. ... Niman gosen happyaku en desu.',
        fullEs: '¿Cuánto cuesta esta cámara? ... 25.800 yenes.',
        explanation: '25,800 = 2万 (にまん) + 5千 (ごせん) + 8百 (はっぴゃく). Recuerda que 800 es はっぴゃく.'
      },
      {
        id: 'wb-b8-3',
        lesson: 3,
        sectionId: 'renshuu-b8',
        itemNumber: '3)',
        visualHint: 'Cuadro 3): コンピューター • ¥143,000',
        promptEs: 'Pregunta el precio de la computadora y elige la lectura exacta de ¥143,000.',
        segments: [
          { type: 'text', text: 'この コンピューターは ', kana: 'この コンピューターは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。……', kana: ' ですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Interrogativo de precio',
            options: ['いくら', 'なんがい', 'だれ'],
            correctAnswer: 'いくら'
          },
          {
            id: 'b2',
            label: 'Lectura de ¥143,000',
            options: [
              '143,000円（じゅうよんまんさんぜんえん）',
              '143,000円（いちまんよんせんさんびゃくえん）',
              '143,000円（じゅうよんまんさんせんえん）'
            ].filter((v, idx, arr) => arr.indexOf(v) === idx).concat('143,000円（じゅうしまんさんぜんえん）'),
            correctAnswer: '143,000円（じゅうよんまんさんぜんえん）'
          }
        ],
        fullJp: 'この コンピューターは いくらですか。……143,000円です。',
        fullKana: 'この コンピューターは いくらですか。……じゅうよんまんさんぜんえんです。',
        fullRomaji: 'Kono konpyuutaa wa ikura desu ka. ... Juuyonman sanzen en desu.',
        fullEs: '¿Cuánto cuesta esta computadora? ... 143.000 yenes.',
        explanation: 'En japonés se agrupa de 4 en 4 ceros: 14万 (じゅうよんまん = 140.000) + 3千 (さんぜん = 3.000).'
      },
      {
        id: 'wb-b8-4',
        lesson: 3,
        sectionId: 'renshuu-b8',
        itemNumber: '4)',
        visualHint: 'Cuadro 4): 車 (くるま) • ¥4,500,000',
        promptEs: 'Pregunta el precio del coche y elige la lectura exacta de ¥4,500,000.',
        segments: [
          { type: 'text', text: 'この 車は ', kana: 'この くるまは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。……', kana: ' ですか。……' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Interrogativo de precio',
            options: ['いくら', 'どちら', 'どこ'],
            correctAnswer: 'いくら'
          },
          {
            id: 'b2',
            label: 'Lectura de ¥4,500,000',
            options: [
              '4,500,000円（よんひゃくごじゅうまんえん）',
              '4,500,000円（よんじゅうごまんえん）',
              '4,500,000円（しひゃくごじゅうまんえん）'
            ],
            correctAnswer: '4,500,000円（よんひゃくごじゅうまんえん）'
          }
        ],
        fullJp: 'この 車は いくらですか。……4,500,000円です。',
        fullKana: 'この くるまは いくらですか。……よんひゃくごじゅうまんえんです。',
        fullRomaji: 'Kono kuruma wa ikura desu ka. ... Yonhyaku gojuuman en desu.',
        fullEs: '¿Cuánto cuesta este coche? ... 4.500.000 yenes.',
        explanation: '4,500,000 = 450 × 10,000 = 450万 (よんひゃくごじゅうまん).'
      }
    ]
  },
  {
    id: 'renshuu-c',
    lesson: 3,
    tabLabel: '練習C (1–3)',
    badge: 'Lección 3 • 練習C',
    title: 'Diálogos cortos con ilustraciones (練習C)',
    subtitle: 'Completa las 6 variaciones de conversación de la página 27 según las viñetas.',
    pageRef: 'Pág. 27 • 練習C 1–3',
    modelExample: {
      jp: '1. すみません。トイレは どこですか。／ 2. お国は どちらですか。／ 3. これは どこの コーヒーですか。',
      kana: '1. すみません。トイレは どこですか。／ 2. おくには どちらですか。／ 3. これは どこの コーヒーですか。',
      romaji: '1. Sumimasen. Toire wa doko desu ka. / 2. Okuni wa dochira desu ka. / 3. Kore wa doko no koohii desu ka.',
      es: 'Tres situaciones modelo: pedir ubicación, preguntar país/ciudad y consultar origen y precio.'
    },
    items: [
      {
        id: 'wb-c-1-1',
        lesson: 3,
        sectionId: 'renshuu-c',
        itemNumber: '1-1)',
        visualHint: 'Viñeta 1-1): Persona pregunta por el ascensor; la otra señala a lo lejos.',
        promptEs: 'Completa la pregunta de ubicación sobre el ascensor.',
        segments: [
          { type: 'text', text: 'A: すみません。', kana: 'A: すみません。' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' は ', kana: ' は ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' ですか。 B: あそこです。 A: どうも。', kana: ' ですか。 B: あそこです。 A: どうも。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Lugar / instalación',
            options: ['エレベーター', 'かばん売り場', 'トイレ'],
            correctAnswer: 'エレベーター'
          },
          {
            id: 'b2',
            label: 'Interrogativo',
            options: ['どこ', 'いくら', 'だれ'],
            correctAnswer: 'どこ',
            altAccepted: ['どちら']
          }
        ],
        fullJp: 'すみません。エレベーターは どこですか。……あそこです。……どうも。',
        fullKana: 'すみません。エレベーターは どこですか。……あそこです。……どうも。',
        fullRomaji: 'Sumimasen. Erebeetaa wa doko desu ka. ... Asoko desu. ... Doumo.',
        fullEs: 'Disculpe, ¿dónde está el ascensor? ... Allí. ... Gracias.',
        explanation: 'En la viñeta 1-1) se ve el icono del elevador (エレベーター) y se pregunta ubicación con どこですか.'
      },
      {
        id: 'wb-c-1-2',
        lesson: 3,
        sectionId: 'renshuu-c',
        itemNumber: '1-2)',
        visualHint: 'Viñeta 1-2): Persona pregunta por 「かばんうりば」 (sección de bolsos).',
        promptEs: 'Completa la pregunta sobre la sección de bolsos.',
        segments: [
          { type: 'text', text: 'A: すみません。', kana: 'A: すみません。' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' は ', kana: ' は ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' ですか。 B: あそこです。 A: どうも。', kana: ' ですか。 B: あそこです。 A: どうも。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Sección',
            options: ['かばん売り場', 'エレベーター', 'ワイン売り場'],
            correctAnswer: 'かばん売り場'
          },
          {
            id: 'b2',
            label: 'Interrogativo',
            options: ['どこ', 'なん', 'いくら'],
            correctAnswer: 'どこ',
            altAccepted: ['どちら']
          }
        ],
        fullJp: 'すみません。かばん売り場は どこですか。……あそこです。……どうも。',
        fullKana: 'すみません。かばんうりばは どこですか。……あそこです。……どうも。',
        fullRomaji: 'Sumimasen. Kaban uriba wa doko desu ka. ... Asoko desu. ... Doumo.',
        fullEs: 'Disculpe, ¿dónde está la sección de bolsos? ... Allí. ... Gracias.',
        explanation: 'かばん売り場 (かばんうりば) significa sección o mostrador de bolsos.'
      },
      {
        id: 'wb-c-2-1',
        lesson: 3,
        sectionId: 'renshuu-c',
        itemNumber: '2-1)',
        visualHint: 'Viñeta 2-1): Mapa de ドイツ (Alemania) con punto en ベルリン (Berlín).',
        promptEs: 'Completa el diálogo sobre país y ciudad natal según el mapa 1).',
        segments: [
          { type: 'text', text: 'A: お国は どちらですか。 B: ', kana: 'A: おくには どちらですか。 B: ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' です。 A: うちは どちらですか。 B: ', kana: ' です。 A: うちは どちらですか。 B: ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。 A: そうですか。', kana: ' です。 A: そうですか。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'País',
            options: ['ドイツ', 'インドネシア', 'タイ'],
            correctAnswer: 'ドイツ'
          },
          {
            id: 'b2',
            label: 'Ciudad',
            options: ['ベルリン', 'ジャカルタ', 'バンコク'],
            correctAnswer: 'ベルリン'
          }
        ],
        fullJp: 'お国は どちらですか。……ドイツです。うちは どちらですか。……ベルリンです。……そうですか。',
        fullKana: 'おくには どちらですか。……ドイツです。うちは どちらですか。……ベルリンです。……そうですか。',
        fullRomaji: 'Okuni wa dochira desu ka. ... Doitsu desu. Uchi wa dochira desu ka. ... Berurin desu. ... Sou desu ka.',
        fullEs: '¿De qué país es usted? ... De Alemania. ¿Dónde vive? ... En Berlín. ... Ya veo.',
        explanation: 'En la viñeta 2-1) aparecen Alemania (ドイツ) y su capital Berlín (ベルリン).'
      },
      {
        id: 'wb-c-2-2',
        lesson: 3,
        sectionId: 'renshuu-c',
        itemNumber: '2-2)',
        visualHint: 'Viñeta 2-2): Mapa de インドネシア (Indonesia) con punto en ジャカルタ (Yakarta).',
        promptEs: 'Completa el diálogo sobre país y ciudad natal según el mapa 2).',
        segments: [
          { type: 'text', text: 'A: お国は どちらですか。 B: ', kana: 'A: おくには どちらですか。 B: ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' です。 A: うちは どちらですか。 B: ', kana: ' です。 A: うちは どちらですか。 B: ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。 A: そうですか。', kana: ' です。 A: そうですか。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'País',
            options: ['インドネシア', 'ドイツ', 'タイ'],
            correctAnswer: 'インドネシア'
          },
          {
            id: 'b2',
            label: 'Ciudad',
            options: ['ジャカルタ', 'ベルリン', 'バンコク'],
            correctAnswer: 'ジャカルタ'
          }
        ],
        fullJp: 'お国は どちらですか。……インドネシアです。うちは どちらですか。……ジャカルタです。……そうですか。',
        fullKana: 'おくには どちらですか。……インドネシアです。うちは どちらですか。……ジャカルタです。……そうですか。',
        fullRomaji: 'Okuni wa dochira desu ka. ... Indoneshia desu. Uchi wa dochira desu ka. ... Jakaruta desu. ... Sou desu ka.',
        fullEs: '¿De qué país es usted? ... De Indonesia. ¿Dónde vive? ... En Yakarta. ... Ya veo.',
        explanation: 'En la viñeta 2-2) aparecen Indonesia (インドネシア) y Yakarta (ジャカルタ).'
      },
      {
        id: 'wb-c-3-1',
        lesson: 3,
        sectionId: 'renshuu-c',
        itemNumber: '3-1)',
        visualHint: 'Viñeta 3-1): Corbatas en mostrador • Mapa イタリア • ¥7,300',
        promptEs: 'Completa la conversación de compra de una corbata italiana de ¥7,300.',
        segments: [
          { type: 'text', text: 'A: すみません。これは どこの ', kana: 'A: すみません。これは どこの ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。 B: ', kana: ' ですか。 B: ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' のです。 A: いくらですか。 B: ', kana: ' のです。 A: いくらですか。 B: ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Producto',
            options: ['ネクタイ', '時計', 'コーヒー'],
            correctAnswer: 'ネクタイ'
          },
          {
            id: 'b2',
            label: 'País',
            options: ['イタリア', 'スイス', 'インドネシア'],
            correctAnswer: 'イタリア'
          },
          {
            id: 'b3',
            label: 'Precio',
            options: ['7,300円', '188,000円', '600円'],
            correctAnswer: '7,300円'
          }
        ],
        fullJp: 'すみません。これは どこの ネクタイですか。……イタリアのです。……いくらですか。……7,300円です。',
        fullKana: 'すみません。これは どこの ネクタイですか。……イタリアのです。……いくらですか。……ななせんさんびゃくえんです。',
        fullRomaji: 'Sumimasen. Kore wa doko no nekutai desu ka. ... Itaria no desu. ... Ikura desu ka. ... Nanasen sanbyaku en desu.',
        fullEs: 'Disculpe, ¿de dónde es esta corbata? ... De Italia. ... ¿Cuánto cuesta? ... 7.300 yenes.',
        explanation: 'Observa que イタリアのです omite ネクタイ para no repetirlo: "Es de Italia (la corbata)".'
      },
      {
        id: 'wb-c-3-2',
        lesson: 3,
        sectionId: 'renshuu-c',
        itemNumber: '3-2)',
        visualHint: 'Viñeta 3-2): Relojes en mostrador • Mapa スイス • ¥188,000',
        promptEs: 'Completa la conversación de compra de un reloj suizo de ¥188,000.',
        segments: [
          { type: 'text', text: 'A: すみません。これは どこの ', kana: 'A: すみません。これは どこの ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。 B: ', kana: ' ですか。 B: ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' のです。 A: いくらですか。 B: ', kana: ' のです。 A: いくらですか。 B: ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Producto',
            options: ['時計', 'ネクタイ', 'かばん'],
            correctAnswer: '時計'
          },
          {
            id: 'b2',
            label: 'País',
            options: ['スイス', 'イタリア', 'フランス'],
            correctAnswer: 'スイス'
          },
          {
            id: 'b3',
            label: 'Precio',
            options: ['188,000円', '7,300円', '25,800円'],
            correctAnswer: '188,000円'
          }
        ],
        fullJp: 'すみません。これは どこの 時計ですか。……スイスのです。……いくらですか。……188,000円です。',
        fullKana: 'すみません。これは どこの とけいですか。……スイスのです。……いくらですか。……じゅうはちまんはっせんえんです。',
        fullRomaji: 'Sumimasen. Kore wa doko no tokei desu ka. ... Suisu no desu. ... Ikura desu ka. ... Juuhachiman hassen en desu.',
        fullEs: 'Disculpe, ¿de dónde es este reloj? ... De Suiza. ... ¿Cuánto cuesta? ... 188.000 yenes.',
        explanation: '188,000円 se lee じゅうはちまんはっせんえん (18万 + 8千).'
      }
    ]
  },
  {
    id: 'mondai-3',
    lesson: 3,
    tabLabel: '問題 3',
    badge: 'Lección 3 • 問題 3',
    title: 'Identificar lugar y distancia (ここ・そこ・あそこ)',
    subtitle: 'Observa dónde está cada persona respecto al lugar señalado y completa la oración.',
    pageRef: 'Pág. 28 • 問題 3',
    modelExample: {
      jp: '( ここ ) は ( 受付 ) です。',
      kana: '( ここ ) は ( うけつけ ) です。',
      romaji: 'Koko wa uketsuke desu.',
      es: 'Aquí es la recepción. (El hablante está parado justo en la recepción 「うけつけ」).'
    },
    items: [
      {
        id: 'wb-m3-1',
        lesson: 3,
        sectionId: 'mondai-3',
        itemNumber: '1)',
        visualHint: 'Viñeta 1): Hablante señala hacia la sala detrás del oyente con el letrero 「かいぎしつ」.',
        promptEs: 'El lugar está junto al oyente. Elige el demostrativo y el lugar de la viñeta.',
        segments: [
          { type: 'text', text: '( ', kana: '( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) は ( ', kana: ' ) は ( ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' ) です。', kana: ' ) です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Lugar según distancia',
            options: ['ここ', 'そこ', 'あそこ'],
            correctAnswer: 'そこ'
          },
          {
            id: 'b2',
            label: 'Dependencia (かいぎしつ)',
            options: ['会議室', '事務所', '教室', '食堂'],
            correctAnswer: '会議室'
          }
        ],
        fullJp: 'そこは 会議室です。',
        fullKana: 'そこは かいぎしつです。',
        fullRomaji: 'Soko wa kaigishitsu desu.',
        fullEs: 'Ahí es la sala de reuniones.',
        explanation: 'Como la sala de reuniones (かいぎしつ) está detrás del oyente, se usa そこ.'
      },
      {
        id: 'wb-m3-2',
        lesson: 3,
        sectionId: 'mondai-3',
        itemNumber: '2)',
        visualHint: 'Viñeta 2): Hablante y oyente están juntos mirando a lo lejos el letrero de baño (hombres/mujeres).',
        promptEs: 'El baño está lejos de ambos interlocutores. Elige el demostrativo y el lugar.',
        segments: [
          { type: 'text', text: '( ', kana: '( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) は ( ', kana: ' ) は ( ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' ) です。', kana: ' ) です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Lugar según distancia',
            options: ['ここ', 'そこ', 'あそこ'],
            correctAnswer: 'あそこ'
          },
          {
            id: 'b2',
            label: 'Dependencia (baño)',
            options: ['トイレ', 'お手洗い', '受付', '食堂'],
            correctAnswer: 'トイレ',
            altAccepted: ['お手洗い']
          }
        ],
        fullJp: 'あそこは トイレです。',
        fullKana: 'あそこは トイレです。',
        fullRomaji: 'Asoko wa toire desu.',
        fullEs: 'Allí es el baño.',
        explanation: 'Al estar lejos de ambos se usa あそこ. Tanto トイレ como お手洗い significan baño/servicio.'
      },
      {
        id: 'wb-m3-3',
        lesson: 3,
        sectionId: 'mondai-3',
        itemNumber: '3)',
        visualHint: 'Viñeta 3): El hablante está justo en la puerta del comedor 「しょくどう」 mostrando el lugar al oyente.',
        promptEs: 'El hablante se encuentra en el lugar. Elige el demostrativo y la dependencia.',
        segments: [
          { type: 'text', text: '( ', kana: '( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) は ( ', kana: ' ) は ( ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' ) です。', kana: ' ) です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Lugar según distancia',
            options: ['ここ', 'そこ', 'あそこ'],
            correctAnswer: 'ここ'
          },
          {
            id: 'b2',
            label: 'Dependencia (しょくどう)',
            options: ['食堂', '会議室', '事務所', '教室'],
            correctAnswer: '食堂'
          }
        ],
        fullJp: 'ここは 食堂です。',
        fullKana: 'ここは しょくどうです。',
        fullRomaji: 'Koko wa shokudou desu.',
        fullEs: 'Aquí es el comedor.',
        explanation: 'El hablante está dentro/junto al comedor (しょくどう), por lo que corresponde ここ.'
      },
      {
        id: 'wb-m3-4',
        lesson: 3,
        sectionId: 'mondai-3',
        itemNumber: '4)',
        visualHint: 'Viñeta 4): Ambos interlocutores están juntos y señalan hacia lo lejos el cartel 「じむしょ」.',
        promptEs: 'La oficina está distante de los dos. Completa la oración.',
        segments: [
          { type: 'text', text: '( ', kana: '( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) は ( ', kana: ' ) は ( ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' ) です。', kana: ' ) です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Lugar según distancia',
            options: ['ここ', 'そこ', 'あそこ'],
            correctAnswer: 'あそこ'
          },
          {
            id: 'b2',
            label: 'Dependencia (じむしょ)',
            options: ['事務所', '会議室', '受付', 'トイレ'],
            correctAnswer: '事務所'
          }
        ],
        fullJp: 'あそこは 事務所です。',
        fullKana: 'あそこは じむしょです。',
        fullRomaji: 'Asoko wa jimusho desu.',
        fullEs: 'Allí es la oficina.',
        explanation: 'El cartel dice じむしょ (事務所 = oficina) a distancia de ambos → あそこ.'
      },
      {
        id: 'wb-m3-5',
        lesson: 3,
        sectionId: 'mondai-3',
        itemNumber: '5)',
        visualHint: 'Viñeta 5): El hablante señala el aula 「きょうしつ」 ubicada justo junto al oyente.',
        promptEs: 'El aula está junto al oyente. Completa la oración.',
        segments: [
          { type: 'text', text: '( ', kana: '( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) は ( ', kana: ' ) は ( ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' ) です。', kana: ' ) です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Lugar según distancia',
            options: ['ここ', 'そこ', 'あそこ'],
            correctAnswer: 'そこ'
          },
          {
            id: 'b2',
            label: 'Dependencia (きょうしつ)',
            options: ['教室', '食堂', '事務所', '会議室'],
            correctAnswer: '教室'
          }
        ],
        fullJp: 'そこは 教室です。',
        fullKana: 'そこは きょうしつです。',
        fullRomaji: 'Soko wa kyoushitsu desu.',
        fullEs: 'Ahí es el aula.',
        explanation: 'El letrero dice きょうしつ (教室 = aula) junto al oyente → そこ.'
      }
    ]
  },
  {
    id: 'mondai-4',
    lesson: 3,
    tabLabel: '問題 4',
    badge: 'Lección 3 • 問題 4',
    title: 'Selección múltiple (問題 4)',
    subtitle: 'Elige la opción correcta dentro de los paréntesis tal como aparece en la página 29.',
    pageRef: 'Pág. 29 • 問題 4',
    modelExample: {
      jp: '( わたし、わたしは、わたしの ) ミラーです。 → わたしは ミラーです。',
      kana: '( わたし、わたしは、わたしの ) ミラーです。 → わたしは ミラーです。',
      romaji: 'Watashi wa Miraa desu.',
      es: 'Yo soy Miller.'
    },
    items: [
      {
        id: 'wb-m4-1',
        lesson: 3,
        sectionId: 'mondai-4',
        itemNumber: '1)',
        promptEs: 'Elige entre これ, この o ここ para completar antes de 「は」.',
        segments: [
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' は ドイツの 車です。', kana: ' は ドイツの くるまです。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['これ', 'この', 'ここ'],
            correctAnswer: 'これ'
          }
        ],
        fullJp: 'これは ドイツの 車です。',
        fullKana: 'これは ドイツの くるまです。',
        fullRomaji: 'Kore wa Doitsu no kuruma desu.',
        fullEs: 'Esto es un coche de Alemania.',
        explanation: 'これ actúa como pronombre de objeto delante de は. この necesita un sustantivo inmediato y ここ indica un lugar.'
      },
      {
        id: 'wb-m4-2',
        lesson: 3,
        sectionId: 'mondai-4',
        itemNumber: '2)',
        promptEs: 'Elige primero el modificador de 「かばん」 y luego la forma posesiva final.',
        segments: [
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' かばんは ', kana: ' かばんは ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            label: 'Antes de かばん',
            options: ['それ', 'その', 'そこ'],
            correctAnswer: 'その'
          },
          {
            id: 'b2',
            label: 'Posesivo antes de です',
            options: ['わたし', 'わたしは', 'わたしの'],
            correctAnswer: 'わたしの'
          }
        ],
        fullJp: 'その かばんは わたしのです。',
        fullKana: 'その かばんは わたしのです。',
        fullRomaji: 'Sono kaban wa watashi no desu.',
        fullEs: 'Ese bolso es mío.',
        explanation: 'Delante del sustantivo かばん se usa その (ese). Al final, わたしの sustituye a わたしのかばん ("el mío").'
      },
      {
        id: 'wb-m4-3',
        lesson: 3,
        sectionId: 'mondai-4',
        itemNumber: '3)',
        promptEs: 'Indica la ubicación de la oficina eligiendo entre あれ, あの o あそこ.',
        segments: [
          { type: 'text', text: '事務所は ', kana: 'じむしょは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' です。', kana: ' です。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['あれ', 'あの', 'あそこ'],
            correctAnswer: 'あそこ'
          }
        ],
        fullJp: '事務所は あそこです。',
        fullKana: 'じむしょは あそこです。',
        fullRomaji: 'Jimusho wa asoko desu.',
        fullEs: 'La oficina está allí.',
        explanation: 'Para ubicar un lugar (事務所) se emplea el demostrativo de lugar あそこ ("allí").'
      },
      {
        id: 'wb-m4-4',
        lesson: 3,
        sectionId: 'mondai-4',
        itemNumber: '4)',
        promptEs: 'Elige el interrogativo adecuado para preguntar dónde está el teléfono.',
        segments: [
          { type: 'text', text: 'すみません。電話は ', kana: 'すみません。でんわは ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ですか。', kana: ' ですか。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['だれ', '何', 'どこ'],
            correctAnswer: 'どこ'
          }
        ],
        fullJp: 'すみません。電話は どこですか。',
        fullKana: 'すみません。でんわは どこですか。',
        fullRomaji: 'Sumimasen. Denwa wa doko desu ka.',
        fullEs: 'Disculpe, ¿dónde está el teléfono?',
        explanation: 'Se pregunta por la ubicación física del teléfono: どこ ("¿dónde?"). だれ es "¿quién?" y 何 es "¿qué?".'
      }
    ]
  },
  {
    id: 'mondai-5',
    lesson: 3,
    tabLabel: '問題 5',
    badge: 'Lección 3 • 問題 5',
    title: 'Completar interrogativos (問題 5)',
    subtitle: 'Lee la respuesta de cada diálogo y deduce el interrogativo correcto para el paréntesis.',
    pageRef: 'Pág. 29 • 問題 5',
    modelExample: {
      jp: 'それは ( 何 ) ですか。……辞書です。',
      kana: 'それは ( なん ) ですか。……じしょです。',
      romaji: 'Sore wa nan desu ka. ... Jisho desu.',
      es: '¿Qué es eso? ... Es un diccionario.'
    },
    items: [
      {
        id: 'wb-m5-1',
        lesson: 3,
        sectionId: 'mondai-5',
        itemNumber: '1)',
        promptEs: 'La respuesta es 「あちらです」 (forma cortés). ¿Qué interrogativo va en el espacio?',
        segments: [
          { type: 'text', text: 'すみません。トイレは ( ', kana: 'すみません。トイレは ( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) ですか。……あちらです。', kana: ' ) ですか。……あちらです。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['どちら', 'どこ', '何階', 'いくら'],
            correctAnswer: 'どちら',
            altAccepted: ['どこ']
          }
        ],
        fullJp: 'すみません。トイレは どちらですか。……あちらです。',
        fullKana: 'すみません。トイレは どちらですか。……あちらです。',
        fullRomaji: 'Sumimasen. Toire wa dochira desu ka. ... Achira desu.',
        fullEs: 'Disculpe, ¿por dónde está el baño? ... Está por allí.',
        explanation: 'Como la respuesta usa la serie cortés あちら, la pregunta correspondiente es どちら (también se entiende どこ).'
      },
      {
        id: 'wb-m5-2',
        lesson: 3,
        sectionId: 'mondai-5',
        itemNumber: '2)',
        promptEs: 'La respuesta indica la sala donde está Miller: 「会議室です」.',
        segments: [
          { type: 'text', text: 'ミラーさんは ( ', kana: 'ミラーさんは ( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) ですか。……会議室です。', kana: ' ) ですか。……かいぎしつです。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['どこ', 'どちら', 'だれ', 'いくら'],
            correctAnswer: 'どこ',
            altAccepted: ['どちら']
          }
        ],
        fullJp: 'ミラーさんは どこですか。……会議室です。',
        fullKana: 'ミラーさんは どこですか。……かいぎしつです。',
        fullRomaji: 'Miraa-san wa doko desu ka. ... Kaigishitsu desu.',
        fullEs: '¿Dónde está el Sr. Miller? ... En la sala de reuniones.',
        explanation: 'Para preguntar en qué lugar se encuentra una persona se usa どこ (o どちら con más cortesía).'
      },
      {
        id: 'wb-m5-3',
        lesson: 3,
        sectionId: 'mondai-5',
        itemNumber: '3)',
        promptEs: 'La respuesta especifica el piso: 「5階です」 (piso 5).',
        segments: [
          { type: 'text', text: 'カメラ売り場は ( ', kana: 'カメラうりばは ( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) ですか。……5階です。', kana: ' ) ですか。……ごかいです。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['何階', 'どこ', '何', 'いくら'],
            correctAnswer: '何階'
          }
        ],
        fullJp: 'カメラ売り場は 何階ですか。……5階です。',
        fullKana: 'カメラうりばは なんがいですか。……ごかいです。',
        fullRomaji: 'Kamera uriba wa nangai desu ka. ... Gokai desu.',
        fullEs: '¿En qué piso está la sección de cámaras? ... En el piso 5.',
        explanation: 'Cuando la respuesta indica un número de piso (5階), el interrogativo específico es 何階 (なんがい).'
      },
      {
        id: 'wb-m5-4',
        lesson: 3,
        sectionId: 'mondai-5',
        itemNumber: '4)',
        promptEs: 'Pregunta cortés por el país: 「お国は ( ) ですか。……ドイツです。」',
        segments: [
          { type: 'text', text: 'お国は ( ', kana: 'おくには ( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) ですか。……ドイツです。', kana: ' ) ですか。……ドイツです。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['どちら', '何', 'いくら', 'だれ'],
            correctAnswer: 'どちら',
            altAccepted: ['どこ']
          }
        ],
        fullJp: 'お国は どちらですか。……ドイツです。',
        fullKana: 'おくには どちらですか。……ドイツです。',
        fullRomaji: 'Okuni wa dochira desu ka. ... Doitsu desu.',
        fullEs: '¿De qué país es usted? ... De Alemania.',
        explanation: 'お国 lleva el prefijo de cortesía お, por lo que combina naturalmente con どちら.'
      },
      {
        id: 'wb-m5-5',
        lesson: 3,
        sectionId: 'mondai-5',
        itemNumber: '5)',
        promptEs: 'La respuesta da el nombre de la empresa: 「パワー電気です」.',
        segments: [
          { type: 'text', text: '会社は ( ', kana: 'かいしゃは ( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) ですか。……パワー電気です。', kana: ' ) ですか。……パワーでんきです。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['どちら', 'どこ', '何', 'いくら'],
            correctAnswer: 'どちら',
            altAccepted: ['どこ']
          }
        ],
        fullJp: '会社は どちらですか。……パワー電気です。',
        fullKana: 'かいしゃは どちらですか。……パワーでんきです。',
        fullRomaji: 'Kaisha wa dochira desu ka. ... Pawaa Denki desu.',
        fullEs: '¿En qué empresa trabaja usted? ... En Power Electric.',
        explanation: 'Para preguntar el nombre de una empresa o escuela se usa どちら o どこ (nunca 何).'
      },
      {
        id: 'wb-m5-6',
        lesson: 3,
        sectionId: 'mondai-5',
        itemNumber: '6)',
        promptEs: 'La respuesta aclara el rubro de la empresa: 「コンピューターの 会社です」.',
        segments: [
          { type: 'text', text: 'パワー電気は ( ', kana: 'パワーでんきは ( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) の 会社ですか。……コンピューターの 会社です。', kana: ' ) の かいしゃですか。……コンピューターの かいしゃです。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['何', 'どこ', 'だれ', 'いくら'],
            correctAnswer: '何'
          }
        ],
        fullJp: 'パワー電気は 何の 会社ですか。……コンピューターの 会社です。',
        fullKana: 'パワーでんきは なんの かいしゃですか。……コンピューターの かいしゃです。',
        fullRomaji: 'Pawaa Denki wa nan no kaisha desu ka. ... Konpyuutaa no kaisha desu.',
        fullEs: '¿De qué es la empresa Power Electric? ... Es una empresa de computadoras.',
        explanation: 'Aquí se pregunta el giro/producto de la compañía: 何の 会社 (なんの かいしゃ = empresa de qué).'
      },
      {
        id: 'wb-m5-7',
        lesson: 3,
        sectionId: 'mondai-5',
        itemNumber: '7)',
        promptEs: 'La respuesta indica el país de origen del vino: 「イタリアの ワインです」.',
        segments: [
          { type: 'text', text: 'これは ( ', kana: 'これは ( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) の ワインですか。……イタリアの ワインです。', kana: ' ) の ワインですか。……イタリアの ワインです。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['どこ', '何', 'だれ', 'いくら'],
            correctAnswer: 'どこ'
          }
        ],
        fullJp: 'これは どこの ワインですか。……イタリアの ワインです。',
        fullKana: 'これは どこの ワインですか。……イタリアの ワインです。',
        fullRomaji: 'Kore wa doko no wain desu ka. ... Itaria no wain desu.',
        fullEs: '¿De dónde es este vino? ... Es vino de Italia.',
        explanation: 'Para preguntar el país de origen de un producto se usa どこの.'
      },
      {
        id: 'wb-m5-8',
        lesson: 3,
        sectionId: 'mondai-5',
        itemNumber: '8)',
        promptEs: 'La respuesta indica el precio: 「2,800円です」.',
        segments: [
          { type: 'text', text: 'この ワインは ( ', kana: 'この ワインは ( ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', text: ' ) ですか。……2,800円です。', kana: ' ) ですか。……にせんはっぴゃくえんです。' }
        ],
        blanks: [
          {
            id: 'b1',
            options: ['いくら', 'どこ', '何階', 'どちら'],
            correctAnswer: 'いくら'
          }
        ],
        fullJp: 'この ワインは いくらですか。……2,800円です。',
        fullKana: 'この ワインは いくらですか。……にせんはっぴゃくえんです。',
        fullRomaji: 'Kono wain wa ikura desu ka. ... Nisen happyaku en desu.',
        fullEs: '¿Cuánto cuesta este vino? ... 2.800 yenes.',
        explanation: 'Para preguntar precios en dinero se utiliza siempre いくら.'
      }
    ]
  }
];
