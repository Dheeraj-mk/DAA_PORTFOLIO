/**
 * Laboratory Topics Data Store
 * ----------------------------
 * Keep all lab content separated from React components here.
 * Placeholders are clearly marked so real C++ source code, dry-run traces,
 * test-case outputs, screenshots, and benchmark measurements can be added
 * without modifying any component files.
 */

export const LAB_TEMPLATE_SECTIONS = [
  { id: 'introduction', number: '01', label: 'Introduction' },
  { id: 'problem-definition', number: '02', label: 'Problem Definition' },
  { id: 'source-code', number: '03', label: 'C++ Source Code' },
  { id: 'dry-run', number: '04', label: 'Dry Run / Execution Trace' },
  { id: 'test-cases', number: '05', label: 'Test Cases' },
  { id: 'sample-io', number: '06', label: 'Sample Input & Output' },
  { id: 'complexity', number: '07', label: 'Time Complexity Analysis' },
  { id: 'performance', number: '08', label: 'Performance Observation' },
  { id: 'comparison', number: '09', label: 'Comparison with Alternative' },
  { id: 'conclusion', number: '10', label: 'Brief Conclusion' },
];

const createLabPlaceholders = (title, slug, subtopics = []) => ({
  introduction: {
    placeholder: `[Placeholder] Add lab introduction for ${title}, summarizing the objective and algorithmic focus of the experiment.`,
    subtopics,
  },
  problemDefinition: {
    statement: `[Placeholder] Define the formal problem statement, input format, constraints, and expected output format for ${title}.`,
    inputSpec: '[Placeholder] Specify input constraints and data types.',
    outputSpec: '[Placeholder] Specify expected output format.',
  },
  cppCode: {
    filename: `${slug.replace(/-/g, '_')}.cpp`,
    isPlaceholder: true,
    externalUrl: '',
    externalLabel: 'View C++ File (GitHub / Google Drive)',
    code: `// [PLACEHOLDER] C++ Source Code for ${title}
// Replace this block with your verified C++ implementation.

#include <iostream>
using namespace std;

int main() {
    // TODO: Implement ${title}
    cout << "${title} - Implementation Pending" << endl;
    return 0;
}`,
  },
  dryRun: {
    note: `[Placeholder] Add step-by-step variable states and intermediate trace values for ${title}.`,
    columns: ['Step', 'Input / State', 'Action Performed', 'Intermediate Output'],
    rows: [
      ['1', '[Placeholder: Initial state]', '[Placeholder: Initialization]', '[Pending]'],
      ['2', '[Placeholder: Iteration / Recursion]', '[Placeholder: Core operation]', '[Pending]'],
      ['3', '[Placeholder: Final state]', '[Placeholder: Termination]', '[Pending]'],
    ],
  },
  testCases: [
    {
      id: 'TC-01',
      category: 'Normal',
      description: 'Standard valid input case',
      input: '[Placeholder: Normal input]',
      expected: '[Placeholder: Expected output]',
      actual: 'Not executed yet',
      status: 'Pending',
    },
    {
      id: 'TC-02',
      category: 'Boundary',
      description: 'Minimum / maximum size boundary input',
      input: '[Placeholder: Boundary input]',
      expected: '[Placeholder: Expected boundary behavior]',
      actual: 'Not executed yet',
      status: 'Pending',
    },
    {
      id: 'TC-03',
      category: 'Special',
      description: 'Edge or degenerate case (e.g., empty, duplicate, or disconnected)',
      input: '[Placeholder: Special input]',
      expected: '[Placeholder: Expected edge handling]',
      actual: 'Not executed yet',
      status: 'Pending',
    },
  ],
  sampleIO: [
    {
      caseLabel: 'Sample Test Case 1 (Normal)',
      input: '[Placeholder: Sample input 1]',
      output: '[Placeholder: Observed program output 1]',
    },
    {
      caseLabel: 'Sample Test Case 2 (Boundary)',
      input: '[Placeholder: Sample input 2]',
      output: '[Placeholder: Observed program output 2]',
    },
    {
      caseLabel: 'Sample Test Case 3 (Special)',
      input: '[Placeholder: Sample input 3]',
      output: '[Placeholder: Observed program output 3]',
    },
  ],
  screenshots: [
    {
      id: 'shot-1',
      title: 'Execution Output — Test Case 1',
      caption: `[Placeholder] Attach terminal/IDE screenshot for ${title} (Normal Case).`,
      src: '',
      expectedPath: `/screenshots/${slug}-case-1.png`,
    },
    {
      id: 'shot-2',
      title: 'Execution Output — Test Case 2',
      caption: `[Placeholder] Attach terminal/IDE screenshot for ${title} (Boundary/Special Case).`,
      src: '',
      expectedPath: `/screenshots/${slug}-case-2.png`,
    },
  ],
  complexity: {
    best: 'To be analyzed',
    average: 'To be analyzed',
    worst: 'To be analyzed',
    space: 'To be analyzed',
    notes: `[Placeholder] Document best, average, and worst-case time complexity along with auxiliary space complexity for ${title}.`,
  },
  performance: {
    unit: 'ms',
    note: '[Placeholder] Record actual measured running times across increasing input sizes. Do not populate until benchmarks are run.',
    columns: ['Trial', 'Input Size (n)', 'Measured Time (ms)', 'Remarks'],
    rows: [
      ['1', 'TBD', 'Not measured', 'Awaiting benchmark run'],
      ['2', 'TBD', 'Not measured', 'Awaiting benchmark run'],
      ['3', 'TBD', 'Not measured', 'Awaiting benchmark run'],
      ['4', 'TBD', 'Not measured', 'Awaiting benchmark run'],
    ],
    // Add numeric { inputSize: number, timeMs: number } points after running benchmarks
    graphPoints: [],
  },
  comparison: {
    alternativeName: '[Placeholder: Alternative Algorithm / Approach]',
    note: `[Placeholder] Compare ${title} against an alternative approach across time, space, and practical trade-offs.`,
    columns: ['Criterion', title, 'Alternative Approach'],
    rows: [
      ['Time Complexity', '[To be added]', '[To be added]'],
      ['Space Complexity', '[To be added]', '[To be added]'],
      ['Implementation Effort', '[To be added]', '[To be added]'],
      ['Best Suited For', '[To be added]', '[To be added]'],
    ],
  },
  conclusion: {
    placeholder: `[Placeholder] Summarize key takeaways, implementation insights, and observed behavior for ${title}.`,
  },
});

export const labTopics = [
  {
    id: 1,
    number: '01',
    slug: 'strassens-matrix-multiplication',
    title: "Strassen's Matrix Multiplication",
    shortTitle: "Strassen's Matrix",
    category: 'Divide & Conquer',
    summary:
      'C++ implementation and empirical study of sub-cubic matrix multiplication using seven recursive products.',
    subtopics: [],
    sections: createLabPlaceholders(
      "Strassen's Matrix Multiplication",
      'strassens-matrix-multiplication'
    ),
  },
  {
    id: 2,
    number: '02',
    slug: 'generating-combinatorial-objects',
    title: 'Generating Combinatorial Objects',
    shortTitle: 'Combinatorial Objects',
    category: 'Combinatorial Generation',
    summary:
      'Recursive and iterative C++ programs to generate permutations, combinations, and subsets.',
    subtopics: ['Permutations', 'Combinations', 'Subsets'],
    sections: createLabPlaceholders(
      'Generating Combinatorial Objects',
      'generating-combinatorial-objects',
      ['Permutations', 'Combinations', 'Subsets']
    ),
  },
  {
    id: 3,
    number: '03',
    slug: 'topological-sorting-dfs',
    title: 'Topological Sorting using DFS',
    shortTitle: 'Topological Sort (DFS)',
    category: 'Graph Algorithms',
    summary:
      'Depth-First Search based topological ordering of Directed Acyclic Graphs with cycle detection.',
    subtopics: [],
    sections: createLabPlaceholders(
      'Topological Sorting using DFS',
      'topological-sorting-dfs'
    ),
  },
  {
    id: 4,
    number: '04',
    slug: 'skip-lists',
    title: 'Skip Lists',
    shortTitle: 'Skip Lists',
    category: 'Probabilistic Data Structure',
    summary:
      'Randomized multi-level linked list supporting search, insertion, and deletion operations in C++.',
    subtopics: [],
    sections: createLabPlaceholders('Skip Lists', 'skip-lists'),
  },
  {
    id: 5,
    number: '05',
    slug: 'boyer-moore-pattern-matching',
    title: 'Boyer–Moore Pattern Matching',
    shortTitle: 'Boyer–Moore Matching',
    category: 'String Algorithms',
    summary:
      'Right-to-left pattern matching implementation utilizing bad-character and good-suffix shift tables.',
    subtopics: [],
    sections: createLabPlaceholders(
      'Boyer–Moore Pattern Matching',
      'boyer-moore-pattern-matching'
    ),
  },
  {
    id: 6,
    number: '06',
    slug: 'tsp-branch-and-bound',
    title: 'Travelling Salesperson Problem using Branch and Bound',
    shortTitle: 'TSP (Branch & Bound)',
    category: 'State-Space Search',
    summary:
      'Exact TSP solver using cost-matrix reduction lower bounds and priority-based branch pruning.',
    subtopics: [],
    sections: createLabPlaceholders(
      'Travelling Salesperson Problem using Branch and Bound',
      'tsp-branch-and-bound'
    ),
  },
];

export function getLabTopicBySlug(slug) {
  return labTopics.find((topic) => topic.slug === slug);
}
