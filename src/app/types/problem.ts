// One row of ProblemSolutionList: a visitor's problem, the fix, and an
// optional link to the service page that covers it.
export interface ProblemItem {
  problem: string
  solution: string
  href?: string
  linkLabel?: string
}
