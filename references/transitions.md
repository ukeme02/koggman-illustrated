# Transitions in the locked Koggman style

Keep the canonical rig, palette and source-built environments. A transition should carry an action or idea into the next shot. Preserve approved masters when developing a new edit.

For each important change of location, scale or explanation, record the outgoing object/action, the incoming object/action, camera endpoint, overlap duration and sound cue in the shot plan. A clean action cut is still useful; do not apply a visible effect to every cut.

- **Match cut:** keep a recognisable shape, object or motion in the same screen region. For example, a phone's waiting indicator becomes a queue diagram; a router LED becomes a packet entering a cutaway. The next frame must clarify the comparison rather than suggest a false physical transformation.
- **Foreground wipe:** move the camera or a motivated actor/prop behind a doorframe, shelf or passing object. Replace the set while it occludes the frame. Keep the actor/prop attached and the direction consistent; avoid an unrelated graphic bar.
- **Directional whip:** a brief pan follows a real action into a new view. Typically a few frames are enough; choose the duration from readability and intent rather than a universal preset. Avoid smearing the word, button or useful result the viewer needs to see.
- **Audio bridge:** let George's connected thought or the next environment's ambience lead the cut. The bridge should explain why the location changes. A quiet sound bridge is often enough; every cut does not need a whoosh.
- **Scale change:** move from a real object to a clear illustrated cutaway, then return to the same object/action. Preserve orientation and one visual anchor so the mechanism is easy to follow.

Drive the effect with the scene's deterministic frame clock. Inspect the outgoing, first overlap, middle overlap and settled incoming frames. Check foreground ordering, namespaces for duplicate SVG masks/gradients, prop contact and contrast. A hidden cut must not expose a frame of an empty set or duplicate a character.

`runtime/Transitions.tsx` supplies a frame-clock-driven `ForegroundWipe` and `MatchedBlend`. Give every wipe a unique `id` and use independently namespaced gradient/mask IDs inside its previous/current scenes. Pass progress derived from `(frame - start) / duration`; render real scene content in both slots. Pick the occluder because a doorframe or shelf belongs in the action. The helper is not a substitute for planning the camera endpoint and the incoming composition.

Cut or land an effect on its visible event; keep effects beneath speech. Use anticipation, contact and settling for the actors independently of the camera transition. Ending a transition in an unchanged pointing loop does not create a new story beat.
