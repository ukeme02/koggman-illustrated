# Drawing, perspective and depth

The canonical renderer is `runtime/Actor.tsx`; `Art.tsx` supplies props and the FK adapter. The upstream rig is unchanged. Koggman's original identity is warm brown skin, black curly hair, sparse chin marks, light blue shirt, continuous blue jeans and black shoes. Mouth stays closed. Use straight bone segments and simple attached mittens. The worked supporting actor changes shirt and glasses while keeping the same geometry.

Use teal/navy structure, warm wood, cream highlights and local amber light. Coral marks an error or caution. Light comes from a visible lamp, window or screen. Keep one dominant subject, a sharp contact plane, softer distant architecture and occasional foreground framing. Do not blur the useful text or the hand action. Source-built scenery can be cached for rendering, but a generated flat backdrop is not a substitute for editable geometry.

`example/Scene.tsx` uses `P([x,y,z]) = [cx + focal*x/z, horizon + focal*(eye-y)/z]`. Build the floor, desk, keyboard and shelves through that same projection. Verticals stay upright. Rotated objects may use different vanishing points on the same horizon. Actors scale uniformly with depth and meet the same floor. Do not combine top-down furniture with a frontal character at a contradictory eye level.

Stage contacts from the known FK pose. The mouse footprint in the example lies inside the projected desktop; this positions a prop to a reachable pose rather than replacing the skeleton with IK. Palm-parent held items. Use anticipation, decisive action and settling, with planted stationary feet. A walking shot needs its own foot-contact review; the stationary proof does not validate every gait or a new back view.

PTZ supports the story: a push reveals a failed result; a pan follows the moving object; a wide shows why two things differ. Use a newly drawn view for a new angle. Avoid arbitrary roll, permanently slanted sets and random zooms. Different shot sizes should communicate different information, not repeat the same gesture.
