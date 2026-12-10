V3.2.0 - NEW MYTHIC: GAROU (One Punch Man) + COSMIC GAROU
  Fighter #112. Mythic (36,000 coins / 1,800 gems). Water + Void. Archetype: Trickster (in Cosmic form his hits steal life).
  Files: js/30-garou-art.js (sprites), js/31-garou-moves.js (moves + passive), js/32-garou-cosmic.js (transformation, aura, cast-in).
  Also touched: js/11c (roster row, kit, quote), js/19a (design rows), js/12 (transformation quote), js/22 (bot-vs-bot calibration 0.47), index.html.
  BASE: silver-white spiked hair, blood streak, ragged red cloth, black gi.
  - Special  WATER STREAM ROCK SMASHING FIST: flowing-water stance (brief invulnerable counter window), he flows in on a water ribbon,
             three circular palm sweeps inside a whirlpool, then the rock-smashing fist (cracks, flying rocks, water crown).
  - Ultimate ROARING AURA SKY RIPPING FIST: a water-and-wind tornado carries him through the rival, a rising palm lofts them,
             then a falling strike tears a hole in the sky above them.
  COSMIC GAROU (Cosmic Fear Mode, the form): black skin mapped with a glowing star chart, rim-lit black spikes, white glowing eyes and grin,
  two ghost arms, glowing red cloth. Cinematic: world dims, star chart draws itself, light shaft, cosmic cracks, floating rubble, black flame, flash.
  - Aura: black flame with cream rim-light, violet streaks, orbiting stars, ground ripple.
  - Passive: cosmic radiation pulse (every 2.6 s) burns rivals standing within 190 px.
  - Special becomes the starlight version (void impact, floating rocks). Ultimate becomes ALL LIFE ERADICATION FIST:
    star chart + ghost arms, 14 hyperspace portals with fists punching out of them, a storm of consecutive normal punches,
    then a black-hole fist that detonates in a supernova.
  Balance: ~46% win rate in 128 simulated bot-vs-bot fights against 16 strong fighters (mostly Mythics).
  Cosmic Garou is the one fighter whose sprite shows a face (the grin is the character). Set GAROU_FACE=false in js/30-garou-art.js to hide it.

V2.12.3 - Cache-busting: every script/stylesheet is now loaded with a version tag so browsers/apps cannot keep serving old cached game files (old fighter looks, old layout). Audited all screens (home, campaign, picker, shop, versus, modes, spin, Bot vs Bot, fights): no old-look portraits remain.

V2.12.2 - FIX: on app start the home screen showed the OLD fighter look (eyes, plain frame) until you re-entered it; it now redraws once everything has loaded.

V2.12.1 - FIX: home screen buttons no longer overlap the coin/gem bar on phones (7 buttons now fit in short landscape screens).

V2.12.0 - 6 NEW AREAS / 36 NEW LEVELS (campaign is now 34 areas / 204 levels)
 29 Thunder Peak Monastery (boss SASUKE), 30 Sakura Moon Palace (boss BYAKUYA), 31 Infinity Castle (boss MUZAN KIBUTSUJI, low gravity),
 32 Twin Sun Plains (boss FRIEZA), 33 Cursed Metro Ruins (boss YUTA), 34 Moon Rabbit Realm (boss KAGUYA OTSUTSUKI, low gravity - the new TRUE final boss).
- Each has its own painted scenery (js/24-new-areas.js), living anime atmosphere (recipes appended to js/23), story, boss quote, hazard colour, 6 levels
  (standard, low-gravity, swift foes, champion duel, armored foes/meteors, boss). They are also available in Versus, Bot vs Bot, Boss Rush and Survival once unlocked.
- Bosses are harder than AINZ (the old final boss). Difficulty keeps ramping past level 168.

V2.11.0 - AREA OVERHAUL (anime vibe)
- All 28 areas now have living, anime-style scenery: glowing suns/moons with god rays and lens flares, cel-shaded drifting clouds,
  twinkling stars + shooting stars, auroras, lightning with sky flashes, lighthouse beam, fireworks, hover-car trails, code rain,
  black-hole vortex, spinning cogs/dials, rising embers, petals, leaves, snow, fireflies, bubbles, lanterns, runes, sparkles.
- Automatic bloom glow on windows, lava, neon, crystals and lanterns; glowing ground edge; foreground bokeh for depth;
  per-area colour grade and vignette.
- New file js/23-area-atmosphere.js (edit the RC recipe table to retune any area). Quality: High = full, Medium = half particles, Low = original look.
- If anything fails, it switches itself off and the original backgrounds return.

V2.10.0 - NEW MODE: BOT VS BOT (js/22 new; 7 small hook lines in js/12, script tag in index.html, CSS at the end of css/brawl.css)
 - Home > "Bot vs Bot": pick ANY two fighters (owned or not) and ANY area (locked or not), then just watch two AI bots fight.
 - STATS: Balanced (default) gives both bots the same health, KI pool, KI costs, defence and speed, plus a per-fighter power multiplier (CAL table in js/22) that was tuned by
   simulating thousands of fights, so no fighter is overpowered. "Original" uses each fighter's real stats. The campaign damage bonus that Player 1 normally gets is cancelled.
 - SMART AI (BBX.think in js/22, runs after the normal CPU brain): reads incoming shots, bombs, beams, strikes, dashes and casts; blocks (and holds guard while a foe swings),
   dodges (usually THROUGH melee, away from shots) with a human-like reaction time and the odd miss, jumps beams, punishes stunned / frozen / recovering foes, never swings into a counter
   stance or a dodge, hops over blockers (cross-up), saves guard when it is low, powers up when it has spare KI, and only charges KI when nothing can hurt it.
 - Options: Stats (Balanced/Original), AI (Normal/Smart/Genius), Time (60/90/120s), Endless (random new fight every few seconds). In a fight: speed bar (1/2 x, 1x, 2x, 3x; keys 1-4), pause button as usual.
 - Result screen shows health left, damage, blocks, dodges, specials, ultimates and transforms for both bots. No coins or progress are touched.
 - To retune balance later: BBX.sim(a,b) runs a fight with no drawing; adjust the CAL table in js/22.

V2.9.7b - Mahoraga face redone (js/19b mhf): blank pale face with raised ridge, NO eyes, no blush or brows, masculine face shading (js/19b paint treats MIMIC as male), fingers over the sides.
V2.9.7 - Mahoraga wheel stays ABOVE his head, spinning, but is now flat halo seen from slightly above (horizontal "-" shape with 3D depth) (js/20 BBMAH.over + kv option, hook in js/12 body draw). Ultimate/cinematic wheels unchanged.
V2.9.6 - Mahoraga wheel set to a clean halo angle (no sideways lean, ~33 degree view); ultimate overlay wheel smaller and higher.

V2.9.5 - GOKU HAIR (less emo) + MAHORAGA WHEEL POSITION
 - js/19b: removed the smooth dome and long fringe; short sharp bangs keep the forehead visible and a front row of spikes forms the crown.
 - js/20: the wheel now floats higher above his head, leans sideways in 3D (new s.lean) and is viewed from a steeper angle, so it reads as a tilted disc instead of a flat ring lying on his head.

V2.9.4 - GOKU HAIR + UI FIXES
 - js/19b: Goku hair rebuilt from the reference art. Base = swept black spikes with grey slivers and a tall top spike; Ultra Instinct = crown of tall silver-blue blades with white edges and dark steel cores over a dark slate dome.
 - js/15: the Ultra Instinct auto-dodge flash used pure additive white and blew the screen out on every hit; it is now a soft silver (fewer, fainter afterimages) and the blink refuses a non-finite position.
 - js/13, js/17: glow helpers built '#fff'+'00' (not a valid colour) which threw inside effects and killed them mid-draw; short hex colours are now expanded safely.

V2.9.3 - MAHORAGA (wheel + sword)
 - js/20: the Wheel of Dharma is now a lit, perspective-projected 3D object (bevelled ring, spokes through the ring, handle spheres, hub dome, specular glints, tilted and rolled).
 - js/21: new two-handed sword rig. Special + Ultimate: sword is gripped by both hands (two-bone arms), wind-up lean, lunge and squash, swept smear along the real blade path,
   blade bites into the ground, hits fire the frame the blade lands. Ultimate: overhead cleave, rising cut, leaping overhead slam.
 - js/12: 3 small hooks (body pose from BBMAH.pose, hand circles hidden while he holds the sword).

BALL BRAWL v21.13 - MAHORAGA ABILITIES REDESIGNED, CANON + ANIME (js/21 new; js/14, js/20)
  * SPECIAL "Sword of Extermination" (replaces BBSIG.H.exterminate): the exorcism blade is conjured from golden-white light: huge cleaver, serrated edge, vajra guard, ring pommel. Wheel clicks during the wind-up, one overhead cleave with afterimages and a slash arc, then an anime impact frame (speed lines, flash, dark tint), a ground ring and rising golden sparks.
  * ULTIMATE "Wheel of Dharma" (replaces BBSIG.H.u_MIMIC): a big wheel above him turns through all 8 notches (click, ring and one lit sphere per notch) under a dark vignette, ends with a white impact frame (adaptation complete), then three cuts of the sword: cleave down, rising cut, giant final slam with a pillar of light. Same damage budget as before (3 hits: 30% / 30% / 40%).
  * His small idle wheel hides while the big ultimate wheel is out. Fix: wheel flash ring no longer throws (js/20).

BALL BRAWL v21.12 - MAHORAGA: MYTHIC TIER, ADAPTATION PASSIVE, ANIME WHEEL + FACE (js/20 new; js/04, 11, 12, 14, 17, 19a, 19b)
  * PASSIVE (js/20, hook in js/12 hurt): each time Mahoraga is hit there is a 30% chance he adapts to that attack. The wheel spins up and flashes ("ADAPTED!"). The triggering hit still lands; from then on that attack deals no damage to him for the rest of the match.
    One "attack" = attacker + (basic attack | the special/ultimate being cast, by name; js/12 cast() now stores f.cn). Damage-over-time ticks stop once he has adapted to any ability of that attacker. Change BBMAH.CHANCE in js/20 to tune.
  * WHEEL: new anime-style Wheel of Dharma (bronze-gold ring, 8 spokes, raised hub, 8 handles ending in spheres) hovering above his head as a tilted halo. Slow idle spin, fast spin on adaptation, one sphere lights per adaptation, brighter in his transformed form. Also shown in the menu stage. The ultimate aura, Dharma special and cinematic now use the same wheel.
  * FACE (js/19a, js/19b 'mhf'): pale face, long central ridge, forehead creases, two hands pressed on the sides; no mouth. Bald head, horns removed.
  * TIER + STATS (js/11): now MYTHIC (36000 coins / 1800 gems). HP x1.95, damage x1.1, speed x1.0, defense x1.12, KI 120, special 30, ultimate 68, transform 60.

BALL BRAWL v21.11 - GOKU REWORK + FACELESS PICKER (js/12, js/15, js/19a, js/19b)
  * FACELESS PICKER: portraits (fighter picker, home, shop, spin, HUD corners) still showed eyes because thumb() in js/12 hard-drew them over the sprite. It now follows BBAN.faceless, and its cache is keyed to the sprite so stale portraits are rebuilt.
  * GOKU OUTFIT: new 'gk' outfit style (js/19b): mostly orange gi, small blue undershirt V-neck with lapel folds, blue obi with knot, Turtle School emblem. Replaces the blue-X strip.
  * GOKU HAIR: new 'gk' (black) and 'gu' (silver) hair styles (js/19b): redrawn from reference art: chunky asymmetric spikes swept sideways over a rounded dome with four pointed bangs ('gk'); tall curved silver blades with white edges and blue-grey cores ('gu'). Goku's sprite is drawn at 82% inside the canvas (js/19b paint) so his spikes have room. Replaces the generic helmet with a zigzag line. Rows updated in js/19a (GOKU in BBDES and BBFORM).
  * ULTRA INSTINCT FORM: silver hair, keeps the orange gi (canon) with silver ki edges. Aura (js/15) now has an indigo rim, three flame layers, a light shaft and sparks so it shows on bright skies. Cinematic overlay is calmer and flashes when the hair turns silver; the power-up title block is moved above Goku (one line in cineTxt, js/12).
  * To reuse the styles on another fighter, set hs=gk/gu and os=gk in js/19a.

BALL BRAWL v21.10 - UNIFORM TRANSFORM COST + LEFTOVER-EFFECT FIX (js/12, js/13)
  * Transformations have no cooldown timer, and every fighter now pays the SAME KI cost to transform (TFC = 100 in js/12), whatever their max energy (fighters with less than 100 max energy are raised to 100 so they can always afford it); the per-fighter tx values in js/11 are no longer used. Special and Ultimate costs are unchanged.
  * BUG FIX: leaving a match (Training, Versus, Campaign, any mode, Menu, Restart) right after an ability left its particles, comic text, impact-frame overlay and slash lines frozen in memory, and they reappeared in the next fight. Cause: those lists live outside the match object and were only cleared while a match was running. New clearFX() in js/12 wipes them whenever a match ends or begins, and every frame while no match is running; BBSIG.clear() (js/13) also empties the signature-skill entity list.

BALL BRAWL v21.9 - PERMANENT TRANSFORMATIONS
  Once a fighter transforms, the form lasts until the match ends (no 18s timer, no power-down). HUD shows FORM ACTIVE / ACTIVE.

BALL BRAWL v21.8 - ELITE TRANSFORMATION AURAS (js/19c)
  Every fighter's form now gets: light pillar, pulsing rim light, rising energy wisps, double energy helix, ground shockwaves with glowing cracks, plus a signature effect per aura type (flame sparks, forked lightning, orbiting ice shards, shadow tendrils, angelic halo + god rays, water orbit, tornado arcs, spirit flames, sand storm, rune hexagon, orbiting planets). The transform cinematic adds converging particles, a star flare, ground ripples and a colour-tinted flash.

BALL BRAWL v21.7 - FACELESS FIGHTERS
  Eyes, brows, nose, mouth and eye/mouth-bound marks (whiskers, tears, glasses, eyepatch, fangs) are no longer drawn. Hair, outfits, auras, transformations and effects are unchanged. To bring faces back, set FACELESS=false in js/19b-anime-engine.js.

BALL BRAWL v21.6 - BUTTON FIX, CANON BOSSES, SAITAMA CAPE, DESIGN PASS
  * Boss levels in areas 23-28 (138,144,150,156,162,168) had no boss-quote data, so tapping them in Levels did nothing and their intros threw errors. Added the data plus a safe fallback (js/12).
  * All 28 campaign bosses are now canon characters matching the model they wear (BROLY, GAARA, ESDEATH, AKAINU, ... AINZ OOAL GOWN) with fitting epithets; duplicate models removed. Campaign hero button and opponent line now show canon names, not old internal ones.
  * Saitama's cape now flares from the shoulders and stays above the ground line (js/19b), with a cape collar.
  * Design pass (js/19a-19c): nose on every fighter; canon left/right details (Kakashi/Sanji/Deidara hidden left eye, Zoro earrings+scar, Todoroki split hair + burn, Luffy/Tanjiro/Kenshin scars); Gaara eye rings + kanji + no brows; Ace's own hat; Toji mouth scar; Piccolo turban/antennae/ears; Genos black-sclera eyes; Laxus headphones; Byakuya kenseikan; Lee thick brows; Sukuna 4 eyes; Lucy side ponytail; human Kurama with Yoko form.

BALL BRAWL v21.5 - NO GIANT FIST IN ULTIMATE INTROS (js/17)
  The fullscreen giant fist/arm that appeared in the ultimate cast-in (T.fist: Luffy, Saitama, All Might, Atlas, Genos, Jotaro, Kenshiro) is removed. Those intros keep their speed lines, energy glow, impact flash and shout text. Fighters' own in-world punches/arms are unchanged.

BALL BRAWL v21.4 - CANON DETAIL PASS (js/19a, 19b, 19c)
  SAITAMA: yellow jumpsuit + white cape (was skin-coloured with a red bow), same in Serious form. KAKASHI: slanted headband covering the left eye (eye hidden until transformed). TANJIRO: checker haori pattern. LUFFY: X chest scar.
  New accessory tokens in js/19b (add them to any fighter's acc column in js/19a): cape, chk (checker), xs (X scar), hbd (slanted headband over left eye).

BALL BRAWL v21.3 - TRANSFORMATION REWORK (js/19b, js/19c)
  AURA: the thin sideways starburst is replaced by a tall anime flame crown: three merged, swaying flame sheets (form colour, accent, white core) rising from the shoulders, tallest in the middle. Gold light bars and dark smoke blobs are toned down so they no longer cover the face.
  HAIR: spiky forms get taller hair (+16%), light highlight strands, and a tighter glow rim. The glow no longer shows as a square box at the sprite edge (Akuma, Madara, Kaido...). Wide styles (mane, long-spiky, super-spikes) are narrowed so they no longer clip.
  CLOTHING: every form gets glowing seams in a light version of its trim colour and a torn, ragged hem.
  EYES: transformed eyes are fiercer (angled brows, narrower), with a bright power-trail streak off each outer corner on top of the existing glow.

BALL BRAWL v21.2 - MASCULINE CHARACTER DESIGNS (js/19b, js/19c)
  PROBLEM: every fighter shared one soft template (pink cheek blush, lash flicks, big double-sparkle eyes, thin brows, bow-like collar flaps, forehead sparkle, bob/wavy hair), so male fighters read as female.
  FIX: gender map in js/19b (FEM = 14 female fighters, NEU = Mimic, Kitsune, Spectra, Rimuru, Whis, Saitama; everyone else is male). Male fighters now get: no blush, jaw + brow-ridge shadow and a nose line, an open V-neck collar with angular lapels instead of the bow-like flaps, bob/bun/wavy hair converted to spiky styles and long/ponytail/side-sweep hair with a spiky fringe instead of a smooth cap, no forehead sparkle.
  EYES (js/19c): male eyes are shorter and firmer, single small highlight, no lash flick, no lower-lid curve, brows ~55% thicker and set lower, flatter mouth. Female and neutral fighters are unchanged.
  Edit FEM / NEU near the top of js/19b to move a fighter between looks.

BALL BRAWL v21.1 - WEBVIEW-PROOF TAPS (js/12)
  Menu buttons (Back, Levels, Start/Final Level, tabs, shop...) could miss taps inside wrappers like AppMint (Android WebView / WKWebView) because the WebView cancels a press after tiny finger drift. A press is now kept and activated on pointerup, on touchend after a pointercancel, or on a plain click; real scrolls/drags are still ignored. The fullscreen/landscape request no longer re-fires on every tap (max 3 tries), which avoided mid-tap layout reflows.

BALL BRAWL v21 - ANIME OVERHAUL (js/19a, 19b, 19c + edits in js/12 and js/14)
  HANDS: the spinning/orbiting hands during Ultimates and Specials are gone. 'flur' is now a proper two-fist barrage (straight pistoning punches with after-images and speed lines). New poses: 'slash' (draw-cut with blade-light arc, sword users) and 'charge' (cupped ki-gather, Dragon Ball users). 'up' is now one fist raised. UPOSE (js/14) remaps sword fighters to slash and ki fighters to charge.
  DESIGNS: all 111 fighters + all 111 forms are repainted from a design database (js/19a): canon skin/hair/eye colours, anime hair styles (spikes, flame, long, ponytail, twintails...), outfits (gi, armor, robe, coat, uniform...), headbands/hats/goggles/scars/whiskers/horns/ears etc.
  EYES: live anime eyes (js/19c): gradient iris, double highlights, lash flick, brows by character type, plus Sharingan, Mangekyo, Rinnegan, Byakugan, Six Eyes, slit and blank-glow eyes.
  TRANSFORMATIONS: each form has its own aura type (flame, lightning, golden rays, ice, dark smoke, water, wind, spirit, sand, psychic, cosmic, blood) with tall anime flame crowns; the transformation cinematic now has converging speed lines, energy pillar, rising rocks, ground cracks, shockwave rings, white flash and lightning. Forms get a glowing hair rim in their aura colour.
  CAST FX: every cast pose now has converging energy streaks, a floor glyph ring and rising sparks.
  Edit designs in js/19a (BBDES = base look, BBFORM = form look).

BALL BRAWL v20 - CANON ULTIMATES (js/17-canon-cinematics.js, js/18-canon-finishers.js)
  CINEMATICS: the 1.5 s intro before every ultimate used to be one shared look. All 111 fighters now have their own canon intro (Sharingan/Mangekyo, Rinnegan, Six Eyes, Byakugan, drawn sword flashes, fist smashes, ki-aura columns, time-stop clock, lightning storms, elemental vortexes, magic circles, Eight Gates, constellations, shadow armies, domain lotus, reality cracks, Gate of Babylon, puppet strings, Dharma wheel, Gurren drill, erasure...) plus the character's own shout. Edit CIN at the bottom of js/17 to retune any fighter.
  FINISHERS: Jotaro (Star Platinum stand + ORA barrage), Kenshiro (Hokuto jabs, Big Dipper, "you are already dead", burst), Zeno (white erasure sphere) and Giorno (Gold Experience Requiem butterflies + MUDA + Return to Zero ki drain) have new hand-made ultimates. Same damage budget as before.

BALL BRAWL v19.3 - GUI TAP/INPUT FIXES (js/12, css/brawl.css)
  TAPS: menu buttons (Campaign, Levels, tabs, shop, etc.) now activate on pointer-up from the element that was pressed, so a re-render, small finger drift, scroll nudge or fullscreen/rotation reflow between press and release can no longer swallow the tap. Normal clicks/keyboard still work. A failing sound or action can no longer block a button.
  FULLSCREEN: the auto-fullscreen/landscape request now happens on release instead of press (it reflowed the layout mid-tap on the first touch).
  SCROLL: menus keep their scroll position when they redraw (tapping an area tab no longer jumps the tab bar back to the start).
  CAMPAIGN: opens on the area of your next level (with its tab scrolled into view) instead of always area 1.
  CSS: touch-action:manipulation, no text selection/callout on menu controls, button children no longer steal the tap target.

BALL BRAWL v19.2 - SAITAMA COUNTER FIXES (js/16, js/12, js/01)
  No extra arm: the counter wind-up and punch now move his OWN round gloves (through f.hov); only a smear and ghost gloves are drawn behind the fist.
  The blood-red aura and the teleport-behind counter now start ONLY when the Special ability is used (BBSAI.stance, hooked into special() in js/12) and last CTR.stance seconds (9). Plain transformation keeps the original orange aura and has no counter.

BALL BRAWL v19.1 - SERIOUS SAITAMA REWORK + DAILY SPIN LAYOUT FIX (js/16, js/12, js/01, css/brawl.css)
  AURA: transformed Saitama now burns with a dark blood-red aura (crimson halo, black-red smoke, flame tongues, embers, red lightning); his form colours, transformation cinematic and ultimate effects are red too. BBSAI.aura in js/16, hooked from aura() in js/12.
  COUNTER ("TOO SLOW."): while transformed, ANY hit aimed at him (punch, skill, projectile, beam) makes him teleport directly behind the attacker. The attacker is frozen for a beat, his rear arm STRETCHES back (rubber wind-up, red energy gathers on the fist), then snaps forward in one huge punch (ZUDOOOM!!, impact frame, shockwaves, floor cracks). Not triggered by damage-over-time, counters, or during cinematics / ultimates. Tune CTR (W, P, cd, reach, dmg, kb, stun) near the end of js/16; hook is BBSAI.counter() called from hurt() in js/12.
  DAMAGE: Serious-mode damage bonus x1.5 -> x2.1 (hurt() in js/12), transformed special 55 -> 85, flurry hits 6 -> 9, Serious Table Flip damage x2.3 -> x3.1.
  VISUAL: the yellow hair-spike crown is no longer drawn on bald Saitama.
  DAILY SPIN: on short phone screens the right-hand panel overflowed (covered the coin counter, cut off the drop rates). It is now compact and the drop rates use two columns (end of css/brawl.css).
  RENDER: canvas composite/alpha/shadow state is reset at the start of every frame (js/12 render()).

BALL BRAWL v19 - 6 NEW AREAS (LEVELS 133-168) + MUCH HARDER HIGH LEVELS (js/12, js/16)
  NEW AREAS (campaign is now 28 areas / 168 levels, each with its own bosses, story, hazard colour, ambient particles and arena-matched Saitama rocks):
   23 Glowshroom Marsh (boss MARSH HYDRA), 24 Warlord Bastion (WARLORD KAGEMARU), 25 Starfall Desert (STARFALL COLOSSUS), 26 Quantum Datacore (DATA SOVEREIGN), 27 Shattered Heaven (FALLEN ARCHANGEL, low gravity), 28 Omega Singularity (OMEGA SINGULARITY, true final boss, low gravity).
  DIFFICULTY: enemy health/damage now ramp hard after level 30 (tune in DIF near lvl() in js/12), enemy speed cap 1.5, extra elite foes from level 60, bosses scale the same way. Upgrades are capped at 10 per stat (the old shop already showed MAX at 10; the cap is now enforced).
  Measured with AI-hero simulations (4 fighters): levels 50-55 ~56% win with max upgrades (~35% half upgrades, ~12% none); levels 75-80 ~25%; 100-103 ~33%; 130s ~29%; 160s ~22% - so levels 50+ need near-max upgrades. Levels 1-25 stay easy.
  Ambient particle colours now defined for every area (areas 19-22 had none).

BALL BRAWL v18.3 - SERIOUS TABLE FLIP + ARENA-MATCHED ROCKS + BETTER SERIOUS PUNCH (js/16, js/14, js/12)
  Serious Mode ultimate is now named SERIOUS TABLE FLIP (cinematic title + pop text).
  Rocks are now slabs of the CURRENT area's own floor, built from that area's palette and design (turf on dirt in Dojo/Jungle, snow-capped ice, glowing lava/neon seams, orange plates in the Foundry, crystal/ooze, etc.).
  Each slab rises straight out of its own dark socket (hole in the floor with chipped lips), hangs on torn-ground strands, does a full table-flip turn on the way up, and every socket is joined to the impact point by a floor crack. At the end each slab drops back into its socket and crumbles into rubble.
  Normal-form ultimate (Serious Punch) reworked: floor pebbles lift during the wind-up, inverted impact frame, light pillar, sky-splitting slashes, arena-coloured crater + debris, and the foe is blasted across the arena into a second DOGOOON wall impact (damage split 60/20/20, same total).
  js/12: BBAPI now exposes AREAS; ultimate() picks the SERIOUS TABLE FLIP title for transformed Saitama.

BALL BRAWL v18.2 - Saitama ultimate fix: no extra arm. Every punch (wind-up, ground punch, flurry, dive punch) now uses his OWN round gloves, driven through f.hov; only the white smear and ghost gloves are drawn behind the fist. (js/16)

BALL BRAWL v18.1 - SAITAMA SERIOUS MODE: ANIME TRANSFORMATION + FASTER, HARDER ULTIMATE (js/16-saitama-earth-ultimate.js)
  TRANSFORMATION (BBSAI.cine, hooked into the transform cinematic in js/12): dread phase (glowing ground cracks, rising rubble, heartbeat rings), power phase (converging speed lines, light pillars, eye-glint sparkle), release (white-out, manga burst lines, shock rings).
  ULTIMATE: damage x2.3 (TUNE.dmgMul). He now zips between ALL 7 floating rocks, 3 passes (21 hops, 0.14 s each): every hop streaks rock -> foe -> next rock with glowing path lines and afterimages, throwing 3 punches per pass (~63 hits).
  PUNCHES REDONE: real yellow sleeve + white cuff + red glove drawn from the shoulder to the target, white smear behind the fist, an offset ghost fist, snap-out / retract timing. Anime impact frames (black screen with white burst lines) on the opener, every 9th hit and the finisher; floating sound words (BAKI! DOGA! ZUDA!), DOGOOON!! on the ground punch and ZUDOOOM!!! on the finisher.
  Tune TUNE at the top of js/16 (hopT = hop speed, path = rock order, pun = punch timings, dmgMul).

BALL BRAWL v18 - SERIOUS SAITAMA ULTIMATE: EARTH-SPLITTER (js/16-saitama-earth-ultimate.js, hooked in js/14 ULTS.SAITAMA)
  Only while Saitama is transformed (Serious mode). Untransformed Saitama keeps the single Serious Punch.
  Wind-up -> blink to the foe and punch the ground -> the floor splits, chunks of the CURRENT arena's floor (colour sampled live, so they fit every stage) tear loose and float up, the foe is launched up among them -> Saitama leaps rock to rock, crossing over the foe, alternating punches in mid-air and on every landing (rocks dip when he lands) -> dive punch slams the foe back into the ground, rocks crumble and fall.
  Tune TUNE at the top of js/16: timings, rock layout [dx, height, width], hop path, foe hover height. Damage = old ultimate budget split 8% launch / 52% flurry / 40% finale.

BALL BRAWL v17.1 - UI GOKU: BETTER BARRAGE + BLINK-BEHIND DODGE (js/15-goku-ultra-instinct.js)
  INSTINCT BARRAGE (special): 20 punches (was 12) that accelerate from a steady rhythm into a blur; every punch draws a white speed trail from his shoulder to the hit point; phantom fists flicker around his real arms; the foe is pushed along by the flurry; dust and a tightening ground ring; small shakes; a flash and beat of silence before the DOON shock-wave finisher (bigger, with more shake). Damage budget unchanged.
  AUTONOMOUS DODGE (passive): now 88% (97% under 35% HP) with a 0.4 s cooldown (was 30% / 1.25 s). He blinks to directly BEHIND the attacker and faces their back (silver trail, afterimage where he stood, arrival flash, the attacker's whiffed swing), is untouchable for 0.3 s, and his own recovery is cancelled so he can counter at once. If the attacker is against a wall he side-steps to the open side. Not triggered during his own special/ultimate, cinematics, stun or freeze. Tune PASSIVE (chance, cooldown, ghostTime, gap) at the top of js/15.

BALL BRAWL v17 - 4 NEW AREAS + 4 BOSSES + 3 NEW MODES + CONTROLLER REDESIGN (js/12-brawl-mode.js, css/brawl.css)
  AREAS (campaign is now 132 levels, 22 areas, 22 bosses; unlock after beating Dragon Graveyard / level 108): all four have original hand-drawn scenery (mkBG3, kk 18-21)
    19. Aurora Archipelago - floating islands, glowing waterfalls, aurora ribbons, stone rings (low gravity). Boss AURORA SERAPH.
    20. Lantern Harbor - moonlit docks, tall ships, paper lanterns on strung lines, planked floor. Boss LANTERN CAPTAIN.
    21. Ember Observatory - orbiting planets, brass astrolabe pillars, star-map floor. Boss ORRERY TYRANT.
    22. Sunforge Sanctum - eclipsed sun with corona, molten gold pillars, cracked gold floor. FINAL boss HOLLOW SUN.
    Edit AREAS / BOSS / BQ / AREA_STORY / BN / HZC / LOWG in js/12 to tune. Boss models are in BN.
  MODES (Game Modes screen; best scores saved in S.bx): TIME RUSH (60 s, +4 s per KO, endless score), IRON GAUNTLET (8 foes, no healing, elite finale), MIRROR DUEL (3 rounds vs a stronger clone of your fighter). Code: XM / xFoe / xStep / finishX in js/12.
  CONTROLLER: glossy domed buttons with colour-coded rings and pill labels, bigger red Attack key, new joystick base and knob (end of css/brawl.css). Layout positions unchanged.

BALL BRAWL v16.7 - NO MORE RAISED HANDS ON ULTIMATES (js/14-signature-ultimates.js, UPOSE table)
  Every ultimate used to force the generic "both hands up" cast pose. Now each fighter gets a pose that fits the move (thrust forward for beams/waves/thrown orbs, fists for barrages, rush for lunges, counter stance for counters). Fighters with no fitting pose show no generic hands at all, so only their own signature animation plays. Only Madara and Sasuke keep the raised arm (their anime moves). Edit UPOSE to change.

BALL BRAWL v16.6 - GOKU IS A PAID FIGHTER + ULTRA INSTINCT REDESIGN (js/11, js/12 hooks, NEW js/15-goku-ultra-instinct.js)
PAID FIGHTERS
  SAITAMA is OP tier, Shop > OP, 6000 coins / 300 gems (unchanged, was already paid).
  GOKU is now bought in Shop > OP for 6500 coins / 325 gems (price: "pc"/"pg" of GOKU in js/11). He is no longer force-owned (ownd() in js/12) and can also drop from the OP slice of the Spin Wheel.
  New saves start with ERZA (VALKYRIE, the strongest free fighter) as hero. Change it with STARTER in js/12.
  Saves created before v16.6 keep Goku once (flag S.gk). To remove that grandfathering, delete the "if(raw)S.own.GOKU=1" part of the save-load line near the top of js/12.
GOKU ULTRA INSTINCT (based on Dragon Ball Super eps 129-130, Goku vs Jiren)
  While transformed, Goku's Special and Ultimate are REPLACED (f.K is swapped in BBGOKU.on / restored in BBGOKU.off); they used to stay Kamehameha / Spirit Bomb.
  SPECIAL - INSTINCT BARRAGE (22 KI in form): afterimage blink to the foe, 12-hit standing flurry of silver punches with exchange explosions, then a shock-wave punch ("DOON!") that launches the foe.
  ULTIMATE - ULTRA INSTINCT KAMEHAMEHA (58 KI in form), ~4.6 s: galaxy-nebula power release -> Jiren-style blast is caught and crushed -> blink in, 8-hit barrage with explosions -> chest strike -> blink back, charge (KA-ME-HA-ME) -> huge silver-blue Kamehameha (violet haze, silver helix, travelling rings) -> detonation drives the foe into the rubble.
  PASSIVE - AUTONOMOUS DODGE: 30% (42% under 35% HP) chance to dodge an incoming hit by himself (blink + afterimage, +4 KI), 1.25 s internal cooldown. Not while casting, stunned, or during ultimates. Numbers: PASSIVE in js/15.
  LOOK: silver flame aura replaces the generic spiky crown, silver afterimage trail, silver ground ring, silver transformation cinematic (floor nebula, shock rings, silver title). The dark ultimate screen tint is lighter for UI Goku.
  Damage: calibrated by simulation to the old form moves (special about +8%, ultimate about -1%). Tune T in UIK (js/15).
  The fighter panel lists the UI Special / UI Ultimate under Transformation.
  Tested in headless Chromium: all 107 fighters run transformed fights with no errors; Goku vs 10 opponents AI-vs-AI; old-save and new-save ownership.

BALL BRAWL v16.5 - 10x SPIN ON THE SPIN WHEEL (js/12-brawl-mode.js spinGo10, css/brawl.css)
  Two new buttons under SPIN 1000 / SPIN 50: "10x Spin 10,000" (coins) and "10x Spin 500" (gems). Rolls 10 normal paid spins with the usual drop rates (owned fighters still convert to gems), the wheel lands on the best prize, then a summary lists all 10 results and the total. Does not use or consume the free daily spin.

BALL BRAWL v16.4 - GOKU IS NOW AN OP FIGHTER (js/11-fighter-kits.js, js/12-brawl-mode.js)
  GOKU's tier changed from Free to OP (OP badge, OP shop tab, OP aura). He is still the starting fighter and is always owned (ownd() in js/12), so new and old saves keep him. His stats were already OP-class (HP x1.75, DMG x1.6) and are unchanged.

BALL BRAWL v16.3 - GOJO (NULL) + SUKUNA ARE NOW MYTHIC (js/11-fighter-kits.js, js/12-brawl-mode.js)
  Both are tier MYTHIC (Shop > Mythic tab, 18000 coins / 900 gems, rainbow mythic aura) with mythic-class stats like WHIS / YHWACH / AINZ:
    GOJO   HP x1.90  DMG x1.75  SPEED x1.15  DEF x1.10 | KI 110 (regen 29), SP 24 / ULT 76 / FORM 60 KI
    SUKUNA HP x1.90  DMG x1.78  SPEED x1.28  DEF x1.04 | KI 110 (regen 30), SP 28 / ULT 76 / FORM 62 KI
  (before: Gojo Epic hp .98 dm .96, Sukuna Legendary hp 1.06 dm 1.37). Sukuna removed from LEGENDARY_IDS in js/12. Players who already own them keep them.

BALL BRAWL v16.2 - REDESIGNED ULTIMATES: GOJO (NULL) + SUKUNA (js/14-signature-ultimates.js)
  GOJO - HOLLOW PURPLE: foe is frozen (Infinity), Six Eyes glow, LAPSE: BLUE (inward-spiralling blue orb) and REVERSAL: RED (spiky repelling red orb) form, slide together and drop into place, screen flashes, a violet sphere with orbiting blue/red sparks fires a wide purple beam with a blue + red helix inside, erases the ground, and detonates on the foe (light pillar, shock rings, 2nd erasure shockwave).
  SUKUNA - MALEVOLENT SHRINE: DOMAIN EXPANSION call-out, crimson vignette, blood-red lake, the skull-and-ribs shrine rises behind the foe and pins it; 10 thin DISMANTLE cuts, 3 heavy tapered CLEAVE slashes with blood spray, then a giant X finisher that collapses the domain.
  Same damage budget, KI cost, names and AI range as before. Code: gojoPurple / sukunaShrine, defined just above the ULTS table (NULL:/SUKUNA: entries now point at them). Tested in headless Chromium, no script errors.

BALL BRAWL v16.1 - GUI FIX: NO MORE VIBRATING + CLEAN MATCH BUTTONS (js/12-brawl-mode.js, css/brawl.css)
  BUG: held buttons seemed to "vibrate". Causes: (1) the phone buzzed on every hit/block/smash, so holding a button during a fight felt like constant shaking; (2) READY buttons ran an endless pulsing glow; (3) the cooldown ring and labels were re-written every 100 ms even when unchanged; (4) pressed buttons shrank (scale + brightness filter), so a finger at the edge flickered the pressed state; (5) the floating joystick knob followed sub-pixel finger jitter.
  FIX: haptics now only on a single tap (and big events like TRANSFORM / spin win); no pulsing animations; button HUD only touches the DOM when a value really changes (cooldown ring in 6-degree steps); press feedback never changes size or position; joystick ignores jitter under ~1 px.
  LOOK: match buttons rebuilt as flat dark-glass discs with one thin colour ring, colour icon and small label; cooldown is a dark sweep, READY = bright ring. Layout is two even arcs around ATTACK (inner: Dodge / Block / Jump, outer: Special / Ult / Form / Recover). Pause button and joystick restyled to match. Old stacked/conflicting touch-button CSS removed.

BALL BRAWL v16 - UNIQUE ULTIMATES FOR EVERY FIGHTER (new js/14-signature-ultimates.js, small export added at the end of js/13, script tag in index.html)
  BUG: most ultimates were one of ~12 shared move kinds (beam, blast, rush, flurry, bomb, rain, pillars, time stop ...) that only changed colour, so many fighters looked and played the same.
  FIX: 105 of 107 fighters now have their OWN canon ultimate: its own mechanic + its own hand-drawn animation. GOKU (Spirit Bomb + Kaioken Kamehameha) and SAITAMA (Serious Punch) already had hand-made ultimates and are unchanged.
  Examples: NULL Hollow Purple (blue + red orbs merge), AKUMA Shun Goku Satsu (black screen + the heaven kanji), JOTARO The World (time stop + ORA barrage), SUKUNA Malevolent Shrine, CROW Tsukuyomi (red sky, black moon, crosses),
    HOLLOW black-red Cero with mask, VEGETA Final Flash, GOHAN father-son Kamehameha, FRIEZA Supernova, SASUKE Kirin lightning dragon, TESLA Raigo cloud + drums, TITAN Rumbling giant footsteps, MEGUMI giant water elephant, JINWOO Arise shadow army, AINZ Fallen Down, ZENO erasure, ESDEATH Absolute Zero ...
  Engines: beam, orb (throw/drop/merge/at-foe/self), rain, pillars, barrage, field/domain, wave, summon, counter, lunge, big fist, sky strikes, aura, chain. The full fighter table (ULTS) and the damage trims (ULTRIM) are at the bottom of js/14.
  BALANCE: each ultimate gets the old ultimate's damage budget (clamped 110-300 so the weakest multi-hit ultimates are no longer almost harmless), then a trim calibrated by simulation so a foe 300px away takes about that much. Names, colours, KI cost and AI range are unchanged.
  Tested: all 105 ultimates run in the real game engine (headless Chromium) with no script errors.

BALL BRAWL v15.2 - CANON CAST FIX (js/12 orbOK/ORBK/KISG, kits in js/11, 11b, 11c)
  BUG: every fighter drew a glowing white ball between their hands (and a charge orb + converging sparks) on every skill, even fighters with no beam or ki ball in their anime.
  FIX: the hand orb, charge orb and converging sparks now only appear for fighters whose canon move really is a held energy ball / ki beam:
    GOKU, VEGETA, GOHAN, TRUNKS, PICCOLO, FRIEZA, BROLY, GOKU BLACK (Black Kamehameha), BEERUS, AKUMA (Hadoken), SPIRIT (Spirit Gun), GENOS, ULQUIORRA (Cero), NULL (Blue/Purple), RASEN (Rasengan/Rasenshuriken), ESCANOR (Cruel Sun), HOLLOW (Hollow Cero only).
    Everyone else casts with bare hands/weapons plus their own signature effect; a thin coloured ring replaces the old charge orb. Edit ORBK / KISG in js/12 to change who gets an orb.
  ULTIMATES that were plain generic beams and are now canon moves (same damage budget): PRISM Yata no Kagami = mirror counter stance, SOLARA Koten Zanshun = single fairy slash dash,
    ASTRAEA Lightning Plasma = lightning-speed punch barrage, COMET Jajanken: Rock (Adult) = one giant aura-charged punch, YHWACH The Almighty finisher = Heilig Pfeil arrow rain.
  Added missing visual themes for RONIN, CHRONOS, ASTRAEA, ECLIPSE, DRAKON, SPECTRA, TEMPEST, SOLARA, MAELSTROM, PRISM so none fall back to the generic ki look.

BALL BRAWL v15.1 - MATCH GUI REBUILD: symmetric rounded HUD plates with pill bars, centred timer + pause button, status pill, smoothed KI bar, one clean arc of touch buttons (Attack bottom-right, Jump/Block/Dodge inner arc, SP/ULT/FORM/KI outer arc).

BALL BRAWL v15 - GUI OVERHAUL + 4 NEW AREAS (js/12, css/brawl.css)
  GUI: new match HUD (slanted glossy HP bars, KI bar with SP/ULT/TF chips, timer plate, combo pop), clean heavy-italic canvas type, colored touch buttons, polished menus.
  AREAS: Neon Metropolis, Ancient Colosseum, Abyssal Depths and Cosmic Rift now have their own scenery (they reused older areas before).
  NEW: 4 areas / 24 levels (campaign is now 108 levels): Crystal Caverns (boss GEODE WARDEN), Clockwork Foundry (GEARHEART), Toxic Wasteland (PLAGUE REGENT), Dragon Graveyard (WYRMLORD ECLIPSE, final boss). Unlock after beating Cosmic Arbiter (level 84).

BALL BRAWL v14 - OWN SPECIALS FOR THE REST OF THE ROSTER (js/13-signature-skills.js, part 2D)
  38 more fighters whose special was still a shared plain orb / beam / dash / blast now have their OWN canon-style special with unique behaviour + hand-drawn effect:
  GLACIO ice lances, NULL gravity orb "Blue", MIMIC falling giant sword, CHAOS sand coffin, VALKYRIE sword wheel, REAPER Full Counter stance, AQUA water nebula, TESLA El Thor sky bolts,
  BOMBER exploding clay birds, PRISM jade magatama fan, TITAN steaming Titan fist, CROW Amaterasu chasing black flames, BLOOM Senbonzakura petal ribbon, COSMO Pegasus Meteor Fist,
  MAGMA Dai Funka geysers, FANG Gatsuga twin-fang drill, GOLEM armored charge, SUKUNA Dismantle/Cleave cuts, ESCANOR Cruel Sun, EDWARD alchemy stone-spike line, DIO clock + 13 knives,
  GILGAMESH Gate of Babylon, BAKUGO AP Shot, MEGUMI Divine Dogs, SHOTO Heaven-Piercing Ice Wall, ANOS Ruin Eye, WHITEBEARD Quake Wave (cracking air), HIT Time Skip, AIOLIA Lightning Bolt,
  ENDEAVOR Hellflame Vortex, IGNEEL Dragon King's Charge, GINTOKI bokken combo, LAXUS Lightning Dragon's Roar, ORIHIME Santen Kesshun shield, KISAME Water Shark Bomb, YHWACH Heilig Pfeil,
  AINZ Grasp Heart, ACCELERATOR Vector Reflection.
  Now every fighter except GOKU (Kamehameha) and SAITAMA (punch barrage), who already had hand-made kits, has a signature special. Names, colours, KI cost stay each fighter's own.
  BALANCE: same damage budget as the old move + per-fighter TRIM from AI sims (average AI win rate of these 38: 34% old, ~31% before the final +6% trim).
  Ultimates, counters, pillars and rain ULTIMATES are still unchanged in this version.

BALL BRAWL v13 - SIGNATURE SKILLS (js/13-signature-skills.js, small hooks in js/12: BBAPI export, 'sig' move kind, BBSIG.tick/draw)
  67 fighters whose special used to be a shared plain orb / beam / dash / blast / stretch now have their OWN special: unique behaviour + a hand-drawn effect (all in code, no image files).
  Examples: Ignis flame breath cone, Hollow black-red Getsuga crescent, Gale pulling tornado, Rengoku flame-tiger charge, Toshiro weaving ice dragon, Yami dimension rift that sucks foes in,
  Piccolo twin-helix beam, Yuta heart beam, Frieza 3 pinpoint death beams, Genos gatling cannon, Neji spinning Kaiten dome, Jotaro Star Platinum fists, Kenshiro pressure-point barrage, Giorno life-leaf barrage...
  Full list: SPECIALS table at the bottom of js/13. Names, colours, KI cost and AI range stay each fighter's own.
  BALANCE: each new move gets the same total damage the old one had (budget()), then a per-fighter TRIM from AI sims (TRIM table). Average AI win rate of the 30 sampled fighters: 47% old, 45% new.
  Ultimates, counters, pillars and rain moves are NOT changed in this version.

BALL BRAWL v12 - ANIME LEGENDS + COMBAT PASS (js/11c-anime-legends.js, "v12" block in js/12, Mythic shop tab)
NEW FIGHTERS (10, all anime, 111 total)
  MYTHIC - PAID, bought in Shop > Mythic with coins or gems (never on the Spin Wheel):
    WHIS (Dragon Ball) 18000c/900g, YHWACH (Bleach) 16000c/800g, SUNG JIN-WOO (Solo Leveling) 15000c/750g, AINZ OOAL GOWN (Overlord) 20000c/1000g
  OVERPOWERED - Shop > OP:
    NARUTO 6500c/320g, MELIODAS 6200c/310g, GIORNO GIOVANNA 6000c/300g, ACCELERATOR 6800c/330g, GON FREECSS 6300c/310g, ENEL 7000c/340g
  Each has its own special, ultimate, transformation, colours, face marks / accessories and quote. Kits: js/11c.
  The 3 original Mythics (HIT, AIOLIA, ENDEAVOR) are still Daily-Spin exclusive (0.1% each). The wheel odds are unchanged and cannot drop the new fighters.
  The shop cannot sell them either: they appear in the Mythic tab as "Spin Wheel only" and the buy handler refuses them.
  AI sim win rates (avg): Free 40%, Rare 45%, Epic 52%, OP 73%, Mythic 88%.
COMBAT / GAMEPLAY (all fighters, human-controlled fighters for the timing moves)
  PARRY: press BLOCK just before a hit (0.16s window, Guardians 0.22s). The hit is deflected, the attacker is staggered and you deal +25% damage for 2.2s.
  PERFECT DODGE: dodge into a hit. Slow-motion, +10 KI and +25% damage for 2.5s.
  DOUBLE JUMP: press jump again in the air (also works after being launched).
  LAST STAND: once per fight, under 20% HP you gain +25% KI and 30% extra damage reduction for 2.5s.
  ROLE PASSIVES (shown in the fighter panel): Striker +12% KI gain, Bruiser Berserk +15% damage under 40% HP, Speedster faster dodge recovery,
  Zoner +10% special damage, Guardian wider parry + faster guard regen, Trickster punches heal 15% of damage dealt. Bosses are unaffected.
ANIMATION / DESIGN
  Every fighter now leans into runs, stretches on jumps, squashes on landing and kicks up dust. Every fighter trails a signature scarf in its colours
  (short for free, longer for Rare/Epic, glowing for OP, rainbow-trimmed for Mythic) that flows with movement.
ABILITIES / BALANCE
  Fixed multi-hit kits with near-zero per-hit damage (Jotaro, Kenshiro, Levi, Mikasa) and gave Edward, Shoto, Aizen, Zephyr, Tesla, Gravi, Null, Neji, Bakugo, Yuta, Akaza a stat bump.
  Free fighters +5% HP / +4% damage, Rare and Epic fighters recover KI 8% faster. All numbers: "weak-kit fixes" in js/12 (v12 block).

BALL BRAWL v11.5 - SAITAMA OP + GOKU UPGRADE (js/11-fighter-kits.js, js/12 price/dummy lines)
  SAITAMA is now OP tier (shop > OP tab, 6000 coins / 300 gems; anyone who already owned him keeps him). Stats: HP x1.85, damage x1.95, speed x1.14, defense x1.1, KI 120 (recovery 32, +4.2 per landed punch).
  Special - CONSECUTIVE NORMAL PUNCHES: instant teleport strike, then a 26-hit punch barrage that ends in a launching finisher (28 KI).
  Ultimate - SERIOUS PUNCH (60 KI): Serious Series time freeze with a hit barrage and a heavy finisher, then the screen-wide Serious Punch shockwave (canon "clouds split" punch).
  GOKU stays free but now has OP-level stats: HP x1.75, damage x1.6, speed x1.1, defense x1.07, KI 125 (recovery 34). Kamehameha is wider, longer and harder hitting.
  Ultimate is now SPIRIT BOMB (bigger, 300 dmg) followed by a red KAIOKEN KAMEHAMEHA beam (72 KI).
  Training dummy still uses Saitama but is forced harmless.

BALL BRAWL v11.4 - VIDEO FIX PASS (js/12 + css/brawl.css "v11.4" block)
  K.O. screen: "K.O.!" and "<NAME> WINS!" no longer overlap (text baseline was left on "top"); now explicitly spaced for every fighter and mode.
  Beams (Kamehameha and every beam fighter): the hard rectangular glow box around the beam is replaced by a soft rounded halo; beams/orbs now fade out on K.O. instead of hanging on screen.
  Touch controls: holding a button no longer triggers the phone's long-press vibration/callout (touchstart is cancelled, no text/icon selection, duplicate presses ignored);
  game haptics are throttled (max one pulse per 120 ms) and cancelled when a button is released, so held buttons cannot buzz.
  Buttons are more see-through, and on touch devices the enemy now starts further left so it is not hidden behind the SPECIAL / DODGE / ATTACK buttons.
  Cast-pose orb (Goku's Kamehameha ball and every fighter's charge/cast orb in the hand) now disappears the moment the move ends, is interrupted, or the fight is over; it used to linger ~0.15s after the beam and through the K.O. slow-motion.
  Special-move name popup (e.g. KAMEHAMEHA!) is larger and easier to read. Damage, energy and balance are unchanged.

BALL BRAWL v11.3 - MENU TEXT/OVERLAP FIX (css/brawl.css "v11.3" block, js/12 shortForm)
  Cause: "#bb canvas{position:absolute}" also hit the animated stage canvases, so the home hero portrait covered the fighter name for ALL fighters. Now positioned normally.
  Fighter panel: Special / Ultimate / Transformation labels sit above their text (no more TRANSFORMATION overlapping the move name); long move names wrap instead of overflowing.
  Transformation button shows the form name without repeating the fighter name (LAXUS · LIGHTNING DRAGON MODE -> LIGHTNING DRAGON MODE), fits the stage and wraps if needed.
  Checked all 101 fighters on 4 screen sizes (picker, home card, shop, versus): no overlap or clipped text.

BALL BRAWL v11.2 - SPIN WHEEL FIX (js/12 drawWheel + spinGo popup, css/brawl.css "v11.2" block)
  Wheel labels are upright and fitted between hub and icon (JACKPOT / MYTHIC no longer overlap), more room above the wheel for the pointer.
  Reward popup rebuilt: tier chip, larger fighter portrait / vector coin or gem icon, clean title + subtitle, full-width Collect button, darker blurred backdrop.

BALL BRAWL v11.1 - ANIME PUNCH PASS (js/12, "v11.1 ANIME PUNCH" block before window.BBTEST)
  Every punch now has: freeze-frame hit-stop, camera punch-in + stronger shake, comic starburst, streaming speed lines, impact flash/sparks/debris,
  onomatopoeia text (POW / BAM / BOOM...), victim afterimage trail, edge vignette + converging speed lines (screen-space impact frame),
  fist wind-up charge glow, tapered motion smear and hot fist glow. The 3rd-hit finisher adds short slow-motion, ghost dash and bigger everything;
  launched fighters that hit the arena wall get a SMASH. Damage, stun and balance are unchanged. Effects respect the Graphics setting.

BALL BRAWL v11 - POLISH PASS (on top of v10.2)
==============================================
GUI (css/brawl.css, "v11" blocks at the end): picker rebuilt with a live animated fighter stage, tier frames (Rare / Epic / Overpowered / Mythic),
  transformation preview button, pinned buy bar, compact stat layout; shop cards with tier ribbons, floating portraits and foil on OP/Mythic;
  home hero card with animated stage; grid, spacing and phone-landscape fixes.
COMBAT (js/12, "v11 POLISH" block before window.BBTEST): anime impact bursts (star flash, speed lines, shock rings, sparks, debris, ground cracks),
  themed projectile and beam particles (fire, ice, lightning, water, dark, petals...), beam halo + travelling rings + muzzle bloom,
  charge-up particle convergence, KI-charge and form embers, katana weapon (guard, grip, steel gradient, glow edge, swing arc), claw and crescent swing trails,
  rim lighting on every fighter, premium ground sigil + light column + embers for OP and Mythic fighters,
  redesigned HUD (angled plates, tier-ringed portraits, segmented HP, notched KI bar, tier labels), vignette and ultimate speed-lines.
Particles respect the Graphics setting (LOW / ultra-low spawn fewer).

BALL BRAWL v10.1 - HTML5 build for itch.io
====================================

UPLOAD
1. On itch.io create a new project, set "Kind of project" to "HTML".
2. Upload this ZIP file and tick "This file will be played in the browser".
3. Viewport size 960 x 640 (or larger), enable "Fullscreen button" and "Mobile friendly".
index.html must stay at the root of the ZIP. No external libraries, fonts or network requests - works offline.

MODES
Campaign (84 levels, 14 areas, 14 bosses, ONE enemy per level), Game Modes and Versus (CPU or local 2P).
GAME MODES (v10): Survival (endless waves, elite every 5th, heal 20% between), Boss Rush (all 14 bosses, heal 30%), Tournament (3 rounds, final vs champion), Training (infinite KI, harmless dummy). Code: XM block in js/12. Best scores saved in S.bx.
NEW AREAS (v10): 11 Neon Metropolis (lightning strikes), 12 Ancient Colosseum, 13 Abyssal Depths (strikes), 14 Cosmic Rift (low gravity, final boss Cosmic Arbiter). Add more via AREAS/BOSS/BN/BQ/AREA_STORY in js/12.
DAILY SPIN (v10.1, wheel GUI redesigned in v10.2: vector icons, readable labels, new pointer, cleaner drop-rate panel and reward card): Home > Daily spin. ONE free spin per calendar day (device local date, S.spin). An unused spin never stacks. The reward is saved before the wheel animates.
  Odds: coins 44.9%, gems 26%, jackpot 5%, Rare fighter 12%, Epic 7%, OP 4.8%, Mythic 0.1% EACH (Hit, Aiolia, Endeavor). Duplicates convert to gems. Edit SPW in js/12.
NEW FIGHTERS (v10.1, js/11b-legends.js): Mythic (spin-only) HIT, AIOLIA, ENDEAVOR; OP IGNEEL, GINTOKI, LAXUS (shop); Epic ORIHIME, KISAME (shop). Internal ids are unchanged (CHRONOS, ASTRAEA, ECLIPSE, DRAKON, SPECTRA, TEMPEST, SOLARA, MAELSTROM); display names live in LGD in js/11b. 101 fighters total. Campaign opponents are unchanged (BASEN).
GUI (v10): new home screen, area banners, level path, mode cards, textured buttons/cards (css/brawl.css, "v10" block).
Areas 6-10: Storm Coast (lightning strikes), Jade Jungle, Sky Temple (low gravity), Shadow Necropolis (crimson strikes), Celestial Throne (final boss).

ENERGY SYSTEM (v9) - no more cooldowns
Special, Ultimate and Transform all cost ENERGY (KI). Every fighter has its own numbers (js/11-fighter-kits.js):
  em = max energy, er = KI Recovery speed per second, ep = passive trickle per second, eh = energy per landed punch,
  sx = special cost, ux = ultimate cost, tx = transform cost. In a form, abilities cost 20% less and passive regen doubles.
Not enough energy = the ability will not fire ("NOT ENOUGH KI"). The HUD energy bar shows tick marks at SP / ULT / TF costs.
Gain energy by: holding KI Recovery (O / RECOVER button; you stand still and a hit interrupts it), landing punches, and taking hits.
Fights start with 40% energy. Interrupting a special while it is still winding up refunds half of its cost.
AI opponents use the same energy: they spend it on specials/ultimates, charge KI only when they cannot afford an ability and it is safe
(far away, not threatened), and charge + transform when hurt, losing, or when you transform. Bosses keep their scripted patterns.
Keys  P1: A/D move, W jump, S block, J attack, K special, L ultimate, U dodge, I transform, O hold KI Recovery
      P2 (local): arrows move/jump/block, ',' attack, '.' special, '/' ultimate, ';' dodge, "'" transform, '[' hold KI Recovery

ULTIMATE FREEZE + VISUALS (v9.1)
While an ultimate plays, every opponent is frozen (no attacks, no projectiles, no hazards) until the ultimate has fully finished, so it can never be cancelled.
Every special and ultimate has a visual theme (fire, ice, lightning, water, wind, dark, blade, petals, sand, gold, gravity, fist, bullet, void, quake, spin, ki):
themed projectile and beam shapes, ground effects, impact effects and a cast pose. Per-fighter themes: VTO table in js/12 (vtOf).
Transformations: layered flame aura, energy mane behind the head, glowing eyes, rim light, ground ring and afterimages.

HIT-STUN (v9)
Every unblocked punch stuns and INTERRUPTS the target: wind-ups, queued move parts, dashes and charging are cancelled.
Jab and cross stun 0.34s, the 3rd-hit finisher 0.7s and launches. Stun shrinks on long chains so combos always end.
Bosses use a poise bar: light hits flinch, enough damage staggers and cancels the current attack. Ultimates have super armor.
Punches now have wind-up / strike / follow-through animation, alternating arms, kicks, body lean and per-motif impact effects.

STRUCTURE
index.html                      page shell (menu/HUD are drawn by js/12)
css/brawl.css                   UI design system (menus, touch controls)
js/01-10                        shared fighter library: roster, sprites, anime looks, transformation forms
js/11-fighter-kits.js           unique stats, energy numbers + canon special + canon ultimate for all 93 fighters
js/12-brawl-mode.js             game: move engine, combat, AI, campaign, versus, shop, UI

FIGHTER KITS (js/11-fighter-kits.js)
Every fighter has its own stats (hp, dm, sp, df, cd, ur, en, r), its own special and its own ultimate.
Move types: beam, proj (shots/crescents/orbs), rain, pillar, bolt, rush, dash, tele, stretch, flurry,
blast, bomb, bind, stop (time stop / domains), well, counter, buff, leap. Statuses: burn, slow, freeze.
Only Goku, Gohan and Goku Black use Kamehameha-style beams as a signature move.
Edit numbers freely: d = damage per hit, sx/ux/tx = energy costs, em/er = energy capacity / recovery speed.

ECONOMY & BALANCE
31 fighters are free; 62 are bought in the Shop with coins (earned by playing) or gems:
  Rare (29)  ~900-1500 coins / 40-70 gems     Epic (21)  ~2400-3600 coins / 120-180 gems
  OP (12)    3000-6000 coins / 150-300 gems
Of the strong fighters, ~90% are paid; only 6 free fighters (Goku, Natsu, Gray, Deku, Ichigo, Erza) are strong.
The rest of the free roster is mid/low tier. Replaying levels, Versus wins and Upgrades are the grind path.
Power was tuned by AI-vs-AI simulation: free ~37% average win rate (strong free ~45%), Rare ~50%, Epic ~59%, OP ~68%.
Numbers live in js/11-fighter-kits.js (py = free/R/E/OP, pc/pg = coin/gem price).

V8 CHANGES
Performance (low-end devices): new Graphics setting (Settings > Graphics: AUTO / LOW / HIGH). AUTO guesses from the device and automatically steps DOWN
(High > Low > Ultra-low) if the frame rate stays slow. Lower levels use a smaller canvas resolution, flat glows instead of radial gradients/shadow blur,
fewer particles/effects/ambient dust and (ultra-low only) draw every other frame while the game logic keeps full speed. Game speed no longer drops on slow
devices (frame time cap raised from 33 ms to 50 ms).
Fighters: every one of the 93 fighters keeps its own canon special + ultimate (audited: no shared names or identical move setups). Basic attacks now use a
per-fighter look (blade slash, claws, flame fist, lightning, ice shards, wings, spiral, waves, star burst, moon arc...) and some fighters kick instead of
punch; idle sway differs per fighter. PRISM, EDWARD and BLOOM got their own colour designs (no two fighters share a body colour).
Text: new HUD (HP numbers inside the bar, name outline, live ULT %/KI %/FORM timer, flashing ULT READY / TRANSFORM! / CHARGING KI / ENRAGED chips, combo ratings),
cinematic transformation + ultimate banners (staged shout, form title, per-fighter tagline typed out), level intro cards (area, matchup, modifier),
boss WARNING intros with epithet + quote, area stories, opponent names in the level details, victory/defeat lines and tips, and K.O. sub-banners.


v1.1.9 FIXES: (1) No more blink/refresh a few seconds into a fight: auto-quality no longer resizes the canvas mid-game. (2) Low-device lag: LOW now renders at 0.8x resolution (ultra-low 0.6x), caps drawing to 60fps on 90/120Hz screens, and turns off blur/backdrop-filter/animated menu glow. (3) Daily Spin: extra spins any time for 1000 coins or 50 gems (free daily spin is unchanged).

v1.1.10: NEW LEGENDARY TIER. Order everywhere: Free, Rare, Epic, Legendary, Mythic, OP. Shop has a tab for each. Legendary fighters (moved up from Epic, price x1.6): VEGETA, BROLY, BEERUS, MADARA, AIZEN, SUKUNA, ESCANOR, ZORO. Edit the LEGENDARY_IDS list in js/12 to change. Spin wheel has a LEGEND slice (2.5
v1.1.10: NEW LEGENDARY TIER. Order everywhere: Free, Rare, Epic, Legendary, Mythic, OP. Shop has a tab for each. Legendary fighters (moved up from Epic, price x1.6): VEGETA, BROLY, BEERUS, MADARA, AIZEN, SUKUNA, ESCANOR, ZORO. Edit the LEGENDARY_IDS list in js/12 to change. Spin wheel has a LEGEND slice (2.5% chance).

v1.1.12: Role tabs are colored (Free grey, Rare blue, Epic purple, Legendary orange, Mythic gold, OP red) in Shop and Fighter picker.

v1.1.13: Role tabs also have a colored ball on the left of the text.

v1.1.14: Role balls also on the Shop card role badge and the picker fighter role labels (ball on the left of the text).

v1.1.15: REMOVED DUPLICATE FIGHTERS. The OP versions of NARUTO, MELIODAS, GON and ENEL were duplicates of existing fighters (Rasen=Naruto, Reaper=Meliodas, Comet=Gon, Tesla=Enel) and are gone. 107 fighters total, no duplicate names. Saved hero/versus picks that pointed at a removed fighter reset safely.

[UI fix] Goku Ultra Instinct: special and ultimate now use dedicated body poses (real alternating punch arms, wind-up heavy punch, open-palm catch and clenched crush, cupped-hands Kamehameha charge and thrust) with body lean synced to each hit. Light flurry hits no longer stack engine flash discs over the foe.


=== V3.1.0 - CANON REDESIGN (in progress, batch 1) ===
NEW FILES (loaded last, so they only override what they list; delete them to restore the old look/moves):
  js/25-canon-art.js    hand-drawn sprites: own hair, headwear, outfit and details per fighter (+ revive form). Add a fighter with ART.NAME={base:{...},form:{...}}.
  js/26-canon-moves.js  bespoke Special + Ultimate per fighter (staging, effects, mechanics). Add with reg('cm_x',fn) and the SP/UL tables near the bottom.
BATCH 1 DONE: GOKU, NATSU(IGNIS), GRAY(GLACIO), KILLUA(BLITZ), GOJO(NULL), DEKU(ATLAS), MINATO(ZEPHYR), LUFFY.
BATCH 2 DONE: FRIEZA, GOHAN, TRUNKS, NARUTO(RASEN), VEGETA, BEERUS, WHIS, JIREN, BROLY, ZENO, MADARA, KAIDO.
Damage budgets are kept from the old kits and trimmed per fighter (TUNE table) to stay near the original win-rates.
Not yet redesigned: every other fighter keeps its previous look and moves.
