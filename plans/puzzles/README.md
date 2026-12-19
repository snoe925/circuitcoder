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

**Scope:** all 149 challenges — 113 Gates campaign, 12 Clocked, 16 CMOS Lab, and 8 Op-Amp Lab. Gates docs include a full par netlist; the other benches document the expected waveform, truth table, or transfer table plus the intended build in prose.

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

### 4 · Building Blocks (7)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 17 | Meet XNOR | Are they equal? | 1 | [017-xnor1.md](017-xnor1.md) |
| 18 | Equivalence | Both equal | 5 | [018-xnor.md](018-xnor.md) |
| 19 | Half Adder | Add 1-bit | 2 | [019-halfadder.md](019-halfadder.md) |
| 20 | Full Adder | Add with carry | 5 | [020-fulladder.md](020-fulladder.md) |
| 21 | 2:1 MUX | Choose | 4 | [021-mux.md](021-mux.md) |
| 22 | Majority Vote | 2 of 3 | 5 | [022-majority.md](022-majority.md) |
| 23 | 2-bit Equality | Comparator | 5 | [023-compare.md](023-compare.md) |

### 5 · Fluency (8)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 24 | AND ×3 | Chain | 2 | [024-and3.md](024-and3.md) |
| 25 | OR ×3 | Chain | 2 | [025-or3.md](025-or3.md) |
| 26 | AND ×4 | Tree | 3 | [026-and4.md](026-and4.md) |
| 27 | OR ×4 | Tree | 3 | [027-or4.md](027-or4.md) |
| 28 | AND ×5 | Tree | 4 | [028-and5.md](028-and5.md) |
| 29 | OR ×5 | Tree | 4 | [029-or5.md](029-or5.md) |
| 30 | IMPLY | If-then | 2 | [030-imply.md](030-imply.md) |
| 31 | NIMPLY | But-not | 2 | [031-nimply.md](031-nimply.md) |

### 6 · NAND Workshop (5)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 32 | XNOR from NAND | Universal | 5 | [032-xnor-nand.md](032-xnor-nand.md) |
| 33 | MUX from NAND | Universal | 8 | [033-mux-nand.md](033-mux-nand.md) |
| 34 | DEMUX from NAND | Universal | 5 | [034-demux-nand.md](034-demux-nand.md) |
| 35 | Half Adder from NAND | Universal | 6 | [035-ha-nand.md](035-ha-nand.md) |
| 36 | AND×3 from NAND | Universal | 4 | [036-and3-nand.md](036-and3-nand.md) |

### 7 · NOR Workshop (4)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 37 | XNOR from NOR | Universal II | 7 | [037-xnor-nor.md](037-xnor-nor.md) |
| 38 | MUX from NOR | Universal II | 9 | [038-mux-nor.md](038-mux-nor.md) |
| 39 | DEMUX from NOR | Universal II | 7 | [039-demux-nor.md](039-demux-nor.md) |
| 40 | Half Adder from NOR | Universal II | 9 | [040-ha-nor.md](040-ha-nor.md) |

### 8 · De Morgan & Parity (8)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 41 | OR the De Morgan Way | Duality | 4 | [041-or-aoi.md](041-or-aoi.md) |
| 42 | AND the De Morgan Way | Duality | 4 | [042-and-oai.md](042-and-oai.md) |
| 43 | XNOR via XOR | Remix | 2 | [043-xnor-x.md](043-xnor-x.md) |
| 44 | 3-way Parity | Chain | 2 | [044-xor3.md](044-xor3.md) |
| 45 | Evenness of 3 | Chain | 3 | [045-xnor3.md](045-xnor3.md) |
| 46 | Nibble Parity | Chain | 3 | [046-parity4.md](046-parity4.md) |
| 47 | 5-bit Parity | Chain | 4 | [047-parity5.md](047-parity5.md) |
| 48 | NAND ×5 | Tree | 5 | [048-nand5.md](048-nand5.md) |

### 9 · Everyday Logic (15)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 49 | Two-Key Launch | Story | 1 | [049-twokey.md](049-twokey.md) |
| 50 | Porch Light | Story | 2 | [050-porch.md](050-porch.md) |
| 51 | Greenhouse Fan | Story | 2 | [051-greenhouse.md](051-greenhouse.md) |
| 52 | Crosswalk | Story | 2 | [052-crosswalk.md](052-crosswalk.md) |
| 53 | Burglar Alarm | Story | 2 | [053-alarm.md](053-alarm.md) |
| 54 | Sprinkler | Story | 2 | [054-sprinkler.md](054-sprinkler.md) |
| 55 | Elevator Door | Story | 2 | [055-elevator.md](055-elevator.md) |
| 56 | Museum Case | Story | 3 | [056-museum.md](056-museum.md) |
| 57 | Sump Pump | Story | 3 | [057-sump.md](057-sump.md) |
| 58 | Coop Door | Story | 3 | [058-coop.md](058-coop.md) |
| 59 | Fridge Beep | Story | 2 | [059-fridge.md](059-fridge.md) |
| 60 | Fire Panel | Story | 3 | [060-fire.md](060-fire.md) |
| 61 | Safe Lock | Story | 4 | [061-safe.md](061-safe.md) |
| 62 | Quiz Buzzer | Story | 4 | [062-buzz.md](062-buzz.md) |
| 63 | Veto Vote | Story | 7 | [063-veto.md](063-veto.md) |

### 10 · Routing (9)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 64 | 1:2 DEMUX | Route | 3 | [064-demux12.md](064-demux12.md) |
| 65 | 4-to-2 Encoder | Code | 2 | [065-enc42.md](065-enc42.md) |
| 66 | Priority Encoder | Code | 4 | [066-prienc.md](066-prienc.md) |
| 67 | 2-to-4 Decoder | Route | 6 | [067-dec24.md](067-dec24.md) |
| 68 | 4:1 MUX | Route | 13 | [068-mux41.md](068-mux41.md) |
| 69 | 2×2 Crossbar | Route | 7 | [069-crossbar.md](069-crossbar.md) |
| 70 | AND-OR-Invert | Compound | 3 | [070-aoi.md](070-aoi.md) |
| 71 | OR-AND-Invert | Compound | 3 | [071-oai.md](071-oai.md) |
| 72 | Decoder with Enable | Route | 10 | [072-dec24en.md](072-dec24en.md) |

### 11 · Arithmetic (16)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 73 | Greater Than (1-bit) | Compare | 2 | [073-gt1.md](073-gt1.md) |
| 74 | Less Than (1-bit) | Compare | 2 | [074-lt1.md](074-lt1.md) |
| 75 | Equal (1-bit, built) | Compare | 5 | [075-eq1b.md](075-eq1b.md) |
| 76 | 1-bit Comparator | Compare | 5 | [076-comp1.md](076-comp1.md) |
| 77 | Half Adder, No XOR | Add | 6 | [077-ha-noxor.md](077-ha-noxor.md) |
| 78 | Half Subtractor | Subtract | 3 | [078-halfsub.md](078-halfsub.md) |
| 79 | Full Subtractor | Subtract | 7 | [079-fullsub.md](079-fullsub.md) |
| 80 | 2-bit Greater-Than | Compare | 8 | [080-gt2.md](080-gt2.md) |
| 81 | 2-bit Less-Than | Compare | 8 | [081-lt2.md](081-lt2.md) |
| 82 | 3-bit Equality | Compare | 8 | [082-eq3.md](082-eq3.md) |
| 83 | Negate (2-bit) | Add | 1 | [083-neg2.md](083-neg2.md) |
| 84 | Carry Lookahead Bit | Add | 4 | [084-cla1.md](084-cla1.md) |
| 85 | Nibble Incrementer | Add | 6 | [085-inc4.md](085-inc4.md) |
| 86 | 2-bit Subtractor | Subtract | 10 | [086-addsub2.md](086-addsub2.md) |
| 87 | 2×2 Multiplier | Multiply | 8 | [087-mul2.md](087-mul2.md) |
| 88 | 3-bit Adder (sampled) | Add | 12 | [088-add3s.md](088-add3s.md) |

### 12 · Codes & Detectors (8)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 89 | Gray Code (2-bit) | Code | 1 | [089-gray2.md](089-gray2.md) |
| 90 | Gray Code (3-bit) | Code | 2 | [090-gray3.md](090-gray3.md) |
| 91 | Evenness of 3 (XOR box) | Code | 3 | [091-even3.md](091-even3.md) |
| 92 | XNOR Chain | Code | 3 | [092-xnor4chain.md](092-xnor4chain.md) |
| 93 | Bus Parity | Code | 4 | [093-busparity.md](093-busparity.md) |
| 94 | Exactly-One Detector | Detect | 9 | [094-onehot3.md](094-onehot3.md) |
| 95 | All-Zero Detector | Detect | 4 | [095-zero4.md](095-zero4.md) |
| 96 | All-One Detector | Detect | 3 | [096-allone4.md](096-allone4.md) |

### 13 · Seven Segments (7)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 97 | 7-seg A | Display | 7 | [097-seg-a.md](097-seg-a.md) |
| 98 | 7-seg B | Display | 7 | [098-seg-b.md](098-seg-b.md) |
| 99 | 7-seg C | Display | 3 | [099-seg-c.md](099-seg-c.md) |
| 100 | 7-seg D | Display | 12 | [100-seg-d.md](100-seg-d.md) |
| 101 | 7-seg E | Display | 5 | [101-seg-e.md](101-seg-e.md) |
| 102 | 7-seg F | Display | 8 | [102-seg-f.md](102-seg-f.md) |
| 103 | 7-seg G | Display | 9 | [103-seg-g.md](103-seg-g.md) |

### 14 · Debug Ward (10)

| # | Challenge | Tag | Par | Doc |
|---|---|---|---|---|
| 104 | Broken Inverter | Debug | 1 | [104-dbg-not.md](104-dbg-not.md) |
| 105 | AND/OR Swap | Debug | 1 | [105-dbg-swap.md](105-dbg-swap.md) |
| 106 | Missing Inverters | Debug | 5 | [106-dbg-notmiss.md](106-dbg-notmiss.md) |
| 107 | Tied Inputs | Debug | 1 | [107-dbg-tied.md](107-dbg-tied.md) |
| 108 | Swapped Sum/Carry | Debug | 2 | [108-dbg-carry.md](108-dbg-carry.md) |
| 109 | NAND-XOR Fault | Debug | 4 | [109-dbg-nandx.md](109-dbg-nandx.md) |
| 110 | Missing Term | Debug | 5 | [110-dbg-maj.md](110-dbg-maj.md) |
| 111 | Inverted Select | Debug | 4 | [111-dbg-muxsel.md](111-dbg-muxsel.md) |
| 112 | Decoder Typo | Debug | 6 | [112-dbg-dec.md](112-dbg-dec.md) |
| 113 | Flipped Parity | Debug | 3 | [113-dbg-par.md](113-dbg-par.md) |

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
| 21 | `mux` | [2:1 MUX](021-mux.md) | 4 · Building Blocks | 4 |
| 22 | `majority` | [Majority Vote](022-majority.md) | 4 · Building Blocks | 5 |
| 23 | `compare` | [2-bit Equality](023-compare.md) | 4 · Building Blocks | 5 |
| 24 | `and3` | [AND ×3](024-and3.md) | Fluency | 2 |
| 25 | `or3` | [OR ×3](025-or3.md) | Fluency | 2 |
| 26 | `and4` | [AND ×4](026-and4.md) | Fluency | 3 |
| 27 | `or4` | [OR ×4](027-or4.md) | Fluency | 3 |
| 28 | `and5` | [AND ×5](028-and5.md) | Fluency | 4 |
| 29 | `or5` | [OR ×5](029-or5.md) | Fluency | 4 |
| 30 | `imply` | [IMPLY](030-imply.md) | Fluency | 2 |
| 31 | `nimply` | [NIMPLY](031-nimply.md) | Fluency | 2 |
| 32 | `xnor-nand` | [XNOR from NAND](032-xnor-nand.md) | NAND Workshop | 5 |
| 33 | `mux-nand` | [MUX from NAND](033-mux-nand.md) | NAND Workshop | 8 |
| 34 | `demux-nand` | [DEMUX from NAND](034-demux-nand.md) | NAND Workshop | 5 |
| 35 | `ha-nand` | [Half Adder from NAND](035-ha-nand.md) | NAND Workshop | 6 |
| 36 | `and3-nand` | [AND×3 from NAND](036-and3-nand.md) | NAND Workshop | 4 |
| 37 | `xnor-nor` | [XNOR from NOR](037-xnor-nor.md) | NOR Workshop | 7 |
| 38 | `mux-nor` | [MUX from NOR](038-mux-nor.md) | NOR Workshop | 9 |
| 39 | `demux-nor` | [DEMUX from NOR](039-demux-nor.md) | NOR Workshop | 7 |
| 40 | `ha-nor` | [Half Adder from NOR](040-ha-nor.md) | NOR Workshop | 9 |
| 41 | `or-aoi` | [OR the De Morgan Way](041-or-aoi.md) | De Morgan & Parity | 4 |
| 42 | `and-oai` | [AND the De Morgan Way](042-and-oai.md) | De Morgan & Parity | 4 |
| 43 | `xnor-x` | [XNOR via XOR](043-xnor-x.md) | De Morgan & Parity | 2 |
| 44 | `xor3` | [3-way Parity](044-xor3.md) | De Morgan & Parity | 2 |
| 45 | `xnor3` | [Evenness of 3](045-xnor3.md) | De Morgan & Parity | 3 |
| 46 | `parity4` | [Nibble Parity](046-parity4.md) | De Morgan & Parity | 3 |
| 47 | `parity5` | [5-bit Parity](047-parity5.md) | De Morgan & Parity | 4 |
| 48 | `nand5` | [NAND ×5](048-nand5.md) | De Morgan & Parity | 5 |
| 49 | `twokey` | [Two-Key Launch](049-twokey.md) | Everyday Logic | 1 |
| 50 | `porch` | [Porch Light](050-porch.md) | Everyday Logic | 2 |
| 51 | `greenhouse` | [Greenhouse Fan](051-greenhouse.md) | Everyday Logic | 2 |
| 52 | `crosswalk` | [Crosswalk](052-crosswalk.md) | Everyday Logic | 2 |
| 53 | `alarm` | [Burglar Alarm](053-alarm.md) | Everyday Logic | 2 |
| 54 | `sprinkler` | [Sprinkler](054-sprinkler.md) | Everyday Logic | 2 |
| 55 | `elevator` | [Elevator Door](055-elevator.md) | Everyday Logic | 2 |
| 56 | `museum` | [Museum Case](056-museum.md) | Everyday Logic | 3 |
| 57 | `sump` | [Sump Pump](057-sump.md) | Everyday Logic | 3 |
| 58 | `coop` | [Coop Door](058-coop.md) | Everyday Logic | 3 |
| 59 | `fridge` | [Fridge Beep](059-fridge.md) | Everyday Logic | 2 |
| 60 | `fire` | [Fire Panel](060-fire.md) | Everyday Logic | 3 |
| 61 | `safe` | [Safe Lock](061-safe.md) | Everyday Logic | 4 |
| 62 | `buzz` | [Quiz Buzzer](062-buzz.md) | Everyday Logic | 4 |
| 63 | `veto` | [Veto Vote](063-veto.md) | Everyday Logic | 7 |
| 64 | `demux12` | [1:2 DEMUX](064-demux12.md) | Routing | 3 |
| 65 | `enc42` | [4-to-2 Encoder](065-enc42.md) | Routing | 2 |
| 66 | `prienc` | [Priority Encoder](066-prienc.md) | Routing | 4 |
| 67 | `dec24` | [2-to-4 Decoder](067-dec24.md) | Routing | 6 |
| 68 | `mux41` | [4:1 MUX](068-mux41.md) | Routing | 13 |
| 69 | `crossbar` | [2×2 Crossbar](069-crossbar.md) | Routing | 7 |
| 70 | `aoi` | [AND-OR-Invert](070-aoi.md) | Routing | 3 |
| 71 | `oai` | [OR-AND-Invert](071-oai.md) | Routing | 3 |
| 72 | `dec24en` | [Decoder with Enable](072-dec24en.md) | Routing | 10 |
| 73 | `gt1` | [Greater Than (1-bit)](073-gt1.md) | Arithmetic | 2 |
| 74 | `lt1` | [Less Than (1-bit)](074-lt1.md) | Arithmetic | 2 |
| 75 | `eq1b` | [Equal (1-bit, built)](075-eq1b.md) | Arithmetic | 5 |
| 76 | `comp1` | [1-bit Comparator](076-comp1.md) | Arithmetic | 5 |
| 77 | `ha-noxor` | [Half Adder, No XOR](077-ha-noxor.md) | Arithmetic | 6 |
| 78 | `halfsub` | [Half Subtractor](078-halfsub.md) | Arithmetic | 3 |
| 79 | `fullsub` | [Full Subtractor](079-fullsub.md) | Arithmetic | 7 |
| 80 | `gt2` | [2-bit Greater-Than](080-gt2.md) | Arithmetic | 8 |
| 81 | `lt2` | [2-bit Less-Than](081-lt2.md) | Arithmetic | 8 |
| 82 | `eq3` | [3-bit Equality](082-eq3.md) | Arithmetic | 8 |
| 83 | `neg2` | [Negate (2-bit)](083-neg2.md) | Arithmetic | 1 |
| 84 | `cla1` | [Carry Lookahead Bit](084-cla1.md) | Arithmetic | 4 |
| 85 | `inc4` | [Nibble Incrementer](085-inc4.md) | Arithmetic | 6 |
| 86 | `addsub2` | [2-bit Subtractor](086-addsub2.md) | Arithmetic | 10 |
| 87 | `mul2` | [2×2 Multiplier](087-mul2.md) | Arithmetic | 8 |
| 88 | `add3s` | [3-bit Adder (sampled)](088-add3s.md) | Arithmetic | 12 |
| 89 | `gray2` | [Gray Code (2-bit)](089-gray2.md) | Codes & Detectors | 1 |
| 90 | `gray3` | [Gray Code (3-bit)](090-gray3.md) | Codes & Detectors | 2 |
| 91 | `even3` | [Evenness of 3 (XOR box)](091-even3.md) | Codes & Detectors | 3 |
| 92 | `xnor4chain` | [XNOR Chain](092-xnor4chain.md) | Codes & Detectors | 3 |
| 93 | `busparity` | [Bus Parity](093-busparity.md) | Codes & Detectors | 4 |
| 94 | `onehot3` | [Exactly-One Detector](094-onehot3.md) | Codes & Detectors | 9 |
| 95 | `zero4` | [All-Zero Detector](095-zero4.md) | Codes & Detectors | 4 |
| 96 | `allone4` | [All-One Detector](096-allone4.md) | Codes & Detectors | 3 |
| 97 | `seg-a` | [7-seg A](097-seg-a.md) | Seven Segments | 7 |
| 98 | `seg-b` | [7-seg B](098-seg-b.md) | Seven Segments | 7 |
| 99 | `seg-c` | [7-seg C](099-seg-c.md) | Seven Segments | 3 |
| 100 | `seg-d` | [7-seg D](100-seg-d.md) | Seven Segments | 12 |
| 101 | `seg-e` | [7-seg E](101-seg-e.md) | Seven Segments | 5 |
| 102 | `seg-f` | [7-seg F](102-seg-f.md) | Seven Segments | 8 |
| 103 | `seg-g` | [7-seg G](103-seg-g.md) | Seven Segments | 9 |
| 104 | `dbg-not` | [Broken Inverter](104-dbg-not.md) | Debug Ward | 1 |
| 105 | `dbg-swap` | [AND/OR Swap](105-dbg-swap.md) | Debug Ward | 1 |
| 106 | `dbg-notmiss` | [Missing Inverters](106-dbg-notmiss.md) | Debug Ward | 5 |
| 107 | `dbg-tied` | [Tied Inputs](107-dbg-tied.md) | Debug Ward | 1 |
| 108 | `dbg-carry` | [Swapped Sum/Carry](108-dbg-carry.md) | Debug Ward | 2 |
| 109 | `dbg-nandx` | [NAND-XOR Fault](109-dbg-nandx.md) | Debug Ward | 4 |
| 110 | `dbg-maj` | [Missing Term](110-dbg-maj.md) | Debug Ward | 5 |
| 111 | `dbg-muxsel` | [Inverted Select](111-dbg-muxsel.md) | Debug Ward | 4 |
| 112 | `dbg-dec` | [Decoder Typo](112-dbg-dec.md) | Debug Ward | 6 |
| 113 | `dbg-par` | [Flipped Parity](113-dbg-par.md) | Debug Ward | 3 |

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
