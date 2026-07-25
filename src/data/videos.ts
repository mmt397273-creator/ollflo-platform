export type VideoPrompt = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  prompt: string;
};

export const VIDEO_CATEGORIES = ["Todos", "Favoritos"] as const;

const img = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=900&q=80`;

export const VIDEO_PROMPTS: VideoPrompt[] = [
  {
    id: "v1",
    name: "Mirror Selfie",
    category: "Movimento",
    description: "Mirror selfie autêntica em espelho de corpo inteiro, com celular na mão e leve balanço natural.",
    image: img("photo-1483985988355-763728e1935b"),
    prompt: "Ultra-realistic vertical 9:16 video of the subject taking a mirror selfie in a full-body mirror, phone in hand, subtle natural body sway, soft ambient lighting, shallow depth of field, cinematic film grain, iPhone-style capture aesthetic, smooth breathing motion, 24fps.",
  },
  {
    id: "v2",
    name: "Luxury Mirror Selfie",
    category: "Movimento",
    description: "Selfie em espelho dentro de ambiente de luxo — hotel 5 estrelas, mármore, iluminação premium.",
    image: img("photo-1618773928121-c32242e63f39"),
    prompt: "Ultra-realistic vertical 9:16 luxury mirror selfie video, subject in a marble hotel bathroom or penthouse, soft golden accent lighting, high-end fashion styling, phone raised elegantly, subtle head tilt and confident pose, cinematic color grade, editorial tone, 24fps.",
  },
  {
    id: "v3",
    name: "Mirror Elegance",
    category: "Movimento",
    description: "Movimento elegante em frente ao espelho, leve rotação do corpo revelando o outfit.",
    image: img("photo-1524504388940-b1c1722653e1"),
    prompt: "Ultra-realistic vertical 9:16 video: subject stands in front of a mirror and performs a slow elegant body rotation to showcase the outfit, cinematic side lighting, sharp fabric detail, smooth natural motion, editorial fashion vibe, 24fps.",
  },
  {
    id: "v4",
    name: "Girando Parcialmente o Corpo",
    category: "Movimento",
    description: "Personagem gira parcialmente o tronco em direção à câmera, revelando expressão e produto.",
    image: img("photo-1573496359142-b8d87734a5a2"),
    prompt: "Ultra-realistic vertical 9:16 video where the subject slowly turns the upper body toward the camera, natural weight shift, subtle smile emerging, product held near the chest, soft key light and rim light, shallow depth of field, cinematic 24fps.",
  },
  {
    id: "v5",
    name: "Simulando Início de Gravação",
    category: "Movimento",
    description: "Personagem simula ligar a câmera, ajustar o enquadramento e começar a gravar — autêntico UGC.",
    image: img("photo-1607083206968-13611e3d76db"),
    prompt: "Ultra-realistic vertical 9:16 UGC-style video: subject reaches toward the camera as if pressing record, adjusts the framing, looks briefly off-camera, then settles into eye contact and begins to speak naturally, handheld feel, warm natural light, authentic tone, 24fps.",
  },
];
