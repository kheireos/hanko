// Shared knots: losing a seal, and losing the trial.

// A wrong stamp, point or presentation. Callers return to their statement loop,
// which checks for cred <= 0 and diverts to game_over.
=== penalty ===
~ cred = cred - 1
@penalty
@pose judge normal
->->

=== game_over ===
@endcross
@verdict guilty
JUDGE: The court has heard enough. The defendant is found guilty. #id:common.over.001 #via
HARU: Ollie. Ollie! No. That's not how this ends. #face:outrage #id:common.over.002
HARU: Close your eyes. We go back to where it went wrong, and this time you listen. #face:soft #id:common.over.003
-> back

= back
~ cred = 5
~ retrial = true
@retry
-> checkpoint
