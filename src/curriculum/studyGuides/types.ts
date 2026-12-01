export interface StudySection {
  heading: string;
  explanation: string;
  keyIdea?: string;
  formula?: string;
  codeSnippet?: string;
}

export interface StudyWorkedExample {
  id: string;
  title: string;
  problem: string;
  solution: string;
}

export interface StudyPracticeExercise {
  id: string;
  difficulty: 'Foundation' | 'Standard' | 'Exam';
  prompt: string;
  hint: string;
  answer: string;
}

export interface TopicStudyGuide {
  topicId: string;
  overview: string;
  sections: StudySection[];
  commonMistakes: string[];
  workedExamples: StudyWorkedExample[];
  practiceQuestions: StudyPracticeExercise[];
  quickRecap: string[];
}
