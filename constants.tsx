
import { DayData, RankingUser, UserClass, AthleteRank } from './types';

export const MOTIVATIONAL_PHRASES = [
  "Disciplina hoje ou arrependimento amanhã.",
  "Você não precisa de motivação. Precisa de compromisso.",
  "30 dias de foco ou mais um ano igual.",
  "Sua mente vai desistir 1000 vezes antes do seu corpo.",
  "A dor é temporária, o orgulho é para sempre.",
  "Não pare quando estiver cansado, pare quando terminar.",
  "Vença a si mesmo e vencerá o mundo.",
  "O suor de hoje é a glória de amanhã."
];

export const FASTING_MOTIVATION = [
  "Fome passa. Resultado fica.",
  "Seu corpo obedece quem manda. Você é o mestre.",
  "Disciplina não negocia com o estômago.",
  "Você não precisa comer agora, precisa continuar o plano.",
  "Mais um jejum registrado. Constância vence o talento.",
  "O ronco do estômago é o som da gordura morrendo.",
  "Autodomínio é a maior vitória que um homem pode ter.",
  "A autofagia é o seu corpo se renovando. Aguente firme."
];

export const WATER_MOTIVATION_PHRASES = [
  "Beba água agora. Seu metabolismo precisa desse combustível para queimar gordura.",
  "Água é a faxina interna das suas células. Não deixe seu corpo sujo por dentro.",
  "Cérebro hidratado toma decisões melhores. Mantenha o foco no plano.",
  "Sente fome? Pode ser sede. Beba 300ml de água e domine seus impulsos.",
  "Sua pele e seus músculos agradecem a hidratação. Beba para a performance.",
  "A água acelera a recuperação muscular. Não negligencie o básico.",
  "Cada gole é um passo a mais para a sua versão de elite. Hidrate-se.",
  "O Intensivão exige 100%. Sem água, seu corpo opera em modo de falha.",
  "Desintoxique agora. A água é o solvente natural do seu progresso.",
  "Lembre-se: o suor é a gordura chorando. Beba água para repor a batalha."
];

export const ATHLETE_RANK_CONFIG = {
  [AthleteRank.RECRUTA]: { minKm: 0, name: 'Recruta', phrase: 'O início de uma jornada épica.' },
  [AthleteRank.INICIANTE]: { minKm: 10, name: 'Atleta Iniciante', phrase: 'Você não apenas caminhou. Você avançou mais uma etapa.' },
  [AthleteRank.BRONZE]: { minKm: 20, name: 'Atleta Bronze', phrase: 'A resistência está sendo forjada no asfalto.' },
  [AthleteRank.PRATA]: { minKm: 30, name: 'Atleta Prata', phrase: 'Sua constância é admirável. Continue acelerando.' },
  [AthleteRank.OURO]: { minKm: 40, name: 'Atleta Ouro', phrase: 'O asfalto se curva diante da sua determinação.' },
  [AthleteRank.LENDARIO]: { minKm: 50, name: 'Atleta Lendário', phrase: 'Você alcançou o topo da performance humana.' }
};

export const MOCK_RANKING_DATA: RankingUser[] = [
  { id: '1', name: 'Rodrigo "Elite"', class: UserClass.A, streak: 32, completedDays: 32, elite: true },
  { id: '2', name: 'Carla Dias', class: UserClass.A, streak: 30, completedDays: 30, elite: true },
  { id: '3', name: 'Victor Hugo', class: UserClass.B, streak: 21, completedDays: 21, elite: false },
  { id: '4', name: 'Mariana P.', class: UserClass.B, streak: 18, completedDays: 18, elite: false },
  { id: '5', name: 'Felipe Costa', class: UserClass.B, streak: 15, completedDays: 15, elite: false },
  { id: '6', name: 'Ana Souza', class: UserClass.C, streak: 12, completedDays: 12, elite: false },
  { id: '7', name: 'Gustavo M.', class: UserClass.C, streak: 9, completedDays: 9, elite: false },
  { id: '8', name: 'Luiza Lima', class: UserClass.C, streak: 7, completedDays: 7, elite: false },
  { id: '9', name: 'Paulo Silva', class: UserClass.D, streak: 4, completedDays: 4, elite: false },
  { id: '10', name: 'Bruno R.', class: UserClass.D, streak: 2, completedDays: 2, elite: false },
];

export const MOCK_CHALLENGE_DATA: DayData[] = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  objective: i < 7 ? "Adaptação Metabólica" : i < 14 ? "Queima Acelerada" : i < 21 ? "Intensificação de Fibras" : "Definição Máxima",
  waterTarget: 3.5,
  checklist: ["Treino concluído", "Refeições seguidas à risca", "Jejum 16h respeitado", "Zero açúcar", "Banho gelado"],
  workout: [
    { 
      name: "Agachamento", 
      sets: "4", 
      reps: "15", 
      rest: "45s", 
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-doing-squats-in-a-gym-23136-large.mp4",
      tips: "Mantenha o peito aberto e os joelhos alinhados com as pontas dos pés."
    },
    { 
      name: "Flexão de Braço", 
      sets: "4", 
      reps: "12", 
      rest: "45s",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-young-man-doing-push-ups-in-the-gym-23130-large.mp4",
      tips: "Mantenha o core firme e não deixe o quadril cair."
    },
    { 
      name: "Burpees", 
      sets: "3", 
      reps: "20", 
      rest: "60s",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-athlete-doing-burpees-in-the-gym-23126-large.mp4",
      tips: "Salte com explosão e mantenha a cadência constante."
    },
    { 
      name: "Prancha", 
      sets: "3", 
      reps: "60s", 
      rest: "30s",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-holding-a-plank-position-in-the-gym-23129-large.mp4",
      tips: "Alinhe cabeça, tronco e quadril. Respire fundo."
    }
  ],
  diet: [
    { type: "Quebra de Jejum", description: "Proteína + Gordura Boa", items: ["3 Ovos mexidos", "Meio abacate", "Café preto"] },
    { type: "Almoço", description: "Proteína Magra + Vegetais", items: ["150g Frango grelhado", "Brócolis à vontade", "Salada verde"] },
    { type: "Jantar", description: "Low Carb", items: ["120g Peixe ou Patinho", "Espinafre no vapor"] }
  ]
}));
