export default function handler(req, res) {
  return res.status(200).json({
    arks: [
      { id: 'career_ark_1', title: 'Career Clarity ARK', progress: 0.12, theme: 'teal' },
      { id: 'learning_ark_1', title: 'Learning Discipline ARK', progress: 0.37, theme: 'violet' },
    ],
  });
}
