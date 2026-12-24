// HANKO! — story entry. All VARs live here; each case is INCLUDEd below.
//
// Conventions (see docs/design.md):
//   SPEAKER: text #id:c1.scene.001        every spoken or narrated line has a unique id
//   [word] tokens in Japanese lines        fade as the player learns them (src/learn/vocab.ts)
//   #en:Haru's translation                 ^word^ marks a word her translation needed and the Japanese hasn't;
//                                          ^He:who^ also names what the script calls it when it's pointed at
//   One id, one text: never {a|b} inside a line, or it can't be translated (lang/README.md)
//   #via                                   said in Japanese, shown in Haru's English
//   #stmt                                  a testimony statement (stays up for the controls)
//   #solo                                  Haru is away: no translation; #en is Ollie's guess
//   @command lines                         see src/game.ts runCommand
//   @day 6/14 6/15                         a night passes, inside a case: goes just before the new day's @bg
//   + [@next] / [@prev] / [@press] / [@present] / [@point] / [@hint]
//                                          cross-examination controls (drawn as a control bar)
//   + [@name]                              the court wants a person: sets `presented` to a profile id
// The files keep the numbers they were written under: the snow case (case7) plays sixth and the
// hashi case (case6) seventh. Case 8 is the new court's case number one, and is shown as "Case 1".
//   + Look: / Talk: / Move: …              investigation actions (drawn as a grid)

VAR case_n = 1
VAR in_trial = false
VAR objective = ""
VAR evidence = ""
VAR profiles = ""
VAR presented = ""
VAR pointed = ""
VAR cred = 5
VAR retrial = false
VAR stmt = 1
VAR stmts = 1
VAR checkpoint = -> start

// Case 1
VAR c1_trap = false
VAR c1_alibi = false
VAR c1_tag_read = false
VAR c1_x1_pressed = 0
VAR c1_glass = false
VAR c1_asked = false

// Case 2
VAR c2_family = false
VAR c2_kota_met = false
VAR c3_kuroda_met = false
VAR c3_flowers = false

INCLUDE common.ink
INCLUDE case1.ink
INCLUDE case1_trial.ink
INCLUDE case2.ink
INCLUDE case2_trial.ink
INCLUDE case3.ink
INCLUDE case3_trial.ink
INCLUDE case4.ink
INCLUDE case4_trial.ink
INCLUDE case5.ink
INCLUDE case5_trial.ink
INCLUDE case7.ink
INCLUDE case7_trial.ink
INCLUDE case6.ink
INCLUDE case6_trial.ink
INCLUDE case8.ink

=== start ===
-> c1_start
