/** Playability overlays for this chapter. */
export const COPY_STORIES = {
  twokey: {
    briefing:
      "Missile launch needs both keys turned at once — key A and key B. In English, “both … and …” becomes AND. Place one AND gate, wire A and B into its inputs, and send the output to Y. Reinforced: Y = A ∧ B.",
    hints: [
      {
        title: "Translate the story",
        body: "“Both keys” means A and B must be 1 together. The connective “both/and” maps to an AND gate; there is no OR or NOT in this sentence.",
      },
      {
        title: "Gate structure",
        body: "You only need one AND. Wire terminals A and B into that AND, then wire the AND’s output straight to Y.",
        formula: "Y = A ∧ B",
      },
    ],
  },

  porch: {
    briefing:
      "The porch light Y should come on when motion sensor M detects someone, but not while daylight sensor L says it is day. “Motion and not daylight” → AND plus NOT. Invert L first with a NOT, then AND that with M into Y. Reinforced: Y = M ∧ ¬L.",
    hints: [
      {
        title: "Translate the story",
        body: "M = motion, L = daylight, Y = light on. “With motion but not in daylight” means keep M and cancel L — “not” → NOT on L, then AND with M.",
      },
      {
        title: "Gate structure",
        body: "Build ¬L with a NOT on L. Feed M and ¬L into an AND whose output is Y.",
        formula: "Y = M ∧ ¬L",
      },
    ],
  },

  greenhouse: {
    briefing:
      "The fan Y runs when the greenhouse is hot (H) and occupied (O), or when someone hits the manual override (M). “Hot and occupied” is AND; that result “or” the override is inclusive OR. AND H with O first, then OR that with M into Y. Reinforced: Y = (H ∧ O) ∨ M.",
    hints: [
      {
        title: "Translate the story",
        body: "H = hot, O = occupied, M = manual override. The phrase “(hot AND occupied) OR override” already names the gates: AND the climate pair, then OR with M.",
      },
      {
        title: "Gate structure",
        body: "One AND for H and O, one OR that combines that AND’s output with M. Wire the OR to Y.",
        formula: "Y = (H ∧ O) ∨ M",
      },
    ],
  },

  crosswalk: {
    briefing:
      "Walk sign Y lights only when the pedestrian button B is pressed and there is no traffic (T). “Button and not traffic” → AND with a NOT on T. Invert T, AND with B, wire to Y. Reinforced: Y = B ∧ ¬T.",
    hints: [
      {
        title: "Translate the story",
        body: "B = button pressed, T = traffic present, Y = walk. “And no traffic” means AND with ¬T — invert T, keep B.",
      },
      {
        title: "Gate structure",
        body: "NOT on T first. AND that ¬T with B, then send the AND to Y.",
        formula: "Y = B ∧ ¬T",
      },
    ],
  },

  alarm: {
    briefing:
      "The burglar alarm Y sounds when the system is armed (M) and either the door (D) or the window (W) opens. “Armed and (door or window)” → AND outside an inclusive OR. OR D with W first, then AND that breach signal with M into Y. Reinforced: Y = M ∧ (D ∨ W).",
    hints: [
      {
        title: "Translate the story",
        body: "M = armed, D = door open, W = window open. “Door or window” is inclusive OR (either or both). That breach must also be armed — outer AND with M.",
      },
      {
        title: "Gate structure",
        body: "OR the two sensors D and W. AND that result with armed M, then wire to Y.",
        formula: "Y = M ∧ (D ∨ W)",
      },
    ],
  },

  sprinkler: {
    briefing:
      "Sprinklers Y water when it is hot (H) and dry (D), or when the manual switch O is on. Same shape as the greenhouse: AND the weather pair, then OR with the override. Wire H and D into an AND, OR that with O into Y. Reinforced: Y = (H ∧ D) ∨ O.",
    hints: [
      {
        title: "Translate the story",
        body: "H = hot, D = dry, O = manual. “(Hot and dry) or manual” → AND then inclusive OR — override alone is enough to water.",
      },
      {
        title: "Gate structure",
        body: "AND H with D. OR that output with O, and take Y from the OR.",
        formula: "Y = (H ∧ D) ∨ O",
      },
    ],
  },

  elevator: {
    briefing:
      "Doors Y open when the car is at the floor (F) and stopped (D), or when the attendant key A is turned. “At floor and stopped” is AND; “or attendant” is inclusive OR. AND F with D, then OR with A into Y. Reinforced: Y = (F ∧ D) ∨ A.",
    hints: [
      {
        title: "Translate the story",
        body: "F = at floor, D = stopped, A = attendant key. Normal open needs both F and D; the key alone may also open — OR with A.",
      },
      {
        title: "Gate structure",
        body: "AND F and D for the normal path. OR that with A and wire the OR to Y.",
        formula: "Y = (F ∧ D) ∨ A",
      },
    ],
  },

  museum: {
    briefing:
      "Case alarm Y trips when the system is armed (M) and any sensor fires: glass break G, motion O, or pressure P. “Armed and (glass or motion or pressure)” needs two OR gates chained for three sensors, then AND with M. OR two sensors, OR in the third, AND with armed. Reinforced: Y = M ∧ (G ∨ O ∨ P).",
    hints: [
      {
        title: "Translate the story",
        body: "M = armed, G = glass, O = motion, P = pressure. Any of the three sensors counts (inclusive OR). Armed must also be true — outer AND with M.",
      },
      {
        title: "Three-input OR",
        body: "Binary ORs only take two inputs, so chain two ORs to build G ∨ O ∨ P. Then AND that bus with M into Y.",
        formula: "Y = M ∧ (G ∨ O ∨ P)",
      },
      {
        title: "Build order",
        body: "OR G with O, OR that result with P, AND with M, wire to Y. Do not AND the sensors together — any one breach is enough.",
      },
    ],
  },

  sump: {
    briefing:
      "Pump Y runs when water is high (H) and the unit is not in service mode (M), or when the test switch T is on. “High and not in service” needs NOT on M then AND with H; “or test” is inclusive OR. Invert M, AND with H, OR with T into Y. Reinforced: Y = (H ∧ ¬M) ∨ T.",
    hints: [
      {
        title: "Translate the story",
        body: "H = water high, M = in service, T = test. “Not in service” → NOT on M. Auto-run is high AND ¬service; test alone can also run the pump.",
      },
      {
        title: "Gate structure",
        body: "NOT M → ¬M. AND H with ¬M. OR that auto path with T, wire the OR to Y.",
        formula: "Y = (H ∧ ¬M) ∨ T",
      },
      {
        title: "Build order",
        body: "Start with the NOT on M (terminal-only input). Then the AND, then the OR that merges in T.",
      },
    ],
  },

  coop: {
    briefing:
      "Coop door Y opens at dawn (D) when it is not raining (R), or when someone uses the manual override M — still only at dawn. “Dawn and (not rain or manual)” → NOT on R, OR with M, AND with D. Invert R first, then build the rest. Reinforced: Y = D ∧ (¬R ∨ M).",
    hints: [
      {
        title: "Translate the story",
        body: "D = dawn, R = raining, M = manual. Dawn is always required (outer AND). Inside: either ¬rain or manual (inclusive OR). “Not raining” → NOT on R.",
      },
      {
        title: "Gate structure",
        body: "Parentheses matter: build (¬R ∨ M) first, then AND with D. Do not AND dawn with rain.",
        formula: "Y = D ∧ (¬R ∨ M)",
      },
      {
        title: "Build order",
        body: "NOT on R → OR with M → AND that with D → Y.",
      },
    ],
  },

  fridge: {
    briefing:
      "Fridge beep Y sounds when the door is open (D) and either it is night (N) or the door has been open a long time (T). “Door open and (night or long-open)” → OR the two reasons, AND with D. OR N with T, AND with D into Y. Reinforced: Y = D ∧ (N ∨ T).",
    hints: [
      {
        title: "Translate the story",
        body: "D = door open, N = night, T = long-open timer. Beep needs the door open, plus at least one of night or long-open (inclusive OR).",
      },
      {
        title: "Gate structure",
        body: "OR N and T for the “annoying enough” clause. AND that with D and wire to Y.",
        formula: "Y = D ∧ (N ∨ T)",
      },
    ],
  },

  fire: {
    briefing:
      "Fire panel alarm Y trips on smoke (S), or on heat (H) when not in test mode (T). “Smoke or (heat and not test)” → NOT on T, AND with H, then OR with S. Invert T first, then finish the heat path and merge smoke. Reinforced: Y = S ∨ (H ∧ ¬T).",
    hints: [
      {
        title: "Translate the story",
        body: "S = smoke, H = heat, T = test mode. Smoke alone alarms. Heat alarms only when not testing — “not test” → NOT on T, then AND with H, then OR with S.",
      },
      {
        title: "Gate structure",
        body: "Build the heat clause (H ∧ ¬T), then OR it with S into Y. Smoke bypasses the test gate entirely.",
        formula: "Y = S ∨ (H ∧ ¬T)",
      },
      {
        title: "Build order",
        body: "NOT T → AND with H → OR with S → Y.",
      },
    ],
  },

  safe: {
    briefing:
      "Safe unlock Y accepts code A-and-B, or code C-without-B. “Without B” means C and NOT B. Build two AND paths — (A ∧ B) and (C ∧ ¬B) — then OR them into Y. Invert B first so the second code can use ¬B. Reinforced: Y = (A ∧ B) ∨ (C ∧ ¬B).",
    hints: [
      {
        title: "Translate the story",
        body: "Two valid codes: both A and B, or C without B. “Without” → NOT on B. Either code opens the safe — inclusive OR of the two AND clauses.",
      },
      {
        title: "Gate structure",
        body: "Path 1: AND A with B. Path 2: NOT B, AND with C. OR the two paths into Y. Budget allows an extra AND if you need it.",
        formula: "Y = (A ∧ B) ∨ (C ∧ ¬B)",
      },
      {
        title: "Build order",
        body: "Place NOT(B) and AND(A,B) first (terminal inputs). Then AND(C, ¬B), then OR the two ANDs to Y.",
      },
    ],
  },

  buzz: {
    briefing:
      "Quiz buzzer Y fires when any contestant A, B, or C presses, and the host has not locked out (L). “Any of A/B/C” is a three-input OR (chain two ORs); “and not locked” ANDs with ¬L. OR the contestants, invert L, AND them into Y. Reinforced: Y = (A ∨ B ∨ C) ∧ ¬L.",
    hints: [
      {
        title: "Translate the story",
        body: "A, B, C = contestant buttons; L = host lockout. “Any contestant” → inclusive OR of A, B, C. “Hasn’t locked out” → NOT on L, then AND.",
      },
      {
        title: "Gate structure",
        body: "Chain two ORs for A ∨ B ∨ C. NOT L separately. AND the any-press bus with ¬L into Y.",
        formula: "Y = (A ∨ B ∨ C) ∧ ¬L",
      },
      {
        title: "Build order",
        body: "OR A with B, OR that with C, NOT L, AND those two results to Y.",
      },
    ],
  },

  veto: {
    briefing:
      "Motion Y passes when at least two of voters A, B, C say yes, and there is no veto V. Reuse a 2-of-3 majority (pair ANDs OR’d together), then AND with ¬V. Build the three pairwise ANDs, OR them into a majority bit, invert V, AND into Y. Reinforced: Y = maj(A,B,C) ∧ ¬V.",
    hints: [
      {
        title: "Translate the story",
        body: "A, B, C = yes votes; V = veto. “2-of-3 majority” means at least one pair is both yes. “And no veto” → AND the majority with ¬V.",
      },
      {
        title: "Majority pattern",
        body: "maj(A,B,C) = (A∧B) ∨ (A∧C) ∨ (B∧C). Build three ANDs for the pairs, then OR those results together (two ORs chained).",
        formula: "maj = (A ∧ B) ∨ (A ∧ C) ∨ (B ∧ C)",
      },
      {
        title: "Add the veto",
        body: "NOT V → ¬V. AND ¬V with the majority bit, wire to Y. Veto kills a passing majority.",
        formula: "Y = maj(A,B,C) ∧ ¬V",
      },
    ],
  },
};
