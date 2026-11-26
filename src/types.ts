export interface TestCase {
  id: number;
  input: string;
  expectedOutput: string;
}

export interface Question {
  id: number;
  title: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  testCases: TestCase[];
  explanation: string;
}

export interface TestCaseResult {
  testCaseId: number;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  stderr?: string;
}
