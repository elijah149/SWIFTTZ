export type BuiltinProps = {
  /** Report that the learner reached one of the simulator's goals. */
  onGoal: (id: string) => void;
};

export type Goal = { id: string; label: readonly [sw: string, en: string] };
