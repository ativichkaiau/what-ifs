// Each shot lists its origin, visual effect, and the action from the manuscript.
const ENCOUNTER_BEATS = {
  "Rescue at the coast": [
    ["right", "wave", "The current pulls Paimon out."],
    ["left", "guide", "Golden bands reach out and lift Paimon clear."],
    ["left", "guide", "Paimon reaches the shore."]
  ],
  "First encounter with Dvalin": [
    ["right", "wind", "Wind gathers beneath Dvalin’s wings."],
    ["left", "ward", "Stephen raises a shield against the blast."],
    ["right", "depart", "The dragon takes flight."]
  ],
  "Eye of the Storm": [
    ["right", "wind", "Anemo coils around the Eye."],
    ["left", "ward", "Stephen holds the current in place."],
    ["left", "absorb", "The vortex narrows to a point."]
  ],
  "Stormterror above Mondstadt": [
    ["right", "wind", "Dvalin drives a gale through the city."],
    ["left", "mirror", "Copies of the sorcerer appear across the sky."],
    ["left", "bands", "Crimson bands reach from every side."]
  ],
  "Falcon temple": [
    ["right", "flame", "Pyro spills from the temple’s manifestation."],
    ["left", "ward", "A mandala catches the heat."],
    ["left", "absorb", "The flame collapses into Stephen’s hand."]
  ],
  "Wolf temple": [
    ["right", "ice", "Cryo gathers in the temple."],
    ["left", "ward", "Stephen isolates its elemental core."],
    ["left", "absorb", "The frost drains into the circle."]
  ],
  "Lion temple": [
    ["right", "bolt", "The Electro manifestation discharges."],
    ["left", "ward", "Stray arcs meet a ward."],
    ["left", "absorb", "Stephen draws the charge inward."]
  ],
  "Abyssal ambush": [
    ["right", "shade", "The Abyss Mage launches a blast from behind its shield."],
    ["left", "bands", "The restraints close around the mage."],
    ["left", "sense", "Stephen isolates the residue."]
  ],
  "The Holy Lyre theft": [
    ["right", "depart", "A Fatui operative slips away with the lyre."],
    ["left", "bands", "Golden restraints reach across the chamber."],
    ["right", "depart", "The trail leads out of the cathedral."]
  ],
  "The duel in Stephen’s memory": [
    ["left", "portal", "The library and summoning circle reappear."],
    ["right", "ward", "The other Stephen tries to hold his ground."],
    ["left", "absorb", "The two silhouettes become one."]
  ],
  "Fatui stronghold": [
    ["right", "strike", "The skirmishers close in."],
    ["left", "mirror", "The stronghold folds into the Mirror Dimension."],
    ["left", "bands", "Golden restraints stop the unit."]
  ],
  "Guardian of the Lyre": [
    ["right", "slash", "The agent reappears behind Stephen, blade drawn."],
    ["left", "ward", "Stephen turns aside the attack."],
    ["left", "guide", "The recovery team reaches the instrument."]
  ],
  "Starsnatch Cliff ambush": [
    ["right", "bolt", "The Abyss interrupts Dvalin’s treatment."],
    ["left", "ward", "A barrier catches the incoming attack."],
    ["left", "serpents", "Stephen’s shadow unfolds as Dvalin escapes."]
  ],
  "Ancient ruin guardians": [
    ["right", "strike", "Ancient machines move across the ruins."],
    ["left", "bands", "Restraints lock their joints."],
    ["left", "sense", "The machinery settles intact."]
  ],
  "Dvalin's last stand": [
    ["right", "wind", "Dvalin dives through the storm."],
    ["left", "wind", "Stephen meets him in the air."],
    ["left", "bands", "The dragon is held for treatment."]
  ],
  "Battle within Dvalin's mind": [
    ["right", "shade", "The manifestation rises inside Dvalin’s mind."],
    ["left", "flare", "Stephen meets it in astral form."],
    ["left", "sever", "The link to the Abyss breaks."]
  ],
  "The Herald on the falling platform": [
    ["left", "strike", "Jean and Diluc hold the Herald back."],
    ["right", "fracture", "The platform breaks beneath the fighters."],
    ["left", "portal", "Stephen releases the Herald outside the ruins."]
  ],
  "Interception at the cathedral": [
    ["right", "ice", "Frost races across the cathedral steps."],
    ["left", "time", "The moment of the ambush hangs still."],
    ["left", "ward", "Stephen steps between Venti and Signora."]
  ],
  "The Fair Lady's defeat": [
    ["right", "ice", "Signora sends a wave of frost across the floor."],
    ["left", "mirror", "The street gives way to folded space."],
    ["left", "absorb", "Stephen takes the force out of her attack."]
  ],
  "Geovishap encounter": [
    ["right", "strike", "The Geovishap charges across the rock."],
    ["left", "ward", "Its weight meets a golden barrier."],
    ["left", "absorb", "Stephen absorbs the creature."]
  ],
  "Engineering rivalry": [
    ["right", "crystal", "Cloud Retainer demonstrates an adeptal design."],
    ["left", "mirror", "Stephen opens its dimensional counterpart."],
    ["center", "sense", "The two structures align for inspection."]
  ],
  "First contact with Sinister Strange": [
    ["right", "shade", "A second presence reaches across the divide."],
    ["left", "sense", "Stephen traces the astral connection."],
    ["center", "sever", "The two sorcerers part."]
  ],
  "Hydro blades in the Golden House": [
    ["right", "arrow", "Childe opens with a Hydro arrow."],
    ["right", "strike", "Twin blades carry him into close range."],
    ["left", "bands", "Two golden circles trap the blades."]
  ],
  "Childe activates his Delusion": [
    ["right", "bolt", "Violet light runs along Childe’s weapons."],
    ["left", "ward", "The discharge hits Stephen’s barrier."],
    ["left", "wind", "Anemo disperses the charge inside containment."]
  ],
  "Golden House: Foul Legacy": [
    ["right", "wave", "A Hydro whale rises over the Golden House."],
    ["left", "absorb", "Stephen takes the wave into himself."],
    ["left", "bands", "The sorcerer dismantles Foul Legacy."]
  ],
  "Defence of Liyue Harbor": [
    ["right", "wave", "Osial drives water against the city."],
    ["left", "arrow", "The adeptal ballistae answer from above."],
    ["left", "ward", "A defence holds over the harbour."]
  ],
  "The attack on the Guizhong Ballistae": [
    ["right", "portal", "Fatui formations emerge on the platforms."],
    ["left", "wind", "Xiao scatters their ranks."],
    ["left", "sever", "Stephen closes every portal."]
  ],
  "The fall of the Jade Chamber": [
    ["left", "portal", "The defenders leave through golden doors."],
    ["left", "fall", "Ningguang sends the palace down."],
    ["right", "wave", "The shockwave breaks against the harbour’s wards."]
  ],
  "Strange Supreme versus Osial": [
    ["right", "serpents", "Osial’s heads rise above the sea."],
    ["left", "serpents", "Stephen unfolds his own monstrous shadow."],
    ["left", "absorb", "The vortex contracts around Osial."]
  ],
  "Knights of Favonius under attack": [
    ["right", "mirror", "The distortion reaches the Knights’ headquarters."],
    ["left", "ward", "The Knights rally behind their defences."],
    ["right", "bands", "Sinister Strange restrains the defenders."]
  ],
  "Amber at the library door": [
    ["left", "arrow", "Amber looses an arrow at the sorcerer."],
    ["right", "flare", "A blast strikes her pendant and throws her back."],
    ["left", "guide", "The Cloak sweeps underneath her."]
  ],
  "Battle of the two Stranges": [
    ["right", "shade", "Darkhold magic spreads into the streets."],
    ["left", "mirror", "The two sorcerers meet in folded space."],
    ["left", "bands", "Stephen closes the trap on his counterpart."]
  ],
  "Crux Clash": [
    ["left", "strike", "The first contender crosses the ring."],
    ["right", "strike", "The opponent answers the advance."],
    ["center", "ward", "Geo enchantments protect the contestants."]
  ],
  "The Alcor crosses the storm": [
    ["right", "bolt", "Lightning breaks over the Alcor."],
    ["right", "wave", "A wave rises across the ship’s course."],
    ["left", "wind", "Stephen parts a passage through the storm."]
  ],
  "Rescue of the craftsman": [
    ["right", "strike", "The guards move to intercept."],
    ["left", "bands", "Stephen restrains the guards."],
    ["left", "portal", "A doorway takes Masakatsu to safety."]
  ],
  "The hundredth Vision": [
    ["right", "slash", "The Shogun draws her blade against Thoma."],
    ["left", "time", "Stephen seizes the instant before impact."],
    ["left", "ward", "The Aegis meets the edge."]
  ],
  "The God of Eternity": [
    ["right", "bolt", "Ei brings down divine lightning."],
    ["left", "absorb", "Stephen draws in its charge."],
    ["right", "slash", "Musou Isshin slips from Ei’s grasp."]
  ],
  "Nazuchi Beach ceasefire": [
    ["right", "strike", "The two armies converge on the beach."],
    ["left", "bands", "Stephen binds the combatants in place."],
    ["center", "depart", "The lines draw apart."]
  ],
  "Two shadows in the cavern": [
    ["left", "serpents", "Two serpents rise from the sorcerer’s shadow."],
    ["right", "portal", "The Herald retreats through an Abyssal opening."],
    ["left", "shade", "The manifestations turn back toward their host."]
  ],
  "Battle of the Two Serpents": [
    ["right", "serpents", "Orobashi’s remnants lash out."],
    ["left", "serpents", "Osial’s heads meet them in folded space."],
    ["left", "bands", "Stephen restrains the uncontrolled manifestations."]
  ],
  "The Delusion Factory": [
    ["right", "bolt", "Scaramouche springs the factory trap."],
    ["left", "ward", "Stephen isolates the contamination."],
    ["left", "bands", "The Balladeer is held in place."]
  ],
  "The fall of Xandar": [
    ["left", "flight", "The Nova Corps takes up its defence."],
    ["right", "flare", "Thanos’s forces break the line."],
    ["right", "crystal", "The Power Stone passes to the Titan."]
  ],
  "The Withering outside Gandharva Ville": [
    ["right", "shade", "The Withering pulses through the growth."],
    ["left", "wind", "Anemo holds the affected branches aside."],
    ["left", "ward", "Stephen isolates the corruption."]
  ],
  "Collei under Strange’s protection": [
    ["right", "sense", "Dottore approaches the physician."],
    ["left", "ward", "Stephen’s wards stand between him and Collei."],
    ["right", "depart", "The Segment withdraws."]
  ],
  "The fall of Knowhere": [
    ["right", "strike", "Knowhere’s defenders hold their ground."],
    ["left", "flare", "The Black Order overwhelms the defence."],
    ["left", "crystal", "Thanos claims the Reality Stone."]
  ],
  "Breaking the Sabzeruz Samsara": [
    ["right", "mirror", "The Akasha folds the dream back on itself."],
    ["left", "guide", "Consciousness anchors keep the sleepers connected."],
    ["center", "sever", "Nilou finishes her dance and the loop breaks."]
  ],
  "The Segment’s last experiment": [
    ["right", "bolt", "The Segment unleashes its experiment."],
    ["left", "bands", "Crimson bands restrict the discharge."],
    ["left", "ward", "The last burst stays inside containment."]
  ],
  "Liberation of Lesser Lord Kusanali": [
    ["right", "bands", "The sanctuary restraints surround Nahida."],
    ["left", "sever", "Stephen releases the enchantments."],
    ["left", "guide", "Nahida walks out with him."]
  ],
  "The guardians beneath the sand": [
    ["right", "crystal", "The Primal Constructs assemble."],
    ["left", "bands", "Golden restraints catch their moving parts."],
    ["left", "sever", "The hostile directives go quiet."]
  ],
  "Thunder at Windrise": [
    ["left", "hammer", "Mjolnir crosses the training ground."],
    ["right", "slash", "Ei answers with Musou Isshin."],
    ["center", "accord", "Both lower their weapons."]
  ],
  "The first strike on the Rainbow Bridge": [
    ["right", "flare", "The Power Stone fires across the bridge."],
    ["left", "mirror", "The blast splits into dimensional chambers."],
    ["left", "bands", "Stephen replaces the broken restraints."]
  ],
  "A battlefield inside the Mirror Dimension": [
    ["right", "fracture", "Thanos erases the bridge beneath Stephen."],
    ["left", "mirror", "Another layer unfolds under the sorcerer’s feet."],
    ["left", "mirror", "Fresh planes close around the Titan."]
  ],
  "Defence of the Rainbow Bridge": [
    ["right", "strike", "The Black Order presses the bridge."],
    ["left", "hammer", "Mjolnir meets Cull Obsidian."],
    ["left", "portal", "Loki covers the shelters as evacuation routes open."]
  ],
  "Strange Supreme against the Gauntlet": [
    ["right", "fracture", "The Reality Stone begins to alter the restraints."],
    ["left", "time", "The Eye of Agamotto reverses the change."],
    ["left", "serpents", "Osial’s manifestations hold the Titan."]
  ],
  "The Black Order withdraws": [
    ["left", "hammer", "Thor drives Cull Obsidian back."],
    ["left", "mirror", "Loki’s doubles intercept the next attack."],
    ["right", "depart", "The Black Order withdraws."]
  ],
  "The last connection to Irminsul": [
    ["center", "guide", "The two minds hold to their anchor."],
    ["center", "sever", "The final connection to Irminsul dissolves."],
    ["left", "sense", "Nahida finds Rukkhadevata awake in the sanctuary."]
  ],
  "The tank falls at the Opera Epiclese": [
    ["right", "fall", "The tank drops toward the stage."],
    ["left", "ward", "Stephen shields the audience."],
    ["left", "portal", "A portal takes the physician to Cowan."]
  ],
  "The struggle in the passage": [
    ["right", "strike", "Cowan confronts the volunteer backstage."],
    ["left", "strike", "Jemma resists in the passage."],
    ["left", "veil", "The machinery hides Cowan from view."]
  ],
  "Lyney’s defence": [
    ["right", "evidence", "The prosecution gives its account."],
    ["left", "evidence", "The defence presents the surviving witness."],
    ["center", "accord", "The court acquits Lyney."]
  ],
  "The poisoned glasses": [
    ["right", "wave", "Seawater moves within the glass."],
    ["left", "sense", "Osial detects the contamination."],
    ["left", "ward", "Stephen stops Navia from drinking."]
  ],
  "Ambush of the Benatar": [
    ["left", "flight", "The Benatar tries to reach the rendezvous."],
    ["right", "fracture", "The Reality Stone distorts its route."],
    ["right", "portal", "Thanos takes Gamora from the ship."]
  ],
  "The Meka ambush": [
    ["right", "strike", "Clockwork Meka turn their weapons on Navia."],
    ["left", "slash", "Clorinde draws as Stephen raises his hand."],
    ["left", "bands", "A golden mandala arrests every mechanism."]
  ],
  "The voices at the Fountain of Lucine": [
    ["right", "wave", "Voices draw Vacher toward the fountain."],
    ["left", "guide", "Stephen stabilises the connection."],
    ["left", "sever", "He breaks contact before it kills Vacher."]
  ],
  "The verdict against Tartaglia": [
    ["right", "bolt", "Childe begins his Foul Legacy transformation."],
    ["left", "wave", "Neuvillette strikes before the armour forms."],
    ["left", "guide", "Stephen catches the falling Harbinger."]
  ],
  "Reading the Narwhal’s wake": [
    ["right", "wave", "Water folds around the unseen creature."],
    ["left", "sense", "Osial listens along the wake."],
    ["center", "sever", "One interval of water is missing."]
  ],
  "Rescue in the annex": [
    ["right", "wave", "The flood crosses the floor of the annex."],
    ["left", "guide", "The warning shapes lead two workers up."],
    ["left", "portal", "A portal clears the evacuation route."]
  ],
  "The forbidden gate": [
    ["right", "wave", "Pressure bows the gate inward."],
    ["left", "ice", "Wriothesley buys seconds with Cryo."],
    ["left", "serpents", "Five heads rise from Stephen’s shadow."]
  ],
  "Five currents at the broken gate": [
    ["right", "wave", "The first surge branches across the platform."],
    ["left", "serpents", "Five heads follow separate currents."],
    ["left", "portal", "Stephen diverts the water climbing the wall."]
  ],
  "Floating the Wingalet": [
    ["right", "wave", "The dock floods around the ship."],
    ["left", "sense", "Berthe spots the load on the keel."],
    ["center", "rise", "Water slips beneath the bow and the Wingalet floats."]
  ],
  "A hand through the breach": [
    ["right", "sense", "The Vision finds Childe across the rift."],
    ["left", "guide", "His hand reaches Stephen’s."],
    ["center", "sever", "The passage narrows after the letter crosses."]
  ],
  "The Sovereign holds the sea": [
    ["right", "wave", "The diverted currents return one by one."],
    ["left", "guide", "Neuvillette gathers the water under his authority."],
    ["left", "ward", "The breach beneath Meropide closes."]
  ],
  "The escape through Callas’s house": [
    ["right", "wave", "The flood cuts off the lower gallery."],
    ["left", "guide", "Navia opens a route through her father’s house."],
    ["left", "guide", "Silver carries the baker’s daughter to the kitchen."]
  ],
  "The quiet pool": [
    ["right", "wave", "Voices drift from the kitchen threshold."],
    ["left", "ward", "Stephen makes a quiet place in the current."],
    ["left", "sense", "Navia recognises Melus’s knock."]
  ],
  "The vial in court": [
    ["right", "evidence", "Counsel uncovers the vial of seawater."],
    ["left", "stay", "Navia puts her hand over the lid."],
    ["center", "accord", "Neuvillette orders the vial removed."]
  ],
  "The Narwhal at the Opera": [
    ["right", "rift", "The Narwhal breaks through the theatre."],
    ["left", "slash", "Childe turns its head away from the gallery."],
    ["left", "guide", "Stephen and Neuvillette hold a line through the rift."]
  ]
};
