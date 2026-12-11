/**
 * Theory Topics Data Store
 * ------------------------
 * Keep all educational content separated from React components here.
 * To populate a topic later, replace the placeholder strings/arrays
 * inside `sections` for that topic while keeping the same object shape.
 */

export const TOPIC_TEMPLATE_SECTIONS = [
  { id: 'introduction', number: '01', label: 'Introduction' },
  { id: 'description', number: '02', label: 'Description of the Topic' },
  { id: 'examples', number: '03', label: 'Examples (Minimum Three)' },
  { id: 'algorithm', number: '04', label: 'Algorithm & Pseudocode' },
  { id: 'complexity', number: '05', label: 'Time Complexity Analysis' },
  { id: 'applications', number: '06', label: 'Applications' },
];

const createPlaceholderSections = (topicTitle, subtopics = []) => ({
  introduction: {
    placeholder: `Add an introductory overview of ${topicTitle}, covering core motivation and problem context.`,
    subtopics,
  },
  description: {
    placeholder: `Add a detailed technical explanation of ${topicTitle}, key definitions, properties, and working principles.`,
  },
  examples: [
    {
      label: 'Example 1',
      placeholder: `Add worked example 1 for ${topicTitle} (input, step-by-step trace, and output).`,
    },
    {
      label: 'Example 2',
      placeholder: `Add worked example 2 for ${topicTitle} (another case or edge scenario).`,
    },
    {
      label: 'Example 3',
      placeholder: `Add worked example 3 for ${topicTitle} (comparison or larger problem instance).`,
    },
  ],
  algorithm: {
    applicable: true,
    placeholder: `Add formal algorithm steps and pseudocode for ${topicTitle}.`,
    pseudocodePlaceholder: `// Pseudocode placeholder for ${topicTitle}\n// Add step-by-step algorithm notation here.`,
  },
  complexity: {
    applicable: true,
    best: 'To be added',
    average: 'To be added',
    worst: 'To be added',
    space: 'To be added',
    placeholder: `Add recurrence relations, asymptotic derivation, and space-time trade-off notes for ${topicTitle}.`,
  },
  applications: [
    `Application 1 for ${topicTitle} (placeholder)`,
    `Application 2 for ${topicTitle} (placeholder)`,
    `Application 3 for ${topicTitle} (placeholder)`,
  ],
});

export const theoryTopics = [
  {
    id: 1,
    number: '01',
    slug: 'master-theorem',
    title: 'Master Theorem',
    shortTitle: 'Master Theorem',
    category: 'Asymptotic Analysis',
    summary:
      'Framework for determining asymptotic bounds of divide-and-conquer recurrence relations.',
    subtopics: [],
    sections: {
      introduction: {
        paragraphs: [
          'Divide-and-Conquer algorithms solve a problem of size n by dividing it into a smaller subproblems, each of size n / b, solving those subproblems recursively, and combining their results in f(n) time. The total running time of such an algorithm is naturally expressed as a recurrence relation:',
        ],
        formula: 'T(n) = a · T(n / b) + f(n),   where a ≥ 1, b > 1',
        highlights: [
          'a ≥ 1: Number of recursive subproblems generated at each step.',
          'b > 1: Factor by which the input size shrinks per level (subproblem size is n / b).',
          'f(n): Non-recursive cost of dividing the problem and combining subproblem results.',
          'Base case: T(n) = Θ(1) for sufficiently small constant input sizes.',
        ],
        paragraphsAfter: [
          'Without the Master Theorem, analyzing recurrences requires expanding a recursion tree or guessing an asymptotic bound and proving it by mathematical induction (substitution method). The Master Theorem provides a direct "cookbook" method to obtain tight Θ-bounds for most divide-and-conquer recurrences encountered in third-semester Design and Analysis of Algorithms.',
        ],
      },
      description: {
        paragraphs: [
          'The Master Theorem determines the asymptotic growth of T(n) by comparing the non-recursive work f(n) at the root against the watershed function n^(log_b a), which represents the number of leaves in the recursion tree (and therefore the total cost at the base level).',
        ],
        cases: [
          {
            label: 'Case 1 — Leaf-Heavy (Subproblems Dominate)',
            condition: 'f(n) = O(n^(log_b a − ε)) for some constant ε > 0',
            result: 'T(n) = Θ(n^(log_b a))',
            explanation:
              'f(n) grows polynomially slower than n^(log_b a) (by at least a factor of n^ε). Cost increases geometrically down the recursion tree, so almost all work occurs at the leaves.',
          },
          {
            label: 'Case 2 — Balanced Work Across All Levels',
            condition:
              'f(n) = Θ(n^(log_b a) · log^k n) for some constant k ≥ 0 (standard form: k = 0)',
            result: 'T(n) = Θ(n^(log_b a) · log^(k + 1) n)',
            explanation:
              'f(n) grows at essentially the same rate as n^(log_b a) (up to logarithmic factors). Every level of the recursion tree contributes roughly equal work, and multiplying across Θ(log_b n) levels adds one factor of log n.',
          },
          {
            label: 'Case 3 — Root-Heavy (Combine Cost Dominates)',
            condition:
              'f(n) = Ω(n^(log_b a + ε)) for some ε > 0, AND regularity condition a · f(n / b) ≤ c · f(n) for some constant c < 1 and sufficiently large n',
            result: 'T(n) = Θ(f(n))',
            explanation:
              'f(n) grows polynomially faster than n^(log_b a) and decreases geometrically down the recursion tree. Total running time is dominated by the top-level work f(n).',
          },
        ],
        limitationsTitle: 'When the Master Theorem Does Not Apply',
        limitations: [
          'Non-polynomial gap between f(n) and n^(log_b a): For T(n) = 2 T(n / 2) + n / log n, f(n) is smaller than n^1, but not by a polynomial factor n^ε. Neither Case 1 nor Case 2 holds.',
          'Regularity condition failure in Case 3: If f(n) oscillates or a · f(n / b) ≤ c · f(n) fails for all c < 1, Case 3 cannot be applied.',
          'Invalid parameters: If a is not a constant (e.g., 2^n), a < 1, b ≤ 1, or f(n) is not asymptotically positive, use recursion trees or the Akra–Bazzi / substitution method instead.',
        ],
      },
      examples: [
        {
          label: 'Example 1 (Case 1)',
          title: 'T(n) = 8 T(n / 2) + n²',
          recurrence: 'T(n) = 8 T(n / 2) + n²',
          steps: [
            'Identify parameters: a = 8, b = 2, and f(n) = n².',
            'Compute critical polynomial: n^(log_b a) = n^(log_2 8) = n³.',
            'Compare f(n) with n³: f(n) = n² = O(n^(3 − 1)), which satisfies Case 1 with ε = 1 > 0.',
            'Since the polynomial gap holds, leaf cost dominates.',
          ],
          result: 'T(n) = Θ(n³)',
        },
        {
          label: 'Example 2 (Case 2, k = 0)',
          title: 'T(n) = 2 T(n / 2) + n  (Merge Sort)',
          recurrence: 'T(n) = 2 T(n / 2) + n',
          steps: [
            'Identify parameters: a = 2, b = 2, and f(n) = n.',
            'Compute critical polynomial: n^(log_b a) = n^(log_2 2) = n¹ = n.',
            'Compare f(n) with n: f(n) = Θ(n · log⁰ n), which matches Case 2 with k = 0.',
            'Multiply by log^(0 + 1) n = log n across the recursion depth.',
          ],
          result: 'T(n) = Θ(n log n)',
        },
        {
          label: 'Example 3 (Case 2, k = 0)',
          title: 'T(n) = T(n / 2) + 1  (Binary Search)',
          recurrence: 'T(n) = T(n / 2) + c',
          steps: [
            'Identify parameters: a = 1, b = 2, and f(n) = c = Θ(1).',
            'Compute critical polynomial: n^(log_b a) = n^(log_2 1) = n⁰ = 1.',
            'Compare f(n) with 1: f(n) = Θ(n⁰ · log⁰ n), matching Case 2 with k = 0.',
            'Total work across log_2 n levels yields a logarithmic bound.',
          ],
          result: 'T(n) = Θ(log n)',
        },
        {
          label: 'Example 4 (Case 3 + Regularity)',
          title: 'T(n) = 3 T(n / 4) + n log n',
          recurrence: 'T(n) = 3 T(n / 4) + n log n',
          steps: [
            'Identify parameters: a = 3, b = 4, and f(n) = n log n.',
            'Compute critical polynomial: n^(log_4 3) ≈ n^(0.7925).',
            'Compare f(n) with n^(0.7925): n log n = Ω(n^(0.7925 + ε)) for ε = 0.2 > 0.',
            'Verify regularity: a · f(n / b) = 3 · (n / 4) log(n / 4) ≤ (3 / 4) n log n = c · f(n) for c = 3 / 4 < 1 and n ≥ 4.',
          ],
          result: 'T(n) = Θ(n log n)',
        },
      ],
      algorithm: {
        applicable: true,
        content:
          'Although Master Theorem is an analytical theorem rather than a runtime program, applying it follows a deterministic four-step decision procedure for any recurrence of the form T(n) = a T(n / b) + f(n).',
        pseudocode: `ALGORITHM SolveRecurrenceByMasterTheorem(a, b, f(n))
// Precondition: a >= 1, b > 1, and f(n) is asymptotically positive

1. Compute critical exponent:
       c_crit <- log_b(a)
       criticalFunc <- n ^ c_crit

2. Compare f(n) asymptotically against criticalFunc:
   a) IF f(n) = O(n ^ (c_crit - epsilon)) for some constant epsilon > 0 THEN
          RETURN Theta(n ^ c_crit)                         // Case 1

   b) ELSE IF f(n) = Theta((n ^ c_crit) * (log n)^k) for some constant k >= 0 THEN
          RETURN Theta((n ^ c_crit) * (log n)^(k + 1))     // Case 2

   c) ELSE IF f(n) = Omega(n ^ (c_crit + epsilon)) for some constant epsilon > 0 THEN
          IF there exists c < 1 and n_0 such that a * f(n / b) <= c * f(n) for all n >= n_0 THEN
              RETURN Theta(f(n))                           // Case 3
          ELSE
              RETURN "Master Theorem Inapplicable (Regularity Fails)"
      ELSE
          RETURN "Master Theorem Inapplicable (Non-Polynomial Gap)"`,
      },
      complexity: {
        applicable: true,
        best: 'Case 1: Θ(n^(log_b a))',
        average: 'Case 2: Θ(n^(log_b a) log^(k+1) n)',
        worst: 'Case 3: Θ(f(n))',
        space: 'Recursion depth O(log_b n)',
        notes:
          'Time Complexity Interpretation: A recursion tree for T(n) = a T(n / b) + f(n) has height h = log_b n and L = a^(log_b n) = n^(log_b a) leaves. At level i (0 ≤ i < log_b n), there are a^i subproblems each costing f(n / b^i), so total cost is T(n) = Θ(n^(log_b a)) + Σ_{i=0}^{log_b n - 1} a^i f(n / b^i). In Case 1, the geometric series grows toward the leaves, so the Θ(n^(log_b a)) leaf cost dominates. In Case 2, every level contributes roughly equal work Θ(n^(log_b a) log^k n), producing an extra log n factor upon summing across levels. In Case 3, the series shrinks geometrically downward, so the root cost f(n) dominates the entire sum.',
      },
      applications: [
        'Binary Search — T(n) = T(n / 2) + Θ(1): Case 2 (a = 1, b = 2, k = 0) gives Θ(log n).',
        'Merge Sort — T(n) = 2 T(n / 2) + Θ(n): Case 2 (a = 2, b = 2, k = 0) gives Θ(n log n).',
        "Strassen's Matrix Multiplication — T(n) = 7 T(n / 2) + Θ(n²): Case 1 (log_2 7 ≈ 2.807 > 2) gives Θ(n^(log_2 7)) ≈ Θ(n^2.807).",
        'Karatsuba Integer Multiplication — T(n) = 3 T(n / 2) + Θ(n): Case 1 (log_2 3 ≈ 1.585 > 1) gives Θ(n^(log_2 3)) ≈ Θ(n^1.585).',
        'Closest Pair of Points (2D) — T(n) = 2 T(n / 2) + Θ(n): Case 2 gives Θ(n log n).',
      ],
      references: [
        {
          title: 'Introduction to Algorithms (3rd / 4th ed.), Chapter 4: Divide-and-Conquer',
          authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
          note: 'Formal statement of the Master Theorem, recursion-tree intuition, and proof of all three cases (Section 4.5).',
        },
        {
          title: 'Introduction to the Design and Analysis of Algorithms (3rd ed.), Chapter 5 & Appendix B',
          authors: 'Anany Levitin',
          note: 'Master Theorem formulation for Divide-and-Conquer algorithms including Merge Sort and Strassen’s algorithm.',
        },
        {
          title: 'Fundamentals of Computer Algorithms, Chapter 3: Divide and Conquer',
          authors: 'Ellis Horowitz, Sartaj Sahni, Sanguthevar Rajasekaran',
          note: 'Recurrence analysis techniques for recursive searching, sorting, and matrix multiplication.',
        },
      ],
    },
  },
  {
    id: 2,
    number: '02',
    slug: 'strassens-matrix-multiplication',
    title: "Strassen's Matrix Multiplication",
    shortTitle: "Strassen's Matrix",
    category: 'Divide & Conquer',
    summary:
      'Sub-cubic matrix multiplication algorithm reducing recursive subproblem multiplications from eight to seven.',
    subtopics: [],
    sections: createPlaceholderSections("Strassen's Matrix Multiplication"),
  },
  {
    id: 3,
    number: '03',
    slug: 'generating-combinatorial-objects',
    title: 'Generating Combinatorial Objects',
    shortTitle: 'Combinatorial Objects',
    category: 'Combinatorial Generation',
    summary:
      'Systematic generation of permutations, combinations, and subsets in algorithmic problem solving.',
    subtopics: ['Permutations', 'Combinations', 'Subsets'],
    sections: createPlaceholderSections('Generating Combinatorial Objects', [
      'Permutations',
      'Combinations',
      'Subsets',
    ]),
  },
  {
    id: 4,
    number: '04',
    slug: 'topological-sorting-dfs',
    title: 'Topological Sorting using DFS',
    shortTitle: 'Topological Sort (DFS)',
    category: 'Graph Algorithms',
    summary:
      'Linear ordering of vertices in a directed acyclic graph using Depth-First Search finish times.',
    subtopics: [],
    sections: createPlaceholderSections('Topological Sorting using DFS'),
  },
  {
    id: 5,
    number: '05',
    slug: 'skip-lists',
    title: 'Skip Lists',
    shortTitle: 'Skip Lists',
    category: 'Probabilistic Data Structure',
    summary:
      'Multi-level linked structure enabling fast expected logarithmic search, insertion, and deletion.',
    subtopics: [],
    sections: createPlaceholderSections('Skip Lists'),
  },
  {
    id: 6,
    number: '06',
    slug: 'boyer-moore-pattern-matching',
    title: 'Boyer–Moore Pattern Matching',
    shortTitle: 'Boyer–Moore Matching',
    category: 'String Algorithms',
    summary:
      'Efficient string-searching algorithm using bad-character and good-suffix shift heuristics.',
    subtopics: [],
    sections: createPlaceholderSections('Boyer–Moore Pattern Matching'),
  },
  {
    id: 7,
    number: '07',
    slug: 'tsp-branch-and-bound',
    title: 'Travelling Salesperson Problem using Branch and Bound',
    shortTitle: 'TSP (Branch & Bound)',
    category: 'State-Space Search',
    summary:
      'Optimal tour computation using lower-bound cost matrices and state-space tree pruning.',
    subtopics: [],
    sections: createPlaceholderSections(
      'Travelling Salesperson Problem using Branch and Bound'
    ),
  },
];

export function getTheoryTopicBySlug(slug) {
  return theoryTopics.find((topic) => topic.slug === slug);
}
