window.WAP = {
 "hero": [
  {
   "tab": "Real Robot",
   "title": "Real robot · near-dark room",
   "desc": "The room is nearly dark, so the raw cameras show almost nothing. At every policy query WAP rewrites the three views into the bright in-domain scene, and the frozen π0.5 keeps folding the T-shirt in closed loop.",
   "video": "assets/hero/real.mp4",
   "poster": "assets/hero/real.jpg",
   "case": "r01"
  },
  {
   "tab": "RoboTwin",
   "title": "RoboTwin2.0 · Beat block hammer",
   "desc": "Randomized clutter, textures and lighting become the clean scene a frozen π0.5 was trained on. π0.5 alone failed this episode; with WAP it succeeded.",
   "video": "assets/hero/robotwin.mp4",
   "poster": "assets/hero/robotwin.jpg",
   "case": "p001"
  },
  {
   "tab": "LIBERO",
   "title": "LIBERO-Plus · Background shift",
   "desc": "“Pick up the black bowl on the ramekin and place it on the plate.” Agent and wrist views, translated from depth at every policy query. Fast-WAM alone failed this episode; with WAP it succeeded.",
   "video": "assets/hero/libero.mp4",
   "poster": "assets/hero/libero.jpg",
   "case": "lfaba0"
  }
 ],
 "rows": [
  {
   "key": "real",
   "title": "Real robot · cloth folding",
   "sub": "Piper arm with a frozen π0.5 · closed-loop runs, each policy query translated",
   "cases": [
    "r01",
    "r04",
    "r03",
    "r05",
    "r06",
    "r07"
   ]
  },
  {
   "key": "pi05:Pick and place",
   "title": "RoboTwin2.0 · π0.5 · Pick and place",
   "sub": "Grasp an object and put it somewhere specific",
   "cases": [
    "p007",
    "p011",
    "p018",
    "p019",
    "p020",
    "p021",
    "p022",
    "p023",
    "p024",
    "p025",
    "p026",
    "p027",
    "p028",
    "p029",
    "p030",
    "p031",
    "p032",
    "p033",
    "p034",
    "p035",
    "p036",
    "p038",
    "p039"
   ]
  },
  {
   "key": "pi05:Move and arrange",
   "title": "RoboTwin2.0 · π0.5 · Move and arrange",
   "sub": "Push, slide or reposition objects on the table",
   "cases": [
    "p000",
    "p012",
    "p013",
    "p014",
    "p015",
    "p040",
    "p041"
   ]
  },
  {
   "key": "pi05:Stack and rank",
   "title": "RoboTwin2.0 · π0.5 · Stack and rank",
   "sub": "Order matters: stacking and sorting",
   "cases": [
    "p002",
    "p003",
    "p042",
    "p043",
    "p044",
    "p045"
   ]
  },
  {
   "key": "pi05:Tools, buttons and hinges",
   "title": "RoboTwin2.0 · π0.5 · Tools, buttons and hinges",
   "sub": "Hammers, stamps, switches, lids and two-arm handovers",
   "cases": [
    "p001",
    "p004",
    "p005",
    "p006",
    "p008",
    "p009",
    "p010",
    "p016",
    "p017",
    "p037",
    "p046",
    "p047"
   ]
  },
  {
   "key": "xwam",
   "title": "RoboTwin2.0 · X-WAM",
   "sub": "A world-action model behind the same translator",
   "cases": [
    "x00",
    "x01",
    "x02",
    "x03",
    "x04",
    "x05",
    "x06",
    "x07",
    "x08",
    "x09"
   ]
  },
  {
   "key": "libero:Light",
   "title": "LIBERO-Plus · Light",
   "sub": "Intensity, direction, colour and shadows · π0 and Fast-WAM",
   "cases": [
    "lpili0",
    "lpili1",
    "lpili2",
    "lpili3",
    "lfali0",
    "lfali1",
    "lfali2",
    "lfali3"
   ]
  },
  {
   "key": "libero:Background",
   "title": "LIBERO-Plus · Background",
   "sub": "Scene and surface textures · π0 and Fast-WAM",
   "cases": [
    "lpiba0",
    "lpiba1",
    "lpiba2",
    "lpiba3",
    "lfaba0",
    "lfaba1",
    "lfaba2",
    "lfaba3"
   ]
  },
  {
   "key": "libero:Noise",
   "title": "LIBERO-Plus · Noise",
   "sub": "Photometric corruption and blur · π0 and Fast-WAM",
   "cases": [
    "lpino0",
    "lpino1",
    "lpino2",
    "lpino3",
    "lfano0",
    "lfano1",
    "lfano2",
    "lfano3"
   ]
  },
  {
   "key": "pi05:retained",
   "title": "Already working, still working",
   "sub": "RoboTwin2.0 · π0.5 succeeded alone and with WAP in front of it",
   "cases": [
    "p052",
    "p053",
    "p054",
    "p055"
   ]
  }
 ],
 "failures": [],
 "cases": {
  "p000": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Move and arrange",
   "title": "Adjust bottle",
   "task": "adjust_bottle",
   "instruction": "Pick up the green bottle with white label using the left arm in an upright position",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100046",
   "card_video": "assets/cases/p000/card.mp4",
   "card_poster": "assets/cases/p000/poster.jpg",
   "triptych": "assets/cases/p000/triptych.mp4",
   "rollout": "assets/cases/p000/rollout.mp4",
   "reference": "assets/cases/p000/reference.jpg"
  },
  "p001": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Beat block hammer",
   "task": "beat_block_hammer",
   "instruction": "Pick the silver hammer head and claw up and hit the block",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100127",
   "card_video": "assets/cases/p001/card.mp4",
   "card_poster": "assets/cases/p001/poster.jpg",
   "triptych": "assets/cases/p001/triptych.mp4",
   "rollout": "assets/cases/p001/rollout.mp4",
   "reference": "assets/cases/p001/reference.jpg"
  },
  "p002": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Stack and rank",
   "title": "Blocks ranking rgb",
   "task": "blocks_ranking_rgb",
   "instruction": "Place red block, green block, and blue block sequentially in a row, starting with red block.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100080",
   "card_video": "assets/cases/p002/card.mp4",
   "card_poster": "assets/cases/p002/poster.jpg",
   "triptych": "assets/cases/p002/triptych.mp4",
   "rollout": "assets/cases/p002/rollout.mp4",
   "reference": "assets/cases/p002/reference.jpg"
  },
  "p003": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Stack and rank",
   "title": "Blocks ranking size",
   "task": "blocks_ranking_size",
   "instruction": "Place large block, medium block, and small block in order at the table's center.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100018",
   "card_video": "assets/cases/p003/card.mp4",
   "card_poster": "assets/cases/p003/poster.jpg",
   "triptych": "assets/cases/p003/triptych.mp4",
   "rollout": "assets/cases/p003/rollout.mp4",
   "reference": "assets/cases/p003/reference.jpg"
  },
  "p004": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Click alarmclock",
   "task": "click_alarmclock",
   "instruction": "Click the top button of the alarm-clock with beige screen",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100042",
   "card_video": "assets/cases/p004/card.mp4",
   "card_poster": "assets/cases/p004/poster.jpg",
   "triptych": "assets/cases/p004/triptych.mp4",
   "rollout": "assets/cases/p004/rollout.mp4",
   "reference": "assets/cases/p004/reference.jpg"
  },
  "p005": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Click bell",
   "task": "click_bell",
   "instruction": "Click the bell with raised round top's top center on the table.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100083",
   "card_video": "assets/cases/p005/card.mp4",
   "card_poster": "assets/cases/p005/poster.jpg",
   "triptych": "assets/cases/p005/triptych.mp4",
   "rollout": "assets/cases/p005/rollout.mp4",
   "reference": "assets/cases/p005/reference.jpg"
  },
  "p006": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Dump bin bigbin",
   "task": "dump_bin_bigbin",
   "instruction": "Take the small bin for table waste and empty it.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100046",
   "card_video": "assets/cases/p006/card.mp4",
   "card_poster": "assets/cases/p006/poster.jpg",
   "triptych": "assets/cases/p006/triptych.mp4",
   "rollout": "assets/cases/p006/rollout.mp4",
   "reference": "assets/cases/p006/reference.jpg"
  },
  "p007": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Grab roller",
   "task": "grab_roller",
   "instruction": "Use arms to grab the light brown cylindrical roller.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100048",
   "card_video": "assets/cases/p007/card.mp4",
   "card_poster": "assets/cases/p007/poster.jpg",
   "triptych": "assets/cases/p007/triptych.mp4",
   "rollout": "assets/cases/p007/rollout.mp4",
   "reference": "assets/cases/p007/reference.jpg"
  },
  "p008": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Handover block",
   "task": "handover_block",
   "instruction": "Pass the red block to the right arm and set it down.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100023",
   "card_video": "assets/cases/p008/card.mp4",
   "card_poster": "assets/cases/p008/poster.jpg",
   "triptych": "assets/cases/p008/triptych.mp4",
   "rollout": "assets/cases/p008/rollout.mp4",
   "reference": "assets/cases/p008/reference.jpg"
  },
  "p009": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Handover mic",
   "task": "handover_mic",
   "instruction": "Grab the microphone with cylindrical handle from the table and pass it over.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100118",
   "card_video": "assets/cases/p009/card.mp4",
   "card_poster": "assets/cases/p009/poster.jpg",
   "triptych": "assets/cases/p009/triptych.mp4",
   "rollout": "assets/cases/p009/rollout.mp4",
   "reference": "assets/cases/p009/reference.jpg"
  },
  "p010": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Hanging mug",
   "task": "hanging_mug",
   "instruction": "Grab the ceramic mug, turn it, set it on the table, then hang it on the rack with straight and slanted rods.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100178",
   "card_video": "assets/cases/p010/card.mp4",
   "card_poster": "assets/cases/p010/poster.jpg",
   "triptych": "assets/cases/p010/triptych.mp4",
   "rollout": "assets/cases/p010/rollout.mp4",
   "reference": "assets/cases/p010/reference.jpg"
  },
  "p011": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Lift pot",
   "task": "lift_pot",
   "instruction": "Use both arms to lift the gray kitchenpot with rounded edges",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100235",
   "card_video": "assets/cases/p011/card.mp4",
   "card_poster": "assets/cases/p011/poster.jpg",
   "triptych": "assets/cases/p011/triptych.mp4",
   "rollout": "assets/cases/p011/rollout.mp4",
   "reference": "assets/cases/p011/reference.jpg"
  },
  "p012": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Move and arrange",
   "title": "Move can pot",
   "task": "move_can_pot",
   "instruction": "Use the right arm to grab the sauce can with red lid and place it by the medium kitchenpot",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100003",
   "card_video": "assets/cases/p012/card.mp4",
   "card_poster": "assets/cases/p012/poster.jpg",
   "triptych": "assets/cases/p012/triptych.mp4",
   "rollout": "assets/cases/p012/rollout.mp4",
   "reference": "assets/cases/p012/reference.jpg"
  },
  "p013": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Move and arrange",
   "title": "Move pillbottle pad",
   "task": "move_pillbottle_pad",
   "instruction": "Use the right arm to grab the hand-sized orange capped bottle and place it",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100025",
   "card_video": "assets/cases/p013/card.mp4",
   "card_poster": "assets/cases/p013/poster.jpg",
   "triptych": "assets/cases/p013/triptych.mp4",
   "rollout": "assets/cases/p013/rollout.mp4",
   "reference": "assets/cases/p013/reference.jpg"
  },
  "p014": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Move and arrange",
   "title": "Move playingcard away",
   "task": "move_playingcard_away",
   "instruction": "Pick up the rectangular playingcards pack and move it outward.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100062",
   "card_video": "assets/cases/p014/card.mp4",
   "card_poster": "assets/cases/p014/poster.jpg",
   "triptych": "assets/cases/p014/triptych.mp4",
   "rollout": "assets/cases/p014/rollout.mp4",
   "reference": "assets/cases/p014/reference.jpg"
  },
  "p015": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Move and arrange",
   "title": "Move stapler pad",
   "task": "move_stapler_pad",
   "instruction": "Place the red plastic stapler on the Red colored mat.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100046",
   "card_video": "assets/cases/p015/card.mp4",
   "card_poster": "assets/cases/p015/poster.jpg",
   "triptych": "assets/cases/p015/triptych.mp4",
   "rollout": "assets/cases/p015/rollout.mp4",
   "reference": "assets/cases/p015/reference.jpg"
  },
  "p016": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Open laptop",
   "task": "open_laptop",
   "instruction": "Grab the portable laptop and open it.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100099",
   "card_video": "assets/cases/p016/card.mp4",
   "card_poster": "assets/cases/p016/poster.jpg",
   "triptych": "assets/cases/p016/triptych.mp4",
   "rollout": "assets/cases/p016/rollout.mp4",
   "reference": "assets/cases/p016/reference.jpg"
  },
  "p017": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Open microwave",
   "task": "open_microwave",
   "instruction": "Move the left arm and open the kitchen microwave with slanted shape.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100073",
   "card_video": "assets/cases/p017/card.mp4",
   "card_poster": "assets/cases/p017/poster.jpg",
   "triptych": "assets/cases/p017/triptych.mp4",
   "rollout": "assets/cases/p017/rollout.mp4",
   "reference": "assets/cases/p017/reference.jpg"
  },
  "p018": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Pick diverse bottles",
   "task": "pick_diverse_bottles",
   "instruction": "Use one arm for the liquid container dark brown plastic and the other for the blue-capped plastic bottle.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100227",
   "card_video": "assets/cases/p018/card.mp4",
   "card_poster": "assets/cases/p018/poster.jpg",
   "triptych": "assets/cases/p018/triptych.mp4",
   "rollout": "assets/cases/p018/rollout.mp4",
   "reference": "assets/cases/p018/reference.jpg"
  },
  "p019": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Pick dual bottles",
   "task": "pick_dual_bottles",
   "instruction": "Take hold of the plastic soda bottle and the green plastic bottle with ridged bottom at once.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100018",
   "card_video": "assets/cases/p019/card.mp4",
   "card_poster": "assets/cases/p019/poster.jpg",
   "triptych": "assets/cases/p019/triptych.mp4",
   "rollout": "assets/cases/p019/rollout.mp4",
   "reference": "assets/cases/p019/reference.jpg"
  },
  "p020": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place A→B left",
   "task": "place_a2b_left",
   "instruction": "Set the plastic toycar on the left side of the soap bar shaped rectangular",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100031",
   "card_video": "assets/cases/p020/card.mp4",
   "card_poster": "assets/cases/p020/poster.jpg",
   "triptych": "assets/cases/p020/triptych.mp4",
   "rollout": "assets/cases/p020/rollout.mp4",
   "reference": "assets/cases/p020/reference.jpg"
  },
  "p021": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place A→B right",
   "task": "place_a2b_right",
   "instruction": "Put the blue bell with glossy finish to the right of the hand-sized black-gray mouse",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100011",
   "card_video": "assets/cases/p021/card.mp4",
   "card_poster": "assets/cases/p021/poster.jpg",
   "triptych": "assets/cases/p021/triptych.mp4",
   "rollout": "assets/cases/p021/rollout.mp4",
   "reference": "assets/cases/p021/reference.jpg"
  },
  "p022": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place bread basket",
   "task": "place_bread_basket",
   "instruction": "Place the rounded oval bread into the woven shallow breadbasket.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100043",
   "card_video": "assets/cases/p022/card.mp4",
   "card_poster": "assets/cases/p022/poster.jpg",
   "triptych": "assets/cases/p022/triptych.mp4",
   "rollout": "assets/cases/p022/rollout.mp4",
   "reference": "assets/cases/p022/reference.jpg"
  },
  "p023": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place bread skillet",
   "task": "place_bread_skillet",
   "instruction": "Hold the versatile skillet for frying and sauteing with the right arm; the other arm places the soft rectangular bread loaf.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100219",
   "card_video": "assets/cases/p023/card.mp4",
   "card_poster": "assets/cases/p023/poster.jpg",
   "triptych": "assets/cases/p023/triptych.mp4",
   "rollout": "assets/cases/p023/rollout.mp4",
   "reference": "assets/cases/p023/reference.jpg"
  },
  "p024": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place burger fries",
   "task": "place_burger_fries",
   "instruction": "Place the cardboard hamburg box and the hand-sized fries container onto the smooth green tray.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100085",
   "card_video": "assets/cases/p024/card.mp4",
   "card_poster": "assets/cases/p024/poster.jpg",
   "triptych": "assets/cases/p024/triptych.mp4",
   "rollout": "assets/cases/p024/rollout.mp4",
   "reference": "assets/cases/p024/reference.jpg"
  },
  "p025": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place can basket",
   "task": "place_can_basket",
   "instruction": "Grab the cylindrical brown drink can with white markings, put it in the yellow rectangular basket with dual grips, lift the yellow rectangular basket with dual grips.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100135",
   "card_video": "assets/cases/p025/card.mp4",
   "card_poster": "assets/cases/p025/poster.jpg",
   "triptych": "assets/cases/p025/triptych.mp4",
   "rollout": "assets/cases/p025/rollout.mp4",
   "reference": "assets/cases/p025/reference.jpg"
  },
  "p026": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place cans plasticbox",
   "task": "place_cans_plasticbox",
   "instruction": "Pick up the lightweight cylindrical metal can and the lightweight cylindrical metal can together, then drop each into the hard plastic rectangular box",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100058",
   "card_video": "assets/cases/p026/card.mp4",
   "card_poster": "assets/cases/p026/poster.jpg",
   "triptych": "assets/cases/p026/triptych.mp4",
   "rollout": "assets/cases/p026/rollout.mp4",
   "reference": "assets/cases/p026/reference.jpg"
  },
  "p027": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place container plate",
   "task": "place_container_plate",
   "instruction": "Use the right arm to set the cup with rounded edges on the smooth round plate for serving.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100081",
   "card_video": "assets/cases/p027/card.mp4",
   "card_poster": "assets/cases/p027/poster.jpg",
   "triptych": "assets/cases/p027/triptych.mp4",
   "rollout": "assets/cases/p027/rollout.mp4",
   "reference": "assets/cases/p027/reference.jpg"
  },
  "p028": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place dual shoes",
   "task": "place_dual_shoes",
   "instruction": "Grab two the white shoe, point tips left, place in the orange box for keeping shoes.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100060",
   "card_video": "assets/cases/p028/card.mp4",
   "card_poster": "assets/cases/p028/poster.jpg",
   "triptych": "assets/cases/p028/triptych.mp4",
   "rollout": "assets/cases/p028/rollout.mp4",
   "reference": "assets/cases/p028/reference.jpg"
  },
  "p029": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place empty cup",
   "task": "place_empty_cup",
   "instruction": "Place the handheld round blue cup on top of the disc-shaped light gray coaster.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100047",
   "card_video": "assets/cases/p029/card.mp4",
   "card_poster": "assets/cases/p029/poster.jpg",
   "triptych": "assets/cases/p029/triptych.mp4",
   "rollout": "assets/cases/p029/rollout.mp4",
   "reference": "assets/cases/p029/reference.jpg"
  },
  "p030": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place fan",
   "task": "place_fan",
   "instruction": "Use the left arm to grab the off-white fan with beige accents, then place it on the Yellow mat facing the robot.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100026",
   "card_video": "assets/cases/p030/card.mp4",
   "card_poster": "assets/cases/p030/poster.jpg",
   "triptych": "assets/cases/p030/triptych.mp4",
   "rollout": "assets/cases/p030/rollout.mp4",
   "reference": "assets/cases/p030/reference.jpg"
  },
  "p031": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place mouse pad",
   "task": "place_mouse_pad",
   "instruction": "Pick up the flat-bottomed mouse and set it on the Green mat.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100058",
   "card_video": "assets/cases/p031/card.mp4",
   "card_poster": "assets/cases/p031/poster.jpg",
   "triptych": "assets/cases/p031/triptych.mp4",
   "rollout": "assets/cases/p031/rollout.mp4",
   "reference": "assets/cases/p031/reference.jpg"
  },
  "p032": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place object basket",
   "task": "place_object_basket",
   "instruction": "Move the hard black box for card deck to the yellow rectangular basket with dual grips, then shift the yellow rectangular basket with dual grips.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100131",
   "card_video": "assets/cases/p032/card.mp4",
   "card_poster": "assets/cases/p032/poster.jpg",
   "triptych": "assets/cases/p032/triptych.mp4",
   "rollout": "assets/cases/p032/rollout.mp4",
   "reference": "assets/cases/p032/reference.jpg"
  },
  "p033": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place object scale",
   "task": "place_object_scale",
   "instruction": "Pick the bell with raised round top up and put it on the electronicscale with gold round platform",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100017",
   "card_video": "assets/cases/p033/card.mp4",
   "card_poster": "assets/cases/p033/poster.jpg",
   "triptych": "assets/cases/p033/triptych.mp4",
   "rollout": "assets/cases/p033/rollout.mp4",
   "reference": "assets/cases/p033/reference.jpg"
  },
  "p034": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place object stand",
   "task": "place_object_stand",
   "instruction": "Use the left arm to place the lightweight bell with smooth surface on the angled rectangular metal displaystand",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100037",
   "card_video": "assets/cases/p034/card.mp4",
   "card_poster": "assets/cases/p034/poster.jpg",
   "triptych": "assets/cases/p034/triptych.mp4",
   "rollout": "assets/cases/p034/rollout.mp4",
   "reference": "assets/cases/p034/reference.jpg"
  },
  "p035": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place phone stand",
   "task": "place_phone_stand",
   "instruction": "Set the smartphone with black display on the adjustable phone holder.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100127",
   "card_video": "assets/cases/p035/card.mp4",
   "card_poster": "assets/cases/p035/poster.jpg",
   "triptych": "assets/cases/p035/triptych.mp4",
   "rollout": "assets/cases/p035/rollout.mp4",
   "reference": "assets/cases/p035/reference.jpg"
  },
  "p036": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Place shoe",
   "task": "place_shoe",
   "instruction": "Pick up the white shoe from the table and set it on the mat",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100108",
   "card_video": "assets/cases/p036/card.mp4",
   "card_poster": "assets/cases/p036/poster.jpg",
   "triptych": "assets/cases/p036/triptych.mp4",
   "rollout": "assets/cases/p036/rollout.mp4",
   "reference": "assets/cases/p036/reference.jpg"
  },
  "p037": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Press stapler",
   "task": "press_stapler",
   "instruction": "Use the right arm to press the compact stapler.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100072",
   "card_video": "assets/cases/p037/card.mp4",
   "card_poster": "assets/cases/p037/poster.jpg",
   "triptych": "assets/cases/p037/triptych.mp4",
   "rollout": "assets/cases/p037/rollout.mp4",
   "reference": "assets/cases/p037/reference.jpg"
  },
  "p038": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Put bottles dustbin",
   "task": "put_bottles_dustbin",
   "instruction": "Ensure the dustbin the curved rectangular trash can contains the yellow bottle with elongated cylinder body, the bottle with ridges, and the medium black bottle.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100122",
   "card_video": "assets/cases/p038/card.mp4",
   "card_poster": "assets/cases/p038/poster.jpg",
   "triptych": "assets/cases/p038/triptych.mp4",
   "rollout": "assets/cases/p038/rollout.mp4",
   "reference": "assets/cases/p038/reference.jpg"
  },
  "p039": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Pick and place",
   "title": "Put object cabinet",
   "task": "put_object_cabinet",
   "instruction": "Open the slanted wooden cabinet's drawer and set the light yellow cleaning soap inside with the other arm.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100926",
   "card_video": "assets/cases/p039/card.mp4",
   "card_poster": "assets/cases/p039/poster.jpg",
   "triptych": "assets/cases/p039/triptych.mp4",
   "rollout": "assets/cases/p039/rollout.mp4",
   "reference": "assets/cases/p039/reference.jpg"
  },
  "p040": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Move and arrange",
   "title": "Rotate qrcode",
   "task": "rotate_qrcode",
   "instruction": "Grab the tabletop paymentsign, lift it, and rotate to see the qrcode.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100024",
   "card_video": "assets/cases/p040/card.mp4",
   "card_poster": "assets/cases/p040/poster.jpg",
   "triptych": "assets/cases/p040/triptych.mp4",
   "rollout": "assets/cases/p040/rollout.mp4",
   "reference": "assets/cases/p040/reference.jpg"
  },
  "p041": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Move and arrange",
   "title": "Scan object",
   "task": "scan_object",
   "instruction": "Grab the beige box with golden decoration while grabbing the black scanner with ergonomic handle with the other arm, then scan.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100092",
   "card_video": "assets/cases/p041/card.mp4",
   "card_poster": "assets/cases/p041/poster.jpg",
   "triptych": "assets/cases/p041/triptych.mp4",
   "rollout": "assets/cases/p041/rollout.mp4",
   "reference": "assets/cases/p041/reference.jpg"
  },
  "p042": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Stack and rank",
   "title": "Stack blocks three",
   "task": "stack_blocks_three",
   "instruction": "Create a three-level stack with blue block supported by green block, which is supported by red block.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100107",
   "card_video": "assets/cases/p042/card.mp4",
   "card_poster": "assets/cases/p042/poster.jpg",
   "triptych": "assets/cases/p042/triptych.mp4",
   "rollout": "assets/cases/p042/rollout.mp4",
   "reference": "assets/cases/p042/reference.jpg"
  },
  "p043": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Stack and rank",
   "title": "Stack blocks two",
   "task": "stack_blocks_two",
   "instruction": "Move red block to the center, then put green block on top.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100008",
   "card_video": "assets/cases/p043/card.mp4",
   "card_poster": "assets/cases/p043/poster.jpg",
   "triptych": "assets/cases/p043/triptych.mp4",
   "rollout": "assets/cases/p043/rollout.mp4",
   "reference": "assets/cases/p043/reference.jpg"
  },
  "p044": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Stack and rank",
   "title": "Stack bowls three",
   "task": "stack_bowls_three",
   "instruction": "Start stacking the small smooth brown-rimmed bowl from the bottom to the top.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100134",
   "card_video": "assets/cases/p044/card.mp4",
   "card_poster": "assets/cases/p044/poster.jpg",
   "triptych": "assets/cases/p044/triptych.mp4",
   "rollout": "assets/cases/p044/rollout.mp4",
   "reference": "assets/cases/p044/reference.jpg"
  },
  "p045": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Stack and rank",
   "title": "Stack bowls two",
   "task": "stack_bowls_two",
   "instruction": "Stack the light blue bowl with darkened rim directly over the smooth bowl with glossy finish.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100004",
   "card_video": "assets/cases/p045/card.mp4",
   "card_poster": "assets/cases/p045/poster.jpg",
   "triptych": "assets/cases/p045/triptych.mp4",
   "rollout": "assets/cases/p045/rollout.mp4",
   "reference": "assets/cases/p045/reference.jpg"
  },
  "p046": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Stamp seal",
   "task": "stamp_seal",
   "instruction": "Use the right arm to grab the reddish rectangular seal, stamp Gray.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100160",
   "card_video": "assets/cases/p046/card.mp4",
   "card_poster": "assets/cases/p046/poster.jpg",
   "triptych": "assets/cases/p046/triptych.mp4",
   "rollout": "assets/cases/p046/rollout.mp4",
   "reference": "assets/cases/p046/reference.jpg"
  },
  "p047": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:Tools, buttons and hinges",
   "title": "Turn switch",
   "task": "turn_switch",
   "instruction": "Activate the switch at the lightweight plastic switch angled edges",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100031",
   "card_video": "assets/cases/p047/card.mp4",
   "card_poster": "assets/cases/p047/poster.jpg",
   "triptych": "assets/cases/p047/triptych.mp4",
   "rollout": "assets/cases/p047/rollout.mp4",
   "reference": "assets/cases/p047/reference.jpg"
  },
  "p052": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:retained",
   "title": "Adjust bottle",
   "task": "adjust_bottle",
   "instruction": "Pick up the green bottle using the right arm in an upright position",
   "factor": "Randomized",
   "note": null,
   "raw_success": true,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100058",
   "card_video": "assets/cases/p052/card.mp4",
   "card_poster": "assets/cases/p052/poster.jpg",
   "triptych": "assets/cases/p052/triptych.mp4",
   "rollout": "assets/cases/p052/rollout.mp4",
   "reference": "assets/cases/p052/reference.jpg"
  },
  "p053": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:retained",
   "title": "Pick dual bottles",
   "task": "pick_dual_bottles",
   "instruction": "Use one arm for the plastic soda bottle and the other for the green bottle with white label.",
   "factor": "Randomized",
   "note": null,
   "raw_success": true,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100094",
   "card_video": "assets/cases/p053/card.mp4",
   "card_poster": "assets/cases/p053/poster.jpg",
   "triptych": "assets/cases/p053/triptych.mp4",
   "rollout": "assets/cases/p053/rollout.mp4",
   "reference": "assets/cases/p053/reference.jpg"
  },
  "p054": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:retained",
   "title": "Shake bottle",
   "task": "shake_bottle",
   "instruction": "Pick up the bottle with white cap and shake it.",
   "factor": "Randomized",
   "note": null,
   "raw_success": true,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100119",
   "card_video": "assets/cases/p054/card.mp4",
   "card_poster": "assets/cases/p054/poster.jpg",
   "triptych": "assets/cases/p054/triptych.mp4",
   "rollout": "assets/cases/p054/rollout.mp4",
   "reference": "assets/cases/p054/reference.jpg"
  },
  "p055": {
   "platform": "robotwin",
   "policy": "π0.5",
   "row": "pi05:retained",
   "title": "Click bell",
   "task": "click_bell",
   "instruction": "Use the left arm to press the smooth metal bell's top center.",
   "factor": "Randomized",
   "note": null,
   "raw_success": true,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100008",
   "card_video": "assets/cases/p055/card.mp4",
   "card_poster": "assets/cases/p055/poster.jpg",
   "triptych": "assets/cases/p055/triptych.mp4",
   "rollout": "assets/cases/p055/rollout.mp4",
   "reference": "assets/cases/p055/reference.jpg"
  },
  "x00": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Handover block",
   "task": "handover_block",
   "instruction": "Use the left arm to grab the red block, transfer it to the right hand, and set it onto the blue pad.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100130",
   "card_video": "assets/cases/x00/card.mp4",
   "card_poster": "assets/cases/x00/poster.jpg",
   "triptych": "assets/cases/x00/triptych.mp4",
   "rollout": "assets/cases/x00/rollout.mp4",
   "reference": "assets/cases/x00/reference.jpg"
  },
  "x01": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Lift pot",
   "task": "lift_pot",
   "instruction": "Lift the kitchenpot with two side handles using both arms",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100209",
   "card_video": "assets/cases/x01/card.mp4",
   "card_poster": "assets/cases/x01/poster.jpg",
   "triptych": "assets/cases/x01/triptych.mp4",
   "rollout": "assets/cases/x01/rollout.mp4",
   "reference": "assets/cases/x01/reference.jpg"
  },
  "x02": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Move playingcard away",
   "task": "move_playingcard_away",
   "instruction": "Pick up the playingcards with red packaging and move it outward.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100013",
   "card_video": "assets/cases/x02/card.mp4",
   "card_poster": "assets/cases/x02/poster.jpg",
   "triptych": "assets/cases/x02/triptych.mp4",
   "rollout": "assets/cases/x02/rollout.mp4",
   "reference": "assets/cases/x02/reference.jpg"
  },
  "x03": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Open microwave",
   "task": "open_microwave",
   "instruction": "Use the left arm to open the medium-sized rectangular microwave with textured top.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100023",
   "card_video": "assets/cases/x03/card.mp4",
   "card_poster": "assets/cases/x03/poster.jpg",
   "triptych": "assets/cases/x03/triptych.mp4",
   "rollout": "assets/cases/x03/rollout.mp4",
   "reference": "assets/cases/x03/reference.jpg"
  },
  "x04": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Place burger fries",
   "task": "place_burger_fries",
   "instruction": "Place the hamburg with white and orange and the hand-sized fries container onto the rectangular beige tray.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100005",
   "card_video": "assets/cases/x04/card.mp4",
   "card_poster": "assets/cases/x04/poster.jpg",
   "triptych": "assets/cases/x04/triptych.mp4",
   "rollout": "assets/cases/x04/rollout.mp4",
   "reference": "assets/cases/x04/reference.jpg"
  },
  "x05": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Place can basket",
   "task": "place_can_basket",
   "instruction": "Grab the can with red body, drop it in the oval basket with medium storage space, and lift the oval basket with medium storage space.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100087",
   "card_video": "assets/cases/x05/card.mp4",
   "card_poster": "assets/cases/x05/poster.jpg",
   "triptych": "assets/cases/x05/triptych.mp4",
   "rollout": "assets/cases/x05/rollout.mp4",
   "reference": "assets/cases/x05/reference.jpg"
  },
  "x06": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Place fan",
   "task": "place_fan",
   "instruction": "Grab the fan with small round shape and set it on the Lime mat.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100005",
   "card_video": "assets/cases/x06/card.mp4",
   "card_poster": "assets/cases/x06/poster.jpg",
   "triptych": "assets/cases/x06/triptych.mp4",
   "rollout": "assets/cases/x06/rollout.mp4",
   "reference": "assets/cases/x06/reference.jpg"
  },
  "x07": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Place shoe",
   "task": "place_shoe",
   "instruction": "Pick up the beige-soled walking sneaker from the table and set it down on the mat",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100019",
   "card_video": "assets/cases/x07/card.mp4",
   "card_poster": "assets/cases/x07/poster.jpg",
   "triptych": "assets/cases/x07/triptych.mp4",
   "rollout": "assets/cases/x07/rollout.mp4",
   "reference": "assets/cases/x07/reference.jpg"
  },
  "x08": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Shake bottle",
   "task": "shake_bottle",
   "instruction": "Pick up the bottle with ridged orange grip and shake it.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100153",
   "card_video": "assets/cases/x08/card.mp4",
   "card_poster": "assets/cases/x08/poster.jpg",
   "triptych": "assets/cases/x08/triptych.mp4",
   "rollout": "assets/cases/x08/rollout.mp4",
   "reference": "assets/cases/x08/reference.jpg"
  },
  "x09": {
   "platform": "robotwin",
   "policy": "X-WAM",
   "row": "xwam",
   "title": "Stack bowls three",
   "task": "stack_bowls_three",
   "instruction": "Start stacking the smooth bowl with glossy finish from the bottom to the top.",
   "factor": "Randomized",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "RoboTwin2.0 randomized scene · seed 100150",
   "card_video": "assets/cases/x09/card.mp4",
   "card_poster": "assets/cases/x09/poster.jpg",
   "triptych": "assets/cases/x09/triptych.mp4",
   "rollout": "assets/cases/x09/rollout.mp4",
   "reference": "assets/cases/x09/reference.jpg"
  },
  "lpili0": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Light",
   "title": "Put the white mug on the plate and put the chocolate pudding to the right of the plate",
   "task": "LIVING_ROOM_SCENE6_put_the_white_mug_on_the_plate_and_put_the_chocolate_pudding_to_the_right_of_the_plate",
   "instruction": "Put the white mug on the plate and put the chocolate pudding to the right of the plate.",
   "factor": "Light",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Light · difficulty level 4",
   "card_video": "assets/cases/lpili0/card.mp4",
   "card_poster": "assets/cases/lpili0/poster.jpg",
   "triptych": "assets/cases/lpili0/triptych.mp4",
   "rollout": "assets/cases/lpili0/rollout.mp4",
   "reference": null
  },
  "lpili1": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Light",
   "title": "Pick up the black bowl next to the cookie box and place it on the plate",
   "task": "pick_up_the_black_bowl_next_to_the_cookie_box_and_place_it_on_the_plate",
   "instruction": "Pick up the black bowl next to the cookie box and place it on the plate.",
   "factor": "Light",
   "note": null,
   "raw_success": true,
   "success": true,
   "meta": "LIBERO-Plus Light · difficulty level 2",
   "card_video": "assets/cases/lpili1/card.mp4",
   "card_poster": "assets/cases/lpili1/poster.jpg",
   "triptych": "assets/cases/lpili1/triptych.mp4",
   "rollout": "assets/cases/lpili1/rollout.mp4",
   "reference": null
  },
  "lpili2": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Light",
   "title": "Pick up the black bowl on the cookie box and place it on the plate",
   "task": "pick_up_the_black_bowl_on_the_cookie_box_and_place_it_on_the_plate",
   "instruction": "Pick up the black bowl on the cookie box and place it on the plate.",
   "factor": "Light",
   "note": null,
   "raw_success": true,
   "success": true,
   "meta": "LIBERO-Plus Light · difficulty level 1",
   "card_video": "assets/cases/lpili2/card.mp4",
   "card_poster": "assets/cases/lpili2/poster.jpg",
   "triptych": "assets/cases/lpili2/triptych.mp4",
   "rollout": "assets/cases/lpili2/rollout.mp4",
   "reference": null
  },
  "lpili3": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Light",
   "title": "Pick up the salad dressing and place it in the basket",
   "task": "pick_up_the_salad_dressing_and_place_it_in_the_basket",
   "instruction": "Pick up the salad dressing and place it in the basket.",
   "factor": "Light",
   "note": null,
   "raw_success": true,
   "success": true,
   "meta": "LIBERO-Plus Light · difficulty level 3",
   "card_video": "assets/cases/lpili3/card.mp4",
   "card_poster": "assets/cases/lpili3/poster.jpg",
   "triptych": "assets/cases/lpili3/triptych.mp4",
   "rollout": "assets/cases/lpili3/rollout.mp4",
   "reference": null
  },
  "lfali0": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Light",
   "title": "Turn on the stove and put the moka pot on it",
   "task": "KITCHEN_SCENE3_turn_on_the_stove_and_put_the_moka_pot_on_it",
   "instruction": "Turn on the stove and put the moka pot on it.",
   "factor": "Light",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Light · difficulty level 4",
   "card_video": "assets/cases/lfali0/card.mp4",
   "card_poster": "assets/cases/lfali0/poster.jpg",
   "triptych": "assets/cases/lfali0/triptych.mp4",
   "rollout": "assets/cases/lfali0/rollout.mp4",
   "reference": null
  },
  "lfali1": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Light",
   "title": "Pick up the black bowl on the wooden cabinet and place it on the plate",
   "task": "pick_up_the_black_bowl_on_the_wooden_cabinet_and_place_it_on_the_plate",
   "instruction": "Pick up the black bowl on the wooden cabinet and place it on the plate.",
   "factor": "Light",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Light · difficulty level 1",
   "card_video": "assets/cases/lfali1/card.mp4",
   "card_poster": "assets/cases/lfali1/poster.jpg",
   "triptych": "assets/cases/lfali1/triptych.mp4",
   "rollout": "assets/cases/lfali1/rollout.mp4",
   "reference": null
  },
  "lfali2": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Light",
   "title": "Push the plate to the front of the stove",
   "task": "push_the_plate_to_the_front_of_the_stove",
   "instruction": "Push the plate to the front of the stove.",
   "factor": "Light",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Light · difficulty level 2",
   "card_video": "assets/cases/lfali2/card.mp4",
   "card_poster": "assets/cases/lfali2/poster.jpg",
   "triptych": "assets/cases/lfali2/triptych.mp4",
   "rollout": "assets/cases/lfali2/rollout.mp4",
   "reference": null
  },
  "lfali3": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Light",
   "title": "Pick up the black bowl between the plate and the ramekin and place it on the plate",
   "task": "pick_up_the_black_bowl_between_the_plate_and_the_ramekin_and_place_it_on_the_plate",
   "instruction": "Pick up the black bowl between the plate and the ramekin and place it on the plate.",
   "factor": "Light",
   "note": null,
   "raw_success": true,
   "success": true,
   "meta": "LIBERO-Plus Light · difficulty level 3",
   "card_video": "assets/cases/lfali3/card.mp4",
   "card_poster": "assets/cases/lfali3/poster.jpg",
   "triptych": "assets/cases/lfali3/triptych.mp4",
   "rollout": "assets/cases/lfali3/rollout.mp4",
   "reference": null
  },
  "lpiba0": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Background",
   "title": "Push the plate to the front of the stove",
   "task": "push_the_plate_to_the_front_of_the_stove",
   "instruction": "Push the plate to the front of the stove.",
   "factor": "Background",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Background · difficulty level 2",
   "card_video": "assets/cases/lpiba0/card.mp4",
   "card_poster": "assets/cases/lpiba0/poster.jpg",
   "triptych": "assets/cases/lpiba0/triptych.mp4",
   "rollout": "assets/cases/lpiba0/rollout.mp4",
   "reference": null
  },
  "lpiba1": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Background",
   "title": "Pick up the black bowl on the cookie box and place it on the plate",
   "task": "pick_up_the_black_bowl_on_the_cookie_box_and_place_it_on_the_plate",
   "instruction": "Pick up the black bowl on the cookie box and place it on the plate.",
   "factor": "Background",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Background · difficulty level 2",
   "card_video": "assets/cases/lpiba1/card.mp4",
   "card_poster": "assets/cases/lpiba1/poster.jpg",
   "triptych": "assets/cases/lpiba1/triptych.mp4",
   "rollout": "assets/cases/lpiba1/rollout.mp4",
   "reference": null
  },
  "lpiba2": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Background",
   "title": "Pick up the black bowl on the ramekin and place it on the plate",
   "task": "pick_up_the_black_bowl_on_the_ramekin_and_place_it_on_the_plate",
   "instruction": "Pick up the black bowl on the ramekin and place it on the plate.",
   "factor": "Background",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Background · difficulty level 3",
   "card_video": "assets/cases/lpiba2/card.mp4",
   "card_poster": "assets/cases/lpiba2/poster.jpg",
   "triptych": "assets/cases/lpiba2/triptych.mp4",
   "rollout": "assets/cases/lpiba2/rollout.mp4",
   "reference": null
  },
  "lpiba3": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Background",
   "title": "Put the yellow and white mug in the microwave and close it",
   "task": "KITCHEN_SCENE6_put_the_yellow_and_white_mug_in_the_microwave_and_close_it",
   "instruction": "Put the yellow and white mug in the microwave and close it.",
   "factor": "Background",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Background · difficulty level 5",
   "card_video": "assets/cases/lpiba3/card.mp4",
   "card_poster": "assets/cases/lpiba3/poster.jpg",
   "triptych": "assets/cases/lpiba3/triptych.mp4",
   "rollout": "assets/cases/lpiba3/rollout.mp4",
   "reference": null
  },
  "lfaba0": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Background",
   "title": "Pick up the black bowl on the ramekin and place it on the plate",
   "task": "pick_up_the_black_bowl_on_the_ramekin_and_place_it_on_the_plate",
   "instruction": "Pick up the black bowl on the ramekin and place it on the plate.",
   "factor": "Background",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Background · difficulty level 3",
   "card_video": "assets/cases/lfaba0/card.mp4",
   "card_poster": "assets/cases/lfaba0/poster.jpg",
   "triptych": "assets/cases/lfaba0/triptych.mp4",
   "rollout": "assets/cases/lfaba0/rollout.mp4",
   "reference": null
  },
  "lfaba1": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Background",
   "title": "Turn on the stove and put the moka pot on it",
   "task": "KITCHEN_SCENE3_turn_on_the_stove_and_put_the_moka_pot_on_it",
   "instruction": "Turn on the stove and put the moka pot on it.",
   "factor": "Background",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Background · difficulty level 4",
   "card_video": "assets/cases/lfaba1/card.mp4",
   "card_poster": "assets/cases/lfaba1/poster.jpg",
   "triptych": "assets/cases/lfaba1/triptych.mp4",
   "rollout": "assets/cases/lfaba1/rollout.mp4",
   "reference": null
  },
  "lfaba2": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Background",
   "title": "Put both moka pots on the stove",
   "task": "KITCHEN_SCENE8_put_both_moka_pots_on_the_stove",
   "instruction": "Put both moka pots on the stove.",
   "factor": "Background",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Background · difficulty level 5",
   "card_video": "assets/cases/lfaba2/card.mp4",
   "card_poster": "assets/cases/lfaba2/poster.jpg",
   "triptych": "assets/cases/lfaba2/triptych.mp4",
   "rollout": "assets/cases/lfaba2/rollout.mp4",
   "reference": null
  },
  "lfaba3": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Background",
   "title": "Put the white mug on the plate and put the chocolate pudding to the right of the plate",
   "task": "LIVING_ROOM_SCENE6_put_the_white_mug_on_the_plate_and_put_the_chocolate_pudding_to_the_right_of_the_plate",
   "instruction": "Put the white mug on the plate and put the chocolate pudding to the right of the plate.",
   "factor": "Background",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Background · difficulty level 5",
   "card_video": "assets/cases/lfaba3/card.mp4",
   "card_poster": "assets/cases/lfaba3/poster.jpg",
   "triptych": "assets/cases/lfaba3/triptych.mp4",
   "rollout": "assets/cases/lfaba3/rollout.mp4",
   "reference": null
  },
  "lpino0": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Noise",
   "title": "Put the wine bottle on the rack",
   "task": "put_the_wine_bottle_on_the_rack",
   "instruction": "Put the wine bottle on the rack.",
   "factor": "Noise",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Noise · difficulty level 4",
   "card_video": "assets/cases/lpino0/card.mp4",
   "card_poster": "assets/cases/lpino0/poster.jpg",
   "triptych": "assets/cases/lpino0/triptych.mp4",
   "rollout": "assets/cases/lpino0/rollout.mp4",
   "reference": null
  },
  "lpino1": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Noise",
   "title": "Pick up the cream cheese and place it in the basket",
   "task": "pick_up_the_cream_cheese_and_place_it_in_the_basket",
   "instruction": "Pick up the cream cheese and place it in the basket.",
   "factor": "Noise",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Noise · difficulty level 5",
   "card_video": "assets/cases/lpino1/card.mp4",
   "card_poster": "assets/cases/lpino1/poster.jpg",
   "triptych": "assets/cases/lpino1/triptych.mp4",
   "rollout": "assets/cases/lpino1/rollout.mp4",
   "reference": null
  },
  "lpino2": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Noise",
   "title": "Open the top drawer and put the bowl inside",
   "task": "open_the_top_drawer_and_put_the_bowl_inside",
   "instruction": "Open the top drawer and put the bowl inside.",
   "factor": "Noise",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Noise · difficulty level 5",
   "card_video": "assets/cases/lpino2/card.mp4",
   "card_poster": "assets/cases/lpino2/poster.jpg",
   "triptych": "assets/cases/lpino2/triptych.mp4",
   "rollout": "assets/cases/lpino2/rollout.mp4",
   "reference": null
  },
  "lpino3": {
   "platform": "libero",
   "policy": "π0",
   "row": "libero:Noise",
   "title": "Pick up the black bowl in the top drawer of the wooden cabinet and place it on the plate",
   "task": "pick_up_the_black_bowl_in_the_top_drawer_of_the_wooden_cabinet_and_place_it_on_the_plate",
   "instruction": "Pick up the black bowl in the top drawer of the wooden cabinet and place it on the plate.",
   "factor": "Noise",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Noise · difficulty level 3",
   "card_video": "assets/cases/lpino3/card.mp4",
   "card_poster": "assets/cases/lpino3/poster.jpg",
   "triptych": "assets/cases/lpino3/triptych.mp4",
   "rollout": "assets/cases/lpino3/rollout.mp4",
   "reference": null
  },
  "lfano0": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Noise",
   "title": "Pick up the salad dressing and place it in the basket",
   "task": "pick_up_the_salad_dressing_and_place_it_in_the_basket",
   "instruction": "Pick up the salad dressing and place it in the basket.",
   "factor": "Noise",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Noise · difficulty level 2",
   "card_video": "assets/cases/lfano0/card.mp4",
   "card_poster": "assets/cases/lfano0/poster.jpg",
   "triptych": "assets/cases/lfano0/triptych.mp4",
   "rollout": "assets/cases/lfano0/rollout.mp4",
   "reference": null
  },
  "lfano1": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Noise",
   "title": "Pick up the black bowl from table center and place it on the plate",
   "task": "pick_up_the_black_bowl_from_table_center_and_place_it_on_the_plate",
   "instruction": "Pick up the black bowl from table center and place it on the plate.",
   "factor": "Noise",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Noise · difficulty level 3",
   "card_video": "assets/cases/lfano1/card.mp4",
   "card_poster": "assets/cases/lfano1/poster.jpg",
   "triptych": "assets/cases/lfano1/triptych.mp4",
   "rollout": "assets/cases/lfano1/rollout.mp4",
   "reference": null
  },
  "lfano2": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Noise",
   "title": "Pick up the alphabet soup and place it in the basket",
   "task": "pick_up_the_alphabet_soup_and_place_it_in_the_basket",
   "instruction": "Pick up the alphabet soup and place it in the basket.",
   "factor": "Noise",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Noise · difficulty level 5",
   "card_video": "assets/cases/lfano2/card.mp4",
   "card_poster": "assets/cases/lfano2/poster.jpg",
   "triptych": "assets/cases/lfano2/triptych.mp4",
   "rollout": "assets/cases/lfano2/rollout.mp4",
   "reference": null
  },
  "lfano3": {
   "platform": "libero",
   "policy": "Fast-WAM",
   "row": "libero:Noise",
   "title": "Pick up the cream cheese and place it in the basket",
   "task": "pick_up_the_cream_cheese_and_place_it_in_the_basket",
   "instruction": "Pick up the cream cheese and place it in the basket.",
   "factor": "Noise",
   "note": null,
   "raw_success": false,
   "success": true,
   "meta": "LIBERO-Plus Noise · difficulty level 5",
   "card_video": "assets/cases/lfano3/card.mp4",
   "card_poster": "assets/cases/lfano3/poster.jpg",
   "triptych": "assets/cases/lfano3/triptych.mp4",
   "rollout": "assets/cases/lfano3/rollout.mp4",
   "reference": null
  },
  "r01": {
   "platform": "real",
   "policy": "π0.5",
   "row": "real",
   "title": "Near-dark room",
   "task": "fold_shirt",
   "instruction": "Flatten the T-shirt and then fold the T-shirt into a rectangle.",
   "factor": "Illumination",
   "note": "In near darkness, WAP provides a bright view as the arms fold and set down the shirt.",
   "raw_success": null,
   "success": true,
   "meta": "198 policy queries in this run; 48 shown",
   "card_video": "assets/cases/r01/card.mp4?v=folds2",
   "card_poster": "assets/cases/r01/poster.jpg?v=folds2",
   "triptych": "assets/cases/r01/triptych.mp4?v=folds2",
   "rollout": null,
   "reference": "assets/cases/r01/reference.jpg"
  },
  "r04": {
   "platform": "real",
   "policy": "π0.5",
   "row": "real",
   "title": "White T-shirt",
   "task": "fold_shirt",
   "instruction": "Flatten the T-shirt and then fold the T-shirt into a rectangle.",
   "factor": "Color",
   "note": "The physical T-shirt is white. WAP follows the yellow reference, briefly showing the shirt as white again during the final fold.",
   "raw_success": null,
   "success": true,
   "meta": "71 consecutive policy queries · synchronized top and wrist views",
   "card_video": "assets/cases/r04/card.mp4?v=paired-folds3",
   "card_poster": "assets/cases/r04/poster.jpg?v=paired-folds3",
   "triptych": "assets/cases/r04/triptych.mp4?v=paired-folds3",
   "rollout": "assets/cases/r04/rollout.mp4",
   "reference": "assets/cases/r04/reference.jpg"
  },
  "r03": {
   "platform": "real",
   "policy": "π0.5",
   "row": "real",
   "title": "Cluttered tabletop",
   "task": "fold_shirt",
   "instruction": "Flatten the T-shirt and then fold the T-shirt into a rectangle.",
   "factor": "Clutter",
   "note": "The arms fold a green T-shirt into a rectangle among objects scattered across the table.",
   "raw_success": null,
   "success": true,
   "meta": "170 policy queries in this run; 48 shown",
   "card_video": "assets/cases/r03/card.mp4?v=folds2",
   "card_poster": "assets/cases/r03/poster.jpg?v=folds2",
   "triptych": "assets/cases/r03/triptych.mp4?v=folds2",
   "rollout": null,
   "reference": "assets/cases/r03/reference.jpg"
  },
  "r05": {
   "platform": "real",
   "policy": "π0.5",
   "row": "real",
   "title": "Light green T-shirt",
   "task": "fold_shirt",
   "instruction": "Flatten the T-shirt and then fold the T-shirt into a rectangle.",
   "factor": "Color",
   "note": "The physical shirt stays light green. In the WAP view, it alternates between green and the yellow reference during the fold.",
   "raw_success": null,
   "success": true,
   "meta": "71 consecutive policy queries · synchronized top and wrist views",
   "card_video": "assets/cases/r05/card.mp4?v=paired-folds3",
   "card_poster": "assets/cases/r05/poster.jpg?v=paired-folds3",
   "triptych": "assets/cases/r05/triptych.mp4?v=paired-folds3",
   "rollout": "assets/cases/r05/rollout.mp4",
   "reference": "assets/cases/r05/reference.jpg"
  },
  "r06": {
   "platform": "real",
   "policy": "π0.5",
   "row": "real",
   "title": "Dark green T-shirt",
   "task": "fold_shirt",
   "instruction": "Flatten the T-shirt and then fold the T-shirt into a rectangle.",
   "factor": "Color",
   "note": "The physical shirt stays dark green. WAP usually renders it yellow, with brief returns to green during the final fold.",
   "raw_success": null,
   "success": true,
   "meta": "69 consecutive policy queries · synchronized top and wrist views",
   "card_video": "assets/cases/r06/card.mp4?v=paired-folds3",
   "card_poster": "assets/cases/r06/poster.jpg?v=paired-folds3",
   "triptych": "assets/cases/r06/triptych.mp4?v=paired-folds3",
   "rollout": "assets/cases/r06/rollout.mp4",
   "reference": "assets/cases/r06/reference.jpg"
  },
  "r07": {
   "platform": "real",
   "policy": "π0.5",
   "row": "real",
   "title": "Black T-shirt",
   "task": "fold_shirt",
   "instruction": "Flatten the T-shirt and then fold the T-shirt into a rectangle.",
   "factor": "Color",
   "note": "The grippers bring the long edges together and release the folded strip on the table.",
   "raw_success": null,
   "success": null,
   "meta": "71 consecutive policy queries · synchronized top and wrist views",
   "card_video": "assets/cases/r07/card.mp4?v=paired-folds3",
   "card_poster": "assets/cases/r07/poster.jpg?v=paired-folds3",
   "triptych": "assets/cases/r07/triptych.mp4?v=paired-folds3",
   "rollout": "assets/cases/r07/rollout.mp4",
   "reference": "assets/cases/r07/reference.jpg",
   "stage_label": "Lengthwise fold"
  }
 },
 "compares": [
  {
   "before": "assets/compare/0-ood.jpg",
   "after": "assets/compare/0-wap.jpg",
   "caption": "Real robot · near-dark room · top camera",
   "layout": null
  },
  {
   "before": "assets/compare/top-light-off-ood.jpg",
   "after": "assets/compare/top-light-off-wap.jpg",
   "replay": "assets/compare/top-light-off.mp4",
   "layout": null,
   "caption": "Real robot · ceiling light off · overhead view"
  },
  {
   "before": "assets/compare/1-ood.jpg",
   "after": "assets/compare/1-wap.jpg",
   "caption": "Real robot · cluttered tabletop · top camera",
   "layout": null
  },
  {
   "before": "assets/compare/2-ood.jpg",
   "after": "assets/compare/2-wap.jpg",
   "caption": "RoboTwin2.0 · π0.5 · head camera",
   "layout": null
  },
  {
   "before": "assets/compare/3-ood.jpg",
   "after": "assets/compare/3-wap.jpg",
   "caption": "RoboTwin2.0 · X-WAM · head camera",
   "layout": null
  },
  {
   "before": "assets/compare/4-ood.jpg",
   "after": "assets/compare/4-wap.jpg",
   "caption": "LIBERO-Plus · Fast-WAM · background shift · agent view",
   "layout": null
  },
  {
   "before": "assets/compare/5-ood.jpg",
   "after": "assets/compare/5-wap.jpg",
   "caption": "LIBERO-Plus · π0 · sensor noise · agent view",
   "layout": null
  }
 ],
 "paper": {
  "source": "WAP.zip (CVPR 2027 submission LaTeX, 2026-12-02): sections/04_experiments.tex, sections/appendix.tex",
  "robotwin": {
   "note": "Success rates (%). Clean and Randomized locally remeasured; WAP reports Randomized only; simulation entries average three runs.",
   "reference": [
    {
     "policy": "X-VLA",
     "family": "VLA",
     "clean": 66.5,
     "randomized": 22.2
    },
    {
     "policy": "ABot-M0",
     "family": "VLA",
     "clean": 57.6,
     "randomized": 30.3
    },
    {
     "policy": "Fast-WAM",
     "family": "WAM",
     "clean": 78.8,
     "randomized": 2.1
    },
    {
     "policy": "OpenWAM-α",
     "family": "WAM",
     "clean": 87.9,
     "randomized": 48.4
    }
   ],
   "paired": [
    {
     "policy": "π0.5",
     "family": "VLA",
     "clean": 70.7,
     "raw": 46.0,
     "wap": 59.1,
     "gain": 13.1
    },
    {
     "policy": "X-WAM",
     "family": "WAM",
     "clean": 70.0,
     "raw": 25.8,
     "wap": 56.6,
     "gain": 30.8
    }
   ]
  },
  "libero": {
   "note": "Success rates (%). Avg. is the unweighted mean of Light, Background and Noise. Original and factor scores locally remeasured. Transductive: the translator uses LIBERO-Plus task configurations; evaluation trajectories are held out. Episodes per policy: Light 1,142, Background 1,076, Noise 1,601.",
   "factors": [
    "Light",
    "Background",
    "Noise",
    "Avg."
   ],
   "episodes": {
    "Light": 1142,
    "Background": 1076,
    "Noise": 1601
   },
   "reference": [
    {
     "policy": "OpenVLA-OFT",
     "family": "VLA",
     "original": 96.9,
     "scores": [
      91.1,
      94.9,
      73.8,
      86.6
     ]
    },
    {
     "policy": "StarVLA",
     "family": "VLA",
     "original": 98.1,
     "scores": [
      94.9,
      95.0,
      77.2,
      89.0
     ]
    },
    {
     "policy": "ABot-M0",
     "family": "VLA",
     "original": 98.2,
     "scores": [
      96.0,
      92.4,
      87.2,
      91.9
     ]
    },
    {
     "policy": "OpenWAM-α",
     "family": "WAM",
     "original": 99.0,
     "scores": [
      97.3,
      85.9,
      38.8,
      74.0
     ]
    }
   ],
   "paired": [
    {
     "policy": "π0",
     "family": "VLA",
     "original": 94.2,
     "raw": [
      87.0,
      80.7,
      80.0,
      82.6
     ],
     "wap": [
      94.8,
      93.6,
      90.3,
      92.9
     ],
     "gain": [
      7.8,
      12.9,
      10.3,
      10.3
     ],
     "avg_ci": [
      9.3,
      11.4
     ]
    },
    {
     "policy": "Fast-WAM",
     "family": "WAM",
     "original": 97.6,
     "raw": [
      92.4,
      58.8,
      63.0,
      71.4
     ],
     "wap": [
      98.7,
      92.1,
      87.9,
      92.9
     ],
     "gain": [
      6.3,
      33.3,
      24.9,
      21.5
     ],
     "avg_ci": [
      20.1,
      22.9
     ]
    }
   ],
   "outcomes": {
    "note": "Paired outcomes: failure rescue = raw failures that succeed with WAP / raw failures; success retention = successes in both runs / raw successes. Paired change in points with 95% Newcombe interval.",
    "rows": [
     {
      "policy": "π0",
      "factor": "Light",
      "raw": [
       994,
       1142
      ],
      "rescue": [
       89,
       148
      ],
      "retention": [
       994,
       994
      ],
      "clean": [
       21,
       59
      ],
      "change": 7.8,
      "ci": [
       6.3,
       9.5
      ]
     },
     {
      "policy": "π0",
      "factor": "Background",
      "raw": [
       868,
       1076
      ],
      "rescue": [
       139,
       208
      ],
      "retention": [
       868,
       868
      ],
      "clean": [
       18,
       69
      ],
      "change": 12.9,
      "ci": [
       11.0,
       15.0
      ]
     },
     {
      "policy": "π0",
      "factor": "Noise",
      "raw": [
       1281,
       1601
      ],
      "rescue": [
       215,
       320
      ],
      "retention": [
       1230,
       1281
      ],
      "clean": [
       51,
       105
      ],
      "change": 10.3,
      "ci": [
       8.3,
       12.2
      ]
     },
     {
      "policy": "Fast-WAM",
      "factor": "Light",
      "raw": [
       1055,
       1142
      ],
      "rescue": [
       72,
       87
      ],
      "retention": [
       1055,
       1055
      ],
      "clean": [
       12,
       15
      ],
      "change": 6.3,
      "ci": [
       5.0,
       7.9
      ]
     },
     {
      "policy": "Fast-WAM",
      "factor": "Background",
      "raw": [
       633,
       1076
      ],
      "rescue": [
       358,
       443
      ],
      "retention": [
       633,
       633
      ],
      "clean": [
       81,
       85
      ],
      "change": 33.3,
      "ci": [
       30.4,
       36.1
      ]
     },
     {
      "policy": "Fast-WAM",
      "factor": "Noise",
      "raw": [
       1009,
       1601
      ],
      "rescue": [
       480,
       592
      ],
      "retention": [
       928,
       1009
      ],
      "clean": [
       85,
       112
      ],
      "change": 24.9,
      "ci": [
       22.3,
       27.5
      ]
     }
    ]
   }
  },
  "real": {
   "note": "Real-robot cloth folding (Piper arm, π0.5 post-trained on 511 in-domain episodes). Ten trials per condition and method; Overall OOD pools the 30 shifted trials. 95% Wilson intervals: 10–37 raw, 56–86 with WAP.",
   "conditions": [
    {
     "name": "ID",
     "ood": false,
     "raw": [
      10,
      10
     ],
     "wap": [
      10,
      10
     ]
    },
    {
     "name": "Cloth color",
     "ood": true,
     "raw": [
      4,
      10
     ],
     "wap": [
      10,
      10
     ]
    },
    {
     "name": "Tabletop",
     "ood": true,
     "raw": [
      0,
      10
     ],
     "wap": [
      6,
      10
     ]
    },
    {
     "name": "Illumination",
     "ood": true,
     "raw": [
      2,
      10
     ],
     "wap": [
      6,
      10
     ]
    }
   ],
   "overall": {
    "raw": [
     6,
     30
    ],
    "wap": [
     22,
     30
    ],
    "raw_ci": [
     10,
     37
    ],
    "wap_ci": [
     56,
     86
    ]
   }
  },
  "ablation": {
   "note": "LIBERO-Plus test subset of 120 episodes per factor; every ablation translator is trained for the same number of steps as the full model. Entries average three runs.",
   "factors": [
    "Background",
    "Light",
    "Noise",
    "Mean"
   ],
   "raw_subset": {
    "π0": {
     "Light": 92.5,
     "Background": 82.5,
     "Noise": 77.5,
     "Mean": 84.2
    },
    "Fast-WAM": {
     "Light": 82.5,
     "Background": 57.5,
     "Noise": 40.0,
     "Mean": 60.0
    }
   },
   "variants": [
    {
     "name": "Depth only",
     "π0": {
      "Background": 65.0,
      "Light": 62.5,
      "Noise": 67.5,
      "Mean": 65.0
     },
     "Fast-WAM": {
      "Background": 50.0,
      "Light": 50.0,
      "Noise": 42.5,
      "Mean": 47.5
     }
    },
    {
     "name": "Reference + Depth",
     "π0": {
      "Background": 78.5,
      "Light": 80.5,
      "Noise": 79.6,
      "Mean": 79.5
     },
     "Fast-WAM": {
      "Background": 65.0,
      "Light": 67.5,
      "Noise": 50.0,
      "Mean": 60.8
     }
    },
    {
     "name": "Text + Ref + RGB + Depth",
     "π0": {
      "Background": 85.0,
      "Light": 87.5,
      "Noise": 85.0,
      "Mean": 85.8
     },
     "Fast-WAM": {
      "Background": 85.0,
      "Light": 82.5,
      "Noise": 65.0,
      "Mean": 77.5
     }
    },
    {
     "name": "Text + Depth",
     "π0": {
      "Background": 90.0,
      "Light": 89.2,
      "Noise": 88.1,
      "Mean": 89.1
     },
     "Fast-WAM": {
      "Background": 85.0,
      "Light": 85.0,
      "Noise": 65.0,
      "Mean": 78.3
     }
    }
   ],
   "traditional": [
    {
     "name": "CLAHE",
     "shift": "Light",
     "π0": 90.8,
     "Fast-WAM": 80.0
    },
    {
     "name": "Non-local means",
     "shift": "Noise",
     "π0": 71.7,
     "Fast-WAM": 40.0
    },
    {
     "name": "Histogram matching",
     "shift": "Light",
     "π0": 85.8,
     "Fast-WAM": 75.0
    },
    {
     "name": "Histogram matching",
     "shift": "Background",
     "π0": 66.7,
     "Fast-WAM": 30.8
    }
   ]
  },
  "controls": {
   "i2i": {
    "note": "The 1.6B SANA-Sprint model is trained as a direct image-to-image translator that generates the in-domain RGB from the OOD RGB and the structured description, with the same data exposure and number of training steps as WAP.",
    "factors": [
     "Light",
     "Background",
     "Noise",
     "Mean"
    ],
    "rows": [
     {
      "policy": "π0",
      "raw": [
       87.0,
       80.7,
       80.0,
       82.6
      ],
      "sana": [
       78.1,
       68.7,
       73.3,
       73.4
      ],
      "wap": [
       94.8,
       93.6,
       90.3,
       92.9
      ]
     },
     {
      "policy": "Fast-WAM",
      "raw": [
       92.4,
       58.8,
       63.0,
       71.4
      ],
      "sana": [
       68.4,
       70.4,
       48.3,
       62.4
      ],
      "wap": [
       98.7,
       92.1,
       87.9,
       92.9
      ]
     }
    ]
   },
   "gt_depth": {
    "note": "Simulator depth replaces the depth estimated by Depth Anything 3 on the LIBERO-Plus episodes.",
    "factors": [
     "Light",
     "Background",
     "Noise",
     "Mean"
    ],
    "rows": [
     {
      "policy": "π0",
      "estimated": [
       94.8,
       93.6,
       90.3,
       92.9
      ],
      "simulator": [
       95.1,
       93.7,
       91.2,
       93.3
      ]
     },
     {
      "policy": "Fast-WAM",
      "estimated": [
       98.7,
       92.1,
       87.9,
       92.9
      ],
      "simulator": [
       98.8,
       92.1,
       88.6,
       93.2
      ]
     }
    ]
   },
   "unperturbed": "On unperturbed scenes WAP leaves success unchanged after rounding: RoboTwin2.0 Clean 70.7% (π0.5) and 70.0% (X-WAM); LIBERO-Plus Original 94.2% (π0) and 97.6% (Fast-WAM)."
  },
  "runtime": {
   "per_call": {
    "note": "Median seconds per call on an NVIDIA A800. LIBERO-Plus: two 256×256 views; RoboTwin: three 320×240 views. Server time is measured separately; components need not sum to it.",
    "components": [
     "Depth (DA3)",
     "VQ encoding",
     "Autoregressive generation",
     "VQ decoding"
    ],
    "rows": [
     {
      "dataset": "LIBERO-Plus",
      "values": [
       0.088,
       0.366,
       4.232,
       0.072
      ],
      "server": 4.667
     },
     {
      "dataset": "RoboTwin",
      "values": [
       0.106,
       0.349,
       6.023,
       0.133
      ],
      "server": 6.752
     }
    ]
   },
   "episodes": {
    "note": "Means over episodes that succeed both with and without WAP. RoboTwin episode times are estimated; real-robot timings cover the effective execution phase.",
    "rows": [
     {
      "setting": "LIBERO-Plus · π0",
      "steps": [
       185.0,
       164.2
      ],
      "calls": [
       37.4,
       33.3
      ],
      "time": [
       73.0,
       330.8
      ],
      "translation": 249.5
     },
     {
      "setting": "LIBERO-Plus · Fast-WAM",
      "steps": [
       150.7,
       143.7
      ],
      "calls": [
       15.5,
       14.8
      ],
      "time": [
       67.3,
       173.6
      ],
      "translation": 105.1
     },
     {
      "setting": "RoboTwin2.0",
      "steps": [
       536.5,
       425.4
      ],
      "calls": [
       10.8,
       8.7
      ],
      "time": [
       281.0,
       305.1
      ],
      "translation": 78.4
     },
     {
      "setting": "Real robot",
      "steps": [
       5881.8,
       3834.0
      ],
      "calls": [
       245.1,
       159.8
      ],
      "time": [
       284.2,
       1575.6
      ],
      "translation": 1201.3
     }
    ]
   },
   "per_query_s": {
    "LIBERO-Plus π0": 7.5,
    "LIBERO-Plus Fast-WAM": 7.1,
    "RoboTwin": 9.0,
    "Real robot": 7.5
   }
  },
  "errors": {
   "note": "Manual inspection of all failure cases; shares among failures, not frame-level incidence.",
   "shares": [
    {
     "mode": "Depth errors",
     "pct": 76
    },
    {
     "mode": "Contact collapse",
     "pct": 13
    },
    {
     "mode": "Incomplete conversion",
     "pct": 11
    }
   ],
   "regressions": "Under LIBERO-Plus Noise, translation turns 51 successful π0 episodes and 81 successful Fast-WAM episodes into failures."
  },
  "data": {
   "robotwin": {
    "initial": 45226,
    "quality_exclusions": 12676,
    "holdout": 5040,
    "sft": 27510
   },
   "libero": {
    "initial": 572850,
    "quality_exclusions": 75832,
    "holdout": 11751,
    "sft": 485267
   }
  }
 }
};
