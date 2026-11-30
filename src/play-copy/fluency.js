/** Playability overlays for this chapter. */
export const COPY_FLUENCY = {
  and3: {
    briefing:
      "Make Y true only when every input A, B, and C is high. You have two 2-input AND gates — no 3-input part. Drop the first AND, wire two of the inputs into it, then AND that result with the leftover input and route it to Y.",
    hints: [
      {
        title: "What AND-of-three means",
        body: "Y is 1 only when A, B, and C are all 1. Any single 0 forces Y to 0.",
      },
      {
        title: "Chain two ANDs",
        body: "First compute a pairwise AND (for example A∧B). Feed that intermediate into a second AND with C to finish A∧B∧C.",
      },
      {
        title: "Build order",
        body: "Place AND #1, connect two inputs. Place AND #2, wire the first AND's output plus the third input into it, then connect to Y.",
      },
    ],
  },
  or3: {
    briefing:
      "Make Y true if any of A, B, or C is high. You only have 2-input OR gates, so OR two inputs first, then OR that result with the third and drive Y.",
    hints: [
      {
        title: "What OR-of-three means",
        body: "Y is 1 whenever at least one of A, B, or C is 1. It is 0 only when all three are 0.",
      },
      {
        title: "Chain two ORs",
        body: "Compute a pairwise OR first (for example A∨B). Feed that into a second OR with C to get A∨B∨C.",
      },
      {
        title: "Build order",
        body: "Place OR #1 on two inputs. Place OR #2 on that intermediate plus the remaining input, then wire to Y.",
      },
    ],
  },
  and4: {
    briefing:
      "Y should be high only when A, B, C, and D are all high. Build a 4-input AND from three 2-input ANDs — pair inputs into two ANDs, then AND those two results together for Y.",
    hints: [
      {
        title: "Four-way AND",
        body: "All four inputs must be 1 for Y to be 1. Think of it as (A∧B)∧(C∧D).",
      },
      {
        title: "Tree, not a long chain",
        body: "Use two ANDs as leaves to combine pairs, then a third AND that merges the two intermediate outputs.",
      },
      {
        title: "Build order",
        body: "AND A with B, AND C with D, then AND those two wires into the third gate and send it to Y.",
      },
    ],
  },
  or4: {
    briefing:
      "Y should light when any of A, B, C, or D is high. Build a 4-input OR from three 2-input ORs — OR the inputs in pairs, then OR the two intermediates into Y.",
    hints: [
      {
        title: "Four-way OR",
        body: "Y is 1 if any input is 1. Equivalently Y = (A∨B)∨(C∨D).",
      },
      {
        title: "Balanced tree",
        body: "Two leaf ORs handle the pairs; a third OR combines those results. That uses all three gates at par.",
      },
      {
        title: "Build order",
        body: "OR A with B, OR C with D, then OR those two outputs and wire the merge to Y.",
      },
    ],
  },
  and5: {
    briefing:
      "Y is high only when A through E are all high. You get four 2-input ANDs to build a 5-input AND. Start by ANDing pairs (and chaining the odd input), then merge until one wire reaches Y — there are 32 test rows, so wire carefully.",
    hints: [
      {
        title: "Five-way AND",
        body: "Every input A…E must be 1. One low input anywhere kills Y.",
      },
      {
        title: "Reduce step by step",
        body: "With 2-input ANDs you need four gates total: keep combining until five signals collapse to one. A typical shape is two pair-ANDs, then fold in the fifth input and merge.",
      },
      {
        title: "Build order",
        body: "AND A∧B and C∧D first. AND one of those with E, then AND the remaining intermediate with that result and connect to Y.",
      },
    ],
  },
  or5: {
    briefing:
      "Y should be high if any of A, B, C, D, or E is high. Use four 2-input ORs to build a 5-input OR: OR pairs first, fold in the leftover input, then merge to a single Y.",
    hints: [
      {
        title: "Five-way OR",
        body: "Y is 0 only when every input is 0; otherwise at least one 1 makes Y 1.",
      },
      {
        title: "Tree reduction",
        body: "Four 2-input ORs can reduce five signals to one. Pair what you can, then OR the odd input into the tree and finish with a merge gate.",
      },
      {
        title: "Build order",
        body: "OR A∨B and C∨D. OR one intermediate with E, then OR that with the other intermediate and drive Y.",
      },
    ],
  },
  imply: {
    briefing:
      "Implication A→B fails only when A is 1 and B is 0; otherwise Y stays 1. Build ¬A∨B: invert A with the NOT, then OR that with B and wire the result to Y.",
    hints: [
      {
        title: "When implication is false",
        body: "Think “if A then B.” The only failing case is A high while B is low. Every other combination should output 1.",
      },
      {
        title: "Formula on the bench",
        body: "A→B is the same as ¬A∨B. You need the NOT on A and an OR that mixes ¬A with B.",
        formula: "Y = ¬A ∨ B",
      },
      {
        title: "Build order",
        body: "Place the NOT on A. Place the OR, connect NOT-out and B into it, then route the OR to Y.",
      },
    ],
  },
  nimply: {
    briefing:
      "NIMPLY is “A but not B”: Y is 1 only when A is high and B is low. Invert B with the NOT, AND that with A, and send the AND to Y.",
    hints: [
      {
        title: "A without B",
        body: "Y should ignore cases where B is already 1. You want A high and B low — nothing else.",
      },
      {
        title: "AND with a negated input",
        body: "Build A∧¬B. The NOT goes on B; the AND combines A with that inverted wire.",
        formula: "Y = A ∧ ¬B",
      },
      {
        title: "Build order",
        body: "NOT B first. AND A with the NOT output, then connect that AND to Y.",
      },
    ],
  },
};
