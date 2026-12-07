export interface RiddleItem {
  id: number;
  question: string;
  hintLabel: string;
  imageUri: string;
  acceptedAnswers: string[];
  timeLimitSeconds: number;
}

export const RIDDLES: RiddleItem[] = [
  {
    id: 1,
    question: 'Mam zęby, ale nikogo nie gryzę. Co to jest?',
    hintLabel: 'Podpowiedź: znajdziesz mnie w łazience lub szufladzie',
    imageUri: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800',
    acceptedAnswers: ['grzebien', 'grzebień', 'pila', 'piła'],
    timeLimitSeconds: 20,
  },
  {
    id: 2,
    question: 'Im więcej mnie wyjmujesz, tym większy się staję. Czym jestem?',
    hintLabel: 'Podpowiedź: potrafię powstać w ziemi albo w materiale',
    imageUri: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800',
    acceptedAnswers: ['dziura', 'dol', 'dół'],
    timeLimitSeconds: 20,
  },
  {
    id: 3,
    question: 'Biegnę bez nóg, szumię bez ust i nigdy się nie zatrzymuję. Kto ja jestem?',
    hintLabel: 'Podpowiedź: płynę przez doliny i miasta',
    imageUri: 'https://images.unsplash.com/photo-1438449805896-28a666819a20?w=800',
    acceptedAnswers: ['rzeka', 'woda'],
    timeLimitSeconds: 20,
  },
];