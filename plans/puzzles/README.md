# Puzzle documentation

One document per challenge across all four benches — Gates, Clocked, CMOS Lab, and Op-Amp Lab — generated from the level data (and, for Gates, the par-solution builders). Truth tables, waveforms, and Gates par netlists therefore cannot drift from the game; curated mode builds are checked against the reference tests.

**Why this exists:** the in-game briefing is intentionally short. These docs capture the full spec, the teaching goal, a progressive hint ladder, the par solution, common mistakes, and a draft in-game hint so hints can be authored and reviewed consistently.

## How to use these docs

1. **Authoring a hint:** read *What it teaches* and *Hint ladder*, then adapt the *In-game hint draft*. Keep the first hint conceptual; do not reveal the reference netlist.
2. **Reviewing a level:** check the truth table, par netlist, and *Common mistakes*. If the level data changes, regenerate or update the doc.
3. **Debugging a level:** Debug Ward docs include the pre-filled bench, the first failing truth-table row, and the target expression, making the intended fix explicit.

## Regenerating

The docs are generated from the shipped level data so truth tables and par netlists stay in sync:

```bash
node scripts/gen-puzzle-docs.mjs
```

This is an authoring script only; it is not part of the game bundle. Regenerate after changing a level, its budget, or its par solution.

**Status legend:** ✅ reviewed (core campaign) · 🌱 seeded (data extracted; editorial pass pending).

**Scope:** all 150 challenges — 114 Gates campaign, 12 Clocked, 16 CMOS Lab, and 8 Op-Amp Lab. Gates docs include a full par netlist; the other benches document the expected waveform, truth table, or transfer table plus the intended build in prose.

## Document conventions

- **Par** is the 3-star target (gates, flops, or parts depending on the bench). **Budget** is the palette limit for the level.
- **Hint ladder** is progressive: concept → structure → build order. The full netlist or intended build is under *Reference solution / Reference circuit* and marked as a spoiler.
- **Common mistakes** are the errors worth calling out in a hint or a review.
- **In-game hint draft** is a short, player-facing sentence ready to adapt.

## Chapters

### 1 · First Gates (5)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 1 | NOT Trader | Invert it | 1 | [001-not.md](001-not.md) |
| 2 | AND Gate | Both on | 1 | [002-and.md](002-and.md) |
| 3 | OR Gate | Either on | 1 | [003-or.md](003-or.md) |
| 4 | Meet XOR | One or the other | 1 | [004-xor1.md](004-xor1.md) |
| 5 | XOR From Scratch | Build it yourself | 5 | [005-xor.md](005-xor.md) |

### 2 · Universal NAND (6)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 6 | Meet NAND | Not-AND | 1 | [006-nand1.md](006-nand1.md) |
| 7 | Build a NAND Gate | See inside NAND | 2 | [007-nand-build.md](007-nand-build.md) |
| 8 | NOT from NAND | Tie the inputs | 1 | [008-not-nand.md](008-not-nand.md) |
| 9 | AND from NAND | Double flip | 2 | [009-and-nand.md](009-and-nand.md) |
| 10 | OR from NAND | De Morgan's trick | 3 | [010-or-nand.md](010-or-nand.md) |
| 11 | XOR from NAND | Universal capstone | 4 | [011-nand.md](011-nand.md) |

### 3 · Universal NOR (5)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 12 | Meet NOR | Not-OR | 1 | [012-nor1.md](012-nor1.md) |
| 13 | NOT from NOR | Tie the inputs | 1 | [013-not-nor.md](013-not-nor.md) |
| 14 | OR from NOR | Double flip | 2 | [014-or-nor.md](014-or-nor.md) |
| 15 | AND from NOR | De Morgan II | 3 | [015-and-nor.md](015-and-nor.md) |
| 16 | XOR from NOR | Universal II | 6 | [016-nor.md](016-nor.md) |

### 4 · Building Blocks (8)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 17 | Meet XNOR | Are they equal? | 1 | [017-xnor1.md](017-xnor1.md) |
| 18 | Equivalence | Both equal | 5 | [018-xnor.md](018-xnor.md) |
| 19 | Half Adder | Add 1-bit | 2 | [019-halfadder.md](019-halfadder.md) |
| 20 | Full Adder | Add with carry | 5 | [020-fulladder.md](020-fulladder.md) |
| 21 | 2-bit Adder | Ripple carry | 2 | [021-add2.md](021-add2.md) |
| 22 | 2:1 MUX | Choose | 4 | [022-mux.md](022-mux.md) |
| 23 | Majority Vote | 2 of 3 | 5 | [023-majority.md](023-majority.md) |
| 24 | 2-bit Equality | Comparator | 5 | [024-compare.md](024-compare.md) |

### 5 · Fluency (8)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 25 | AND ×3 | Chain | 2 | [025-and3.md](025-and3.md) |
| 26 | OR ×3 | Chain | 2 | [026-or3.md](026-or3.md) |
| 27 | AND ×4 | Tree | 3 | [027-and4.md](027-and4.md) |
| 28 | OR ×4 | Tree | 3 | [028-or4.md](028-or4.md) |
| 29 | AND ×5 | Tree | 4 | [029-and5.md](029-and5.md) |
| 30 | OR ×5 | Tree | 4 | [030-or5.md](030-or5.md) |
| 31 | IMPLY | If-then | 2 | [031-imply.md](031-imply.md) |
| 32 | NIMPLY | But-not | 2 | [032-nimply.md](032-nimply.md) |

### 6 · NAND Workshop (5)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 33 | XNOR from NAND | Universal | 5 | [033-xnor-nand.md](033-xnor-nand.md) |
| 34 | MUX from NAND | Universal | 8 | [034-mux-nand.md](034-mux-nand.md) |
| 35 | DEMUX from NAND | Universal | 5 | [035-demux-nand.md](035-demux-nand.md) |
| 36 | Half Adder from NAND | Universal | 6 | [036-ha-nand.md](036-ha-nand.md) |
| 37 | AND×3 from NAND | Universal | 4 | [037-and3-nand.md](037-and3-nand.md) |

### 7 · NOR Workshop (4)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 38 | XNOR from NOR | Universal II | 7 | [038-xnor-nor.md](038-xnor-nor.md) |
| 39 | MUX from NOR | Universal II | 9 | [039-mux-nor.md](039-mux-nor.md) |
| 40 | DEMUX from NOR | Universal II | 7 | [040-demux-nor.md](040-demux-nor.md) |
| 41 | Half Adder from NOR | Universal II | 9 | [041-ha-nor.md](041-ha-nor.md) |

### 8 · De Morgan & Parity (8)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 42 | OR the De Morgan Way | Duality | 4 | [042-or-aoi.md](042-or-aoi.md) |
| 43 | AND the De Morgan Way | Duality | 4 | [043-and-oai.md](043-and-oai.md) |
| 44 | XNOR via XOR | Remix | 2 | [044-xnor-x.md](044-xnor-x.md) |
| 45 | 3-way Parity | Chain | 2 | [045-xor3.md](045-xor3.md) |
| 46 | Evenness of 3 | Chain | 3 | [046-xnor3.md](046-xnor3.md) |
| 47 | Nibble Parity | Chain | 3 | [047-parity4.md](047-parity4.md) |
| 48 | 5-bit Parity | Chain | 4 | [048-parity5.md](048-parity5.md) |
| 49 | NAND ×5 | Tree | 5 | [049-nand5.md](049-nand5.md) |

### 9 · Everyday Logic (15)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 50 | Two-Key Launch | Story | 1 | [050-twokey.md](050-twokey.md) |
| 51 | Porch Light | Story | 2 | [051-porch.md](051-porch.md) |
| 52 | Greenhouse Fan | Story | 2 | [052-greenhouse.md](052-greenhouse.md) |
| 53 | Crosswalk | Story | 2 | [053-crosswalk.md](053-crosswalk.md) |
| 54 | Burglar Alarm | Story | 2 | [054-alarm.md](054-alarm.md) |
| 55 | Sprinkler | Story | 2 | [055-sprinkler.md](055-sprinkler.md) |
| 56 | Elevator Door | Story | 2 | [056-elevator.md](056-elevator.md) |
| 57 | Museum Case | Story | 3 | [057-museum.md](057-museum.md) |
| 58 | Sump Pump | Story | 3 | [058-sump.md](058-sump.md) |
| 59 | Coop Door | Story | 3 | [059-coop.md](059-coop.md) |
| 60 | Fridge Beep | Story | 2 | [060-fridge.md](060-fridge.md) |
| 61 | Fire Panel | Story | 3 | [061-fire.md](061-fire.md) |
| 62 | Safe Lock | Story | 4 | [062-safe.md](062-safe.md) |
| 63 | Quiz Buzzer | Story | 4 | [063-buzz.md](063-buzz.md) |
| 64 | Veto Vote | Story | 7 | [064-veto.md](064-veto.md) |

### 10 · Routing (9)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 65 | 1:2 DEMUX | Route | 3 | [065-demux12.md](065-demux12.md) |
| 66 | 4-to-2 Encoder | Code | 2 | [066-enc42.md](066-enc42.md) |
| 67 | Priority Encoder | Code | 4 | [067-prienc.md](067-prienc.md) |
| 68 | 2-to-4 Decoder | Route | 6 | [068-dec24.md](068-dec24.md) |
| 69 | 4:1 MUX | Route | 13 | [069-mux41.md](069-mux41.md) |
| 70 | 2×2 Crossbar | Route | 7 | [070-crossbar.md](070-crossbar.md) |
| 71 | AND-OR-Invert | Compound | 3 | [071-aoi.md](071-aoi.md) |
| 72 | OR-AND-Invert | Compound | 3 | [072-oai.md](072-oai.md) |
| 73 | Decoder with Enable | Route | 10 | [073-dec24en.md](073-dec24en.md) |

### 11 · Arithmetic (16)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 74 | Greater Than (1-bit) | Compare | 2 | [074-gt1.md](074-gt1.md) |
| 75 | Less Than (1-bit) | Compare | 2 | [075-lt1.md](075-lt1.md) |
| 76 | Equal (1-bit, built) | Compare | 5 | [076-eq1b.md](076-eq1b.md) |
| 77 | 1-bit Comparator | Compare | 5 | [077-comp1.md](077-comp1.md) |
| 78 | Half Adder, No XOR | Add | 6 | [078-ha-noxor.md](078-ha-noxor.md) |
| 79 | Half Subtractor | Subtract | 3 | [079-halfsub.md](079-halfsub.md) |
| 80 | Full Subtractor | Subtract | 7 | [080-fullsub.md](080-fullsub.md) |
| 81 | 2-bit Greater-Than | Compare | 8 | [081-gt2.md](081-gt2.md) |
| 82 | 2-bit Less-Than | Compare | 8 | [082-lt2.md](082-lt2.md) |
| 83 | 3-bit Equality | Compare | 8 | [083-eq3.md](083-eq3.md) |
| 84 | Negate (2-bit) | Add | 1 | [084-neg2.md](084-neg2.md) |
| 85 | Carry Lookahead Bit | Add | 4 | [085-cla1.md](085-cla1.md) |
| 86 | Nibble Incrementer | Add | 6 | [086-inc4.md](086-inc4.md) |
| 87 | 2-bit Subtractor | Subtract | 10 | [087-addsub2.md](087-addsub2.md) |
| 88 | 2×2 Multiplier | Multiply | 8 | [088-mul2.md](088-mul2.md) |
| 89 | 3-bit Adder (sampled) | Add | 12 | [089-add3s.md](089-add3s.md) |

### 12 · Codes & Detectors (8)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 90 | Gray Code (2-bit) | Code | 1 | [090-gray2.md](090-gray2.md) |
| 91 | Gray Code (3-bit) | Code | 2 | [091-gray3.md](091-gray3.md) |
| 92 | Evenness of 3 (XOR box) | Code | 3 | [092-even3.md](092-even3.md) |
| 93 | XNOR Chain | Code | 3 | [093-xnor4chain.md](093-xnor4chain.md) |
| 94 | Bus Parity | Code | 4 | [094-busparity.md](094-busparity.md) |
| 95 | Exactly-One Detector | Detect | 9 | [095-onehot3.md](095-onehot3.md) |
| 96 | All-Zero Detector | Detect | 4 | [096-zero4.md](096-zero4.md) |
| 97 | All-One Detector | Detect | 3 | [097-allone4.md](097-allone4.md) |

### 13 · Seven Segments (7)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 98 | 7-seg A | Display | 7 | [098-seg-a.md](098-seg-a.md) |
| 99 | 7-seg B | Display | 7 | [099-seg-b.md](099-seg-b.md) |
| 100 | 7-seg C | Display | 3 | [100-seg-c.md](100-seg-c.md) |
| 101 | 7-seg D | Display | 12 | [101-seg-d.md](101-seg-d.md) |
| 102 | 7-seg E | Display | 5 | [102-seg-e.md](102-seg-e.md) |
| 103 | 7-seg F | Display | 8 | [103-seg-f.md](103-seg-f.md) |
| 104 | 7-seg G | Display | 9 | [104-seg-g.md](104-seg-g.md) |

### 14 · Debug Ward (10)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 105 | Broken Inverter | Debug | 1 | [105-dbg-not.md](105-dbg-not.md) |
| 106 | AND/OR Swap | Debug | 1 | [106-dbg-swap.md](106-dbg-swap.md) |
| 107 | Missing Inverters | Debug | 5 | [107-dbg-notmiss.md](107-dbg-notmiss.md) |
| 108 | Tied Inputs | Debug | 1 | [108-dbg-tied.md](108-dbg-tied.md) |
| 109 | Swapped Sum/Carry | Debug | 2 | [109-dbg-carry.md](109-dbg-carry.md) |
| 110 | NAND-XOR Fault | Debug | 4 | [110-dbg-nandx.md](110-dbg-nandx.md) |
| 111 | Missing Term | Debug | 5 | [111-dbg-maj.md](111-dbg-maj.md) |
| 112 | Inverted Select | Debug | 4 | [112-dbg-muxsel.md](112-dbg-muxsel.md) |
| 113 | Decoder Typo | Debug | 6 | [113-dbg-dec.md](113-dbg-dec.md) |
| 114 | Flipped Parity | Debug | 3 | [114-dbg-par.md](114-dbg-par.md) |

## All Gates challenges (flat)

| # | ID | Challenge | Chapter | Par |
|---|---|---|---|---|
| 1 | `not` | [NOT Trader](001-not.md) | 1 · First Gates | 1 |
| 2 | `and` | [AND Gate](002-and.md) | 1 · First Gates | 1 |
| 3 | `or` | [OR Gate](003-or.md) | 1 · First Gates | 1 |
| 4 | `xor1` | [Meet XOR](004-xor1.md) | 1 · First Gates | 1 |
| 5 | `xor` | [XOR From Scratch](005-xor.md) | 1 · First Gates | 5 |
| 6 | `nand1` | [Meet NAND](006-nand1.md) | 2 · Universal NAND | 1 |
| 7 | `nand-build` | [Build a NAND Gate](007-nand-build.md) | 2 · Universal NAND | 2 |
| 8 | `not-nand` | [NOT from NAND](008-not-nand.md) | 2 · Universal NAND | 1 |
| 9 | `and-nand` | [AND from NAND](009-and-nand.md) | 2 · Universal NAND | 2 |
| 10 | `or-nand` | [OR from NAND](010-or-nand.md) | 2 · Universal NAND | 3 |
| 11 | `nand` | [XOR from NAND](011-nand.md) | 2 · Universal NAND | 4 |
| 12 | `nor1` | [Meet NOR](012-nor1.md) | 3 · Universal NOR | 1 |
| 13 | `not-nor` | [NOT from NOR](013-not-nor.md) | 3 · Universal NOR | 1 |
| 14 | `or-nor` | [OR from NOR](014-or-nor.md) | 3 · Universal NOR | 2 |
| 15 | `and-nor` | [AND from NOR](015-and-nor.md) | 3 · Universal NOR | 3 |
| 16 | `nor` | [XOR from NOR](016-nor.md) | 3 · Universal NOR | 6 |
| 17 | `xnor1` | [Meet XNOR](017-xnor1.md) | 4 · Building Blocks | 1 |
| 18 | `xnor` | [Equivalence](018-xnor.md) | 4 · Building Blocks | 5 |
| 19 | `halfadder` | [Half Adder](019-halfadder.md) | 4 · Building Blocks | 2 |
| 20 | `fulladder` | [Full Adder](020-fulladder.md) | 4 · Building Blocks | 5 |
| 21 | `add2` | [2-bit Adder](021-add2.md) | 4 · Building Blocks | 2 |
| 22 | `mux` | [2:1 MUX](022-mux.md) | 4 · Building Blocks | 4 |
| 23 | `majority` | [Majority Vote](023-majority.md) | 4 · Building Blocks | 5 |
| 24 | `compare` | [2-bit Equality](024-compare.md) | 4 · Building Blocks | 5 |
| 25 | `and3` | [AND ×3](025-and3.md) | Fluency | 2 |
| 26 | `or3` | [OR ×3](026-or3.md) | Fluency | 2 |
| 27 | `and4` | [AND ×4](027-and4.md) | Fluency | 3 |
| 28 | `or4` | [OR ×4](028-or4.md) | Fluency | 3 |
| 29 | `and5` | [AND ×5](029-and5.md) | Fluency | 4 |
| 30 | `or5` | [OR ×5](030-or5.md) | Fluency | 4 |
| 31 | `imply` | [IMPLY](031-imply.md) | Fluency | 2 |
| 32 | `nimply` | [NIMPLY](032-nimply.md) | Fluency | 2 |
| 33 | `xnor-nand` | [XNOR from NAND](033-xnor-nand.md) | NAND Workshop | 5 |
| 34 | `mux-nand` | [MUX from NAND](034-mux-nand.md) | NAND Workshop | 8 |
| 35 | `demux-nand` | [DEMUX from NAND](035-demux-nand.md) | NAND Workshop | 5 |
| 36 | `ha-nand` | [Half Adder from NAND](036-ha-nand.md) | NAND Workshop | 6 |
| 37 | `and3-nand` | [AND×3 from NAND](037-and3-nand.md) | NAND Workshop | 4 |
| 38 | `xnor-nor` | [XNOR from NOR](038-xnor-nor.md) | NOR Workshop | 7 |
| 39 | `mux-nor` | [MUX from NOR](039-mux-nor.md) | NOR Workshop | 9 |
| 40 | `demux-nor` | [DEMUX from NOR](040-demux-nor.md) | NOR Workshop | 7 |
| 41 | `ha-nor` | [Half Adder from NOR](041-ha-nor.md) | NOR Workshop | 9 |
| 42 | `or-aoi` | [OR the De Morgan Way](042-or-aoi.md) | De Morgan & Parity | 4 |
| 43 | `and-oai` | [AND the De Morgan Way](043-and-oai.md) | De Morgan & Parity | 4 |
| 44 | `xnor-x` | [XNOR via XOR](044-xnor-x.md) | De Morgan & Parity | 2 |
| 45 | `xor3` | [3-way Parity](045-xor3.md) | De Morgan & Parity | 2 |
| 46 | `xnor3` | [Evenness of 3](046-xnor3.md) | De Morgan & Parity | 3 |
| 47 | `parity4` | [Nibble Parity](047-parity4.md) | De Morgan & Parity | 3 |
| 48 | `parity5` | [5-bit Parity](048-parity5.md) | De Morgan & Parity | 4 |
| 49 | `nand5` | [NAND ×5](049-nand5.md) | De Morgan & Parity | 5 |
| 50 | `twokey` | [Two-Key Launch](050-twokey.md) | Everyday Logic | 1 |
| 51 | `porch` | [Porch Light](051-porch.md) | Everyday Logic | 2 |
| 52 | `greenhouse` | [Greenhouse Fan](052-greenhouse.md) | Everyday Logic | 2 |
| 53 | `crosswalk` | [Crosswalk](053-crosswalk.md) | Everyday Logic | 2 |
| 54 | `alarm` | [Burglar Alarm](054-alarm.md) | Everyday Logic | 2 |
| 55 | `sprinkler` | [Sprinkler](055-sprinkler.md) | Everyday Logic | 2 |
| 56 | `elevator` | [Elevator Door](056-elevator.md) | Everyday Logic | 2 |
| 57 | `museum` | [Museum Case](057-museum.md) | Everyday Logic | 3 |
| 58 | `sump` | [Sump Pump](058-sump.md) | Everyday Logic | 3 |
| 59 | `coop` | [Coop Door](059-coop.md) | Everyday Logic | 3 |
| 60 | `fridge` | [Fridge Beep](060-fridge.md) | Everyday Logic | 2 |
| 61 | `fire` | [Fire Panel](061-fire.md) | Everyday Logic | 3 |
| 62 | `safe` | [Safe Lock](062-safe.md) | Everyday Logic | 4 |
| 63 | `buzz` | [Quiz Buzzer](063-buzz.md) | Everyday Logic | 4 |
| 64 | `veto` | [Veto Vote](064-veto.md) | Everyday Logic | 7 |
| 65 | `demux12` | [1:2 DEMUX](065-demux12.md) | Routing | 3 |
| 66 | `enc42` | [4-to-2 Encoder](066-enc42.md) | Routing | 2 |
| 67 | `prienc` | [Priority Encoder](067-prienc.md) | Routing | 4 |
| 68 | `dec24` | [2-to-4 Decoder](068-dec24.md) | Routing | 6 |
| 69 | `mux41` | [4:1 MUX](069-mux41.md) | Routing | 13 |
| 70 | `crossbar` | [2×2 Crossbar](070-crossbar.md) | Routing | 7 |
| 71 | `aoi` | [AND-OR-Invert](071-aoi.md) | Routing | 3 |
| 72 | `oai` | [OR-AND-Invert](072-oai.md) | Routing | 3 |
| 73 | `dec24en` | [Decoder with Enable](073-dec24en.md) | Routing | 10 |
| 74 | `gt1` | [Greater Than (1-bit)](074-gt1.md) | Arithmetic | 2 |
| 75 | `lt1` | [Less Than (1-bit)](075-lt1.md) | Arithmetic | 2 |
| 76 | `eq1b` | [Equal (1-bit, built)](076-eq1b.md) | Arithmetic | 5 |
| 77 | `comp1` | [1-bit Comparator](077-comp1.md) | Arithmetic | 5 |
| 78 | `ha-noxor` | [Half Adder, No XOR](078-ha-noxor.md) | Arithmetic | 6 |
| 79 | `halfsub` | [Half Subtractor](079-halfsub.md) | Arithmetic | 3 |
| 80 | `fullsub` | [Full Subtractor](080-fullsub.md) | Arithmetic | 7 |
| 81 | `gt2` | [2-bit Greater-Than](081-gt2.md) | Arithmetic | 8 |
| 82 | `lt2` | [2-bit Less-Than](082-lt2.md) | Arithmetic | 8 |
| 83 | `eq3` | [3-bit Equality](083-eq3.md) | Arithmetic | 8 |
| 84 | `neg2` | [Negate (2-bit)](084-neg2.md) | Arithmetic | 1 |
| 85 | `cla1` | [Carry Lookahead Bit](085-cla1.md) | Arithmetic | 4 |
| 86 | `inc4` | [Nibble Incrementer](086-inc4.md) | Arithmetic | 6 |
| 87 | `addsub2` | [2-bit Subtractor](087-addsub2.md) | Arithmetic | 10 |
| 88 | `mul2` | [2×2 Multiplier](088-mul2.md) | Arithmetic | 8 |
| 89 | `add3s` | [3-bit Adder (sampled)](089-add3s.md) | Arithmetic | 12 |
| 90 | `gray2` | [Gray Code (2-bit)](090-gray2.md) | Codes & Detectors | 1 |
| 91 | `gray3` | [Gray Code (3-bit)](091-gray3.md) | Codes & Detectors | 2 |
| 92 | `even3` | [Evenness of 3 (XOR box)](092-even3.md) | Codes & Detectors | 3 |
| 93 | `xnor4chain` | [XNOR Chain](093-xnor4chain.md) | Codes & Detectors | 3 |
| 94 | `busparity` | [Bus Parity](094-busparity.md) | Codes & Detectors | 4 |
| 95 | `onehot3` | [Exactly-One Detector](095-onehot3.md) | Codes & Detectors | 9 |
| 96 | `zero4` | [All-Zero Detector](096-zero4.md) | Codes & Detectors | 4 |
| 97 | `allone4` | [All-One Detector](097-allone4.md) | Codes & Detectors | 3 |
| 98 | `seg-a` | [7-seg A](098-seg-a.md) | Seven Segments | 7 |
| 99 | `seg-b` | [7-seg B](099-seg-b.md) | Seven Segments | 7 |
| 100 | `seg-c` | [7-seg C](100-seg-c.md) | Seven Segments | 3 |
| 101 | `seg-d` | [7-seg D](101-seg-d.md) | Seven Segments | 12 |
| 102 | `seg-e` | [7-seg E](102-seg-e.md) | Seven Segments | 5 |
| 103 | `seg-f` | [7-seg F](103-seg-f.md) | Seven Segments | 8 |
| 104 | `seg-g` | [7-seg G](104-seg-g.md) | Seven Segments | 9 |
| 105 | `dbg-not` | [Broken Inverter](105-dbg-not.md) | Debug Ward | 1 |
| 106 | `dbg-swap` | [AND/OR Swap](106-dbg-swap.md) | Debug Ward | 1 |
| 107 | `dbg-notmiss` | [Missing Inverters](107-dbg-notmiss.md) | Debug Ward | 5 |
| 108 | `dbg-tied` | [Tied Inputs](108-dbg-tied.md) | Debug Ward | 1 |
| 109 | `dbg-carry` | [Swapped Sum/Carry](109-dbg-carry.md) | Debug Ward | 2 |
| 110 | `dbg-nandx` | [NAND-XOR Fault](110-dbg-nandx.md) | Debug Ward | 4 |
| 111 | `dbg-maj` | [Missing Term](111-dbg-maj.md) | Debug Ward | 5 |
| 112 | `dbg-muxsel` | [Inverted Select](112-dbg-muxsel.md) | Debug Ward | 4 |
| 113 | `dbg-dec` | [Decoder Typo](113-dbg-dec.md) | Debug Ward | 6 |
| 114 | `dbg-par` | [Flipped Parity](114-dbg-par.md) | Debug Ward | 3 |

## Clocked (12)

Discrete-tick sequential bench: flops, clocks, delays, counters, and traces. Each doc includes the expected waveform.

| # | ID | Challenge | Tag | Par | Doc |
|---|---|---|---|---|---|
| 1 | `k-blink` | Blink | Time base | 0 | [clocked/k-blink.md](clocked/k-blink.md) |
| 2 | `k-delay` | Delay Line | Shift | 2 | [clocked/k-delay.md](clocked/k-delay.md) |
| 3 | `k-dcap` | D Capture | Sample | 1 | [clocked/k-dcap.md](clocked/k-dcap.md) |
| 4 | `k-div2` | Divide by 2 | Divider | 1 | [clocked/k-div2.md](clocked/k-div2.md) |
| 5 | `k-div4` | Divide by 4 | Ripple | 2 | [clocked/k-div4.md](clocked/k-div4.md) |
| 6 | `k-count3` | 3-bit Counter | Synchronous | 4 | [clocked/k-count3.md](clocked/k-count3.md) |
| 7 | `k-shift` | Shift Register | Serial | 3 | [clocked/k-shift.md](clocked/k-shift.md) |
| 8 | `k-latch` | Gated Latch | Level | 1 | [clocked/k-latch.md](clocked/k-latch.md) |
| 9 | `k-div3` | Divide by 3 | Reset | 3 | [clocked/k-div3.md](clocked/k-div3.md) |
| 10 | `k-div5` | Divide by 5 | Reset | 5 | [clocked/k-div5.md](clocked/k-div5.md) |
| 11 | `k-johnson` | Johnson Counter | Ring | 4 | [clocked/k-johnson.md](clocked/k-johnson.md) |
| 12 | `k-pwm` | PWM Generator | Capstone | 9 | [clocked/k-pwm.md](clocked/k-pwm.md) |

## CMOS Lab (16)

Switch-level bench: NMOS/PMOS, NPN, TUBE, diodes, resistors, and rails. Each doc includes the test vectors and the FLOAT/SHORT pitfalls.

| # | ID | Challenge | Tag | Par | Doc |
|---|---|---|---|---|---|
| 1 | `c-power` | Power It Up | Rails | 0 | [cmos/c-power.md](cmos/c-power.md) |
| 2 | `c-nmos` | NMOS Switch | Transistor | 2 | [cmos/c-nmos.md](cmos/c-nmos.md) |
| 3 | `c-pmos` | PMOS Switch | Transistor | 2 | [cmos/c-pmos.md](cmos/c-pmos.md) |
| 4 | `c-rtl` | Resistor Inverter | RTL | 2 | [cmos/c-rtl.md](cmos/c-rtl.md) |
| 5 | `c-inv` | CMOS Inverter | Classic | 2 | [cmos/c-inv.md](cmos/c-inv.md) |
| 6 | `c-nand` | CMOS NAND | Classic | 4 | [cmos/c-nand.md](cmos/c-nand.md) |
| 7 | `c-nor` | CMOS NOR | Classic | 4 | [cmos/c-nor.md](cmos/c-nor.md) |
| 8 | `c-and` | AND from NAND+INV | Compose | 6 | [cmos/c-and.md](cmos/c-and.md) |
| 9 | `c-diode` | Diode AND | History | 3 | [cmos/c-diode.md](cmos/c-diode.md) |
| 10 | `c-dtl` | DTL NAND | History | 5 | [cmos/c-dtl.md](cmos/c-dtl.md) |
| 11 | `c-tgate` | Transmission Gate | Switch | 4 | [cmos/c-tgate.md](cmos/c-tgate.md) |
| 12 | `c-sr` | SR Latch | Memory | 8 | [cmos/c-sr.md](cmos/c-sr.md) |
| 13 | `c-tube-meet` | Meet the Tube | Tubes | 2 | [cmos/c-tube-meet.md](cmos/c-tube-meet.md) |
| 14 | `c-diode-or` | Diode OR | Tubes | 3 | [cmos/c-diode-or.md](cmos/c-diode-or.md) |
| 15 | `c-tube` | Tube Inverter | Tubes | 2 | [cmos/c-tube.md](cmos/c-tube.md) |
| 16 | `c-tube-nor` | Tube NOR | Tubes | 5 | [cmos/c-tube-nor.md](cmos/c-tube-nor.md) |

## Op-Amp Lab (8)

Ideal DC op-amp bench: feedback, gain, references, and rail saturation. Each doc includes the transfer table and tolerance.

| # | ID | Challenge | Tag | Par | Doc |
|---|---|---|---|---|---|
| 1 | `o-follow` | Voltage Follower | Buffer | 1 | [analog/o-follow.md](analog/o-follow.md) |
| 2 | `o-comp` | Comparator | Bang-bang | 3 | [analog/o-comp.md](analog/o-comp.md) |
| 3 | `o-noninv` | Non-inverting Amp | Gain ×11 | 3 | [analog/o-noninv.md](analog/o-noninv.md) |
| 4 | `o-inv` | Inverting Amp | Gain −10 | 3 | [analog/o-inv.md](analog/o-inv.md) |
| 5 | `o-sum` | Summing Amp | Mix | 4 | [analog/o-sum.md](analog/o-sum.md) |
| 6 | `o-schmitt` | Schmitt Trigger | Hysteresis | 3 | [analog/o-schmitt.md](analog/o-schmitt.md) |
| 7 | `o-diff` | Difference Amp | Subtract | 5 | [analog/o-diff.md](analog/o-diff.md) |
| 8 | `o-clip` | Clipping Lab | Rails | 3 | [analog/o-clip.md](analog/o-clip.md) |
