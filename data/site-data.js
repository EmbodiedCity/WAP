window.FICTION = {
 "hero": [
  {
   "case": "c001",
   "tab": "Beat block hammer",
   "title": "Beat block hammer",
   "desc": "“Pick the silver hammer head and claw up and hit the block” π0.5 alone failed this episode; with Fiction v1 it succeeded.",
   "video": "assets/hero/c001.mp4",
   "poster": "assets/hero/c001.jpg"
  },
  {
   "case": "c018",
   "tab": "Pick diverse bottles",
   "title": "Pick diverse bottles",
   "desc": "“Use one arm for the liquid container dark brown plastic and the other for the blue-capped plastic bottle.” π0.5 alone failed this episode; with Fiction v1 it succeeded.",
   "video": "assets/hero/c018.mp4",
   "poster": "assets/hero/c018.jpg"
  },
  {
   "case": "c021",
   "tab": "Place A→B right",
   "title": "Place A→B right",
   "desc": "“Put the blue bell with glossy finish to the right of the hand-sized black-gray mouse” π0.5 alone failed this episode; with Fiction v1 it succeeded.",
   "video": "assets/hero/c021.mp4",
   "poster": "assets/hero/c021.jpg"
  }
 ],
 "families": [
  {
   "name": "Pick and place",
   "sub": "Grasp an object and put it somewhere specific · 23 episodes",
   "cases": [
    "c007",
    "c011",
    "c018",
    "c019",
    "c020",
    "c021",
    "c022",
    "c023",
    "c024",
    "c025",
    "c026",
    "c027",
    "c028",
    "c029",
    "c030",
    "c031",
    "c032",
    "c033",
    "c034",
    "c035",
    "c036",
    "c038",
    "c039"
   ]
  },
  {
   "name": "Move and arrange",
   "sub": "Push, slide or reposition objects on the table · 7 episodes",
   "cases": [
    "c000",
    "c012",
    "c013",
    "c014",
    "c015",
    "c040",
    "c041"
   ]
  },
  {
   "name": "Stack and rank",
   "sub": "Order matters: stacking and sorting · 6 episodes",
   "cases": [
    "c002",
    "c003",
    "c042",
    "c043",
    "c044",
    "c045"
   ]
  },
  {
   "name": "Tools, buttons and hinges",
   "sub": "Hammers, stamps, switches, lids and two-arm handovers · 12 episodes",
   "cases": [
    "c001",
    "c004",
    "c005",
    "c006",
    "c008",
    "c009",
    "c010",
    "c016",
    "c017",
    "c037",
    "c046",
    "c047"
   ]
  }
 ],
 "retention": [
  "c052",
  "c053",
  "c054",
  "c055"
 ],
 "failures": [
  "c048",
  "c049",
  "c050",
  "c051"
 ],
 "cases": {
  "c000": {
   "task": "adjust_bottle",
   "title": "Adjust bottle",
   "instruction": "Pick up the green bottle with white label using the left arm in an upright position",
   "seed": 100046,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c000/card.mp4",
   "card_poster": "assets/cases/c000/poster.jpg",
   "triptych": "assets/cases/c000/triptych.mp4",
   "rollout": "assets/cases/c000/rollout.mp4",
   "reference": "assets/cases/c000/reference.jpg"
  },
  "c001": {
   "task": "beat_block_hammer",
   "title": "Beat block hammer",
   "instruction": "Pick the silver hammer head and claw up and hit the block",
   "seed": 100127,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c001/card.mp4",
   "card_poster": "assets/cases/c001/poster.jpg",
   "triptych": "assets/cases/c001/triptych.mp4",
   "rollout": "assets/cases/c001/rollout.mp4",
   "reference": "assets/cases/c001/reference.jpg"
  },
  "c002": {
   "task": "blocks_ranking_rgb",
   "title": "Blocks ranking rgb",
   "instruction": "Place red block, green block, and blue block sequentially in a row, starting with red block.",
   "seed": 100080,
   "raw_success": false,
   "success": true,
   "decisions": 11,
   "card_video": "assets/cases/c002/card.mp4",
   "card_poster": "assets/cases/c002/poster.jpg",
   "triptych": "assets/cases/c002/triptych.mp4",
   "rollout": "assets/cases/c002/rollout.mp4",
   "reference": "assets/cases/c002/reference.jpg"
  },
  "c003": {
   "task": "blocks_ranking_size",
   "title": "Blocks ranking size",
   "instruction": "Place large block, medium block, and small block in order at the table's center.",
   "seed": 100018,
   "raw_success": false,
   "success": true,
   "decisions": 14,
   "card_video": "assets/cases/c003/card.mp4",
   "card_poster": "assets/cases/c003/poster.jpg",
   "triptych": "assets/cases/c003/triptych.mp4",
   "rollout": "assets/cases/c003/rollout.mp4",
   "reference": "assets/cases/c003/reference.jpg"
  },
  "c004": {
   "task": "click_alarmclock",
   "title": "Click alarmclock",
   "instruction": "Click the top button of the alarm-clock with beige screen",
   "seed": 100042,
   "raw_success": false,
   "success": true,
   "decisions": 2,
   "card_video": "assets/cases/c004/card.mp4",
   "card_poster": "assets/cases/c004/poster.jpg",
   "triptych": "assets/cases/c004/triptych.mp4",
   "rollout": "assets/cases/c004/rollout.mp4",
   "reference": "assets/cases/c004/reference.jpg"
  },
  "c005": {
   "task": "click_bell",
   "title": "Click bell",
   "instruction": "Click the bell with raised round top's top center on the table.",
   "seed": 100083,
   "raw_success": false,
   "success": true,
   "decisions": 2,
   "card_video": "assets/cases/c005/card.mp4",
   "card_poster": "assets/cases/c005/poster.jpg",
   "triptych": "assets/cases/c005/triptych.mp4",
   "rollout": "assets/cases/c005/rollout.mp4",
   "reference": "assets/cases/c005/reference.jpg"
  },
  "c006": {
   "task": "dump_bin_bigbin",
   "title": "Dump bin bigbin",
   "instruction": "Take the small bin for table waste and empty it.",
   "seed": 100046,
   "raw_success": false,
   "success": true,
   "decisions": 9,
   "card_video": "assets/cases/c006/card.mp4",
   "card_poster": "assets/cases/c006/poster.jpg",
   "triptych": "assets/cases/c006/triptych.mp4",
   "rollout": "assets/cases/c006/rollout.mp4",
   "reference": "assets/cases/c006/reference.jpg"
  },
  "c007": {
   "task": "grab_roller",
   "title": "Grab roller",
   "instruction": "Use arms to grab the light brown cylindrical roller.",
   "seed": 100048,
   "raw_success": false,
   "success": true,
   "decisions": 2,
   "card_video": "assets/cases/c007/card.mp4",
   "card_poster": "assets/cases/c007/poster.jpg",
   "triptych": "assets/cases/c007/triptych.mp4",
   "rollout": "assets/cases/c007/rollout.mp4",
   "reference": "assets/cases/c007/reference.jpg"
  },
  "c008": {
   "task": "handover_block",
   "title": "Handover block",
   "instruction": "Pass the red block to the right arm and set it down.",
   "seed": 100023,
   "raw_success": false,
   "success": true,
   "decisions": 6,
   "card_video": "assets/cases/c008/card.mp4",
   "card_poster": "assets/cases/c008/poster.jpg",
   "triptych": "assets/cases/c008/triptych.mp4",
   "rollout": "assets/cases/c008/rollout.mp4",
   "reference": "assets/cases/c008/reference.jpg"
  },
  "c009": {
   "task": "handover_mic",
   "title": "Handover mic",
   "instruction": "Grab the microphone with cylindrical handle from the table and pass it over.",
   "seed": 100118,
   "raw_success": false,
   "success": true,
   "decisions": 4,
   "card_video": "assets/cases/c009/card.mp4",
   "card_poster": "assets/cases/c009/poster.jpg",
   "triptych": "assets/cases/c009/triptych.mp4",
   "rollout": "assets/cases/c009/rollout.mp4",
   "reference": "assets/cases/c009/reference.jpg"
  },
  "c010": {
   "task": "hanging_mug",
   "title": "Hanging mug",
   "instruction": "Grab the ceramic mug, turn it, set it on the table, then hang it on the rack with straight and slanted rods.",
   "seed": 100178,
   "raw_success": false,
   "success": true,
   "decisions": 7,
   "card_video": "assets/cases/c010/card.mp4",
   "card_poster": "assets/cases/c010/poster.jpg",
   "triptych": "assets/cases/c010/triptych.mp4",
   "rollout": "assets/cases/c010/rollout.mp4",
   "reference": "assets/cases/c010/reference.jpg"
  },
  "c011": {
   "task": "lift_pot",
   "title": "Lift pot",
   "instruction": "Use both arms to lift the gray kitchenpot with rounded edges",
   "seed": 100235,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c011/card.mp4",
   "card_poster": "assets/cases/c011/poster.jpg",
   "triptych": "assets/cases/c011/triptych.mp4",
   "rollout": "assets/cases/c011/rollout.mp4",
   "reference": "assets/cases/c011/reference.jpg"
  },
  "c012": {
   "task": "move_can_pot",
   "title": "Move can pot",
   "instruction": "Use the right arm to grab the sauce can with red lid and place it by the medium kitchenpot",
   "seed": 100003,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c012/card.mp4",
   "card_poster": "assets/cases/c012/poster.jpg",
   "triptych": "assets/cases/c012/triptych.mp4",
   "rollout": "assets/cases/c012/rollout.mp4",
   "reference": "assets/cases/c012/reference.jpg"
  },
  "c013": {
   "task": "move_pillbottle_pad",
   "title": "Move pillbottle pad",
   "instruction": "Use the right arm to grab the hand-sized orange capped bottle and place it",
   "seed": 100025,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c013/card.mp4",
   "card_poster": "assets/cases/c013/poster.jpg",
   "triptych": "assets/cases/c013/triptych.mp4",
   "rollout": "assets/cases/c013/rollout.mp4",
   "reference": "assets/cases/c013/reference.jpg"
  },
  "c014": {
   "task": "move_playingcard_away",
   "title": "Move playingcard away",
   "instruction": "Pick up the rectangular playingcards pack and move it outward.",
   "seed": 100062,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c014/card.mp4",
   "card_poster": "assets/cases/c014/poster.jpg",
   "triptych": "assets/cases/c014/triptych.mp4",
   "rollout": "assets/cases/c014/rollout.mp4",
   "reference": "assets/cases/c014/reference.jpg"
  },
  "c015": {
   "task": "move_stapler_pad",
   "title": "Move stapler pad",
   "instruction": "Place the red plastic stapler on the Red colored mat.",
   "seed": 100046,
   "raw_success": false,
   "success": true,
   "decisions": 7,
   "card_video": "assets/cases/c015/card.mp4",
   "card_poster": "assets/cases/c015/poster.jpg",
   "triptych": "assets/cases/c015/triptych.mp4",
   "rollout": "assets/cases/c015/rollout.mp4",
   "reference": "assets/cases/c015/reference.jpg"
  },
  "c016": {
   "task": "open_laptop",
   "title": "Open laptop",
   "instruction": "Grab the portable laptop and open it.",
   "seed": 100099,
   "raw_success": false,
   "success": true,
   "decisions": 2,
   "card_video": "assets/cases/c016/card.mp4",
   "card_poster": "assets/cases/c016/poster.jpg",
   "triptych": "assets/cases/c016/triptych.mp4",
   "rollout": "assets/cases/c016/rollout.mp4",
   "reference": "assets/cases/c016/reference.jpg"
  },
  "c017": {
   "task": "open_microwave",
   "title": "Open microwave",
   "instruction": "Move the left arm and open the kitchen microwave with slanted shape.",
   "seed": 100073,
   "raw_success": false,
   "success": true,
   "decisions": 10,
   "card_video": "assets/cases/c017/card.mp4",
   "card_poster": "assets/cases/c017/poster.jpg",
   "triptych": "assets/cases/c017/triptych.mp4",
   "rollout": "assets/cases/c017/rollout.mp4",
   "reference": "assets/cases/c017/reference.jpg"
  },
  "c018": {
   "task": "pick_diverse_bottles",
   "title": "Pick diverse bottles",
   "instruction": "Use one arm for the liquid container dark brown plastic and the other for the blue-capped plastic bottle.",
   "seed": 100227,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c018/card.mp4",
   "card_poster": "assets/cases/c018/poster.jpg",
   "triptych": "assets/cases/c018/triptych.mp4",
   "rollout": "assets/cases/c018/rollout.mp4",
   "reference": "assets/cases/c018/reference.jpg"
  },
  "c019": {
   "task": "pick_dual_bottles",
   "title": "Pick dual bottles",
   "instruction": "Take hold of the plastic soda bottle and the green plastic bottle with ridged bottom at once.",
   "seed": 100018,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c019/card.mp4",
   "card_poster": "assets/cases/c019/poster.jpg",
   "triptych": "assets/cases/c019/triptych.mp4",
   "rollout": "assets/cases/c019/rollout.mp4",
   "reference": "assets/cases/c019/reference.jpg"
  },
  "c020": {
   "task": "place_a2b_left",
   "title": "Place A→B left",
   "instruction": "Set the plastic toycar on the left side of the soap bar shaped rectangular",
   "seed": 100031,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c020/card.mp4",
   "card_poster": "assets/cases/c020/poster.jpg",
   "triptych": "assets/cases/c020/triptych.mp4",
   "rollout": "assets/cases/c020/rollout.mp4",
   "reference": "assets/cases/c020/reference.jpg"
  },
  "c021": {
   "task": "place_a2b_right",
   "title": "Place A→B right",
   "instruction": "Put the blue bell with glossy finish to the right of the hand-sized black-gray mouse",
   "seed": 100011,
   "raw_success": false,
   "success": true,
   "decisions": 4,
   "card_video": "assets/cases/c021/card.mp4",
   "card_poster": "assets/cases/c021/poster.jpg",
   "triptych": "assets/cases/c021/triptych.mp4",
   "rollout": "assets/cases/c021/rollout.mp4",
   "reference": "assets/cases/c021/reference.jpg"
  },
  "c022": {
   "task": "place_bread_basket",
   "title": "Place bread basket",
   "instruction": "Place the rounded oval bread into the woven shallow breadbasket.",
   "seed": 100043,
   "raw_success": false,
   "success": true,
   "decisions": 7,
   "card_video": "assets/cases/c022/card.mp4",
   "card_poster": "assets/cases/c022/poster.jpg",
   "triptych": "assets/cases/c022/triptych.mp4",
   "rollout": "assets/cases/c022/rollout.mp4",
   "reference": "assets/cases/c022/reference.jpg"
  },
  "c023": {
   "task": "place_bread_skillet",
   "title": "Place bread skillet",
   "instruction": "Hold the versatile skillet for frying and sauteing with the right arm; the other arm places the soft rectangular bread loaf.",
   "seed": 100219,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c023/card.mp4",
   "card_poster": "assets/cases/c023/poster.jpg",
   "triptych": "assets/cases/c023/triptych.mp4",
   "rollout": "assets/cases/c023/rollout.mp4",
   "reference": "assets/cases/c023/reference.jpg"
  },
  "c024": {
   "task": "place_burger_fries",
   "title": "Place burger fries",
   "instruction": "Place the cardboard hamburg box and the hand-sized fries container onto the smooth green tray.",
   "seed": 100085,
   "raw_success": false,
   "success": true,
   "decisions": 5,
   "card_video": "assets/cases/c024/card.mp4",
   "card_poster": "assets/cases/c024/poster.jpg",
   "triptych": "assets/cases/c024/triptych.mp4",
   "rollout": "assets/cases/c024/rollout.mp4",
   "reference": "assets/cases/c024/reference.jpg"
  },
  "c025": {
   "task": "place_can_basket",
   "title": "Place can basket",
   "instruction": "Grab the cylindrical brown drink can with white markings, put it in the yellow rectangular basket with dual grips, lift the yellow rectangular basket with dual grips.",
   "seed": 100135,
   "raw_success": false,
   "success": true,
   "decisions": 5,
   "card_video": "assets/cases/c025/card.mp4",
   "card_poster": "assets/cases/c025/poster.jpg",
   "triptych": "assets/cases/c025/triptych.mp4",
   "rollout": "assets/cases/c025/rollout.mp4",
   "reference": "assets/cases/c025/reference.jpg"
  },
  "c026": {
   "task": "place_cans_plasticbox",
   "title": "Place cans plasticbox",
   "instruction": "Pick up the lightweight cylindrical metal can and the lightweight cylindrical metal can together, then drop each into the hard plastic rectangular box",
   "seed": 100058,
   "raw_success": false,
   "success": true,
   "decisions": 5,
   "card_video": "assets/cases/c026/card.mp4",
   "card_poster": "assets/cases/c026/poster.jpg",
   "triptych": "assets/cases/c026/triptych.mp4",
   "rollout": "assets/cases/c026/rollout.mp4",
   "reference": "assets/cases/c026/reference.jpg"
  },
  "c027": {
   "task": "place_container_plate",
   "title": "Place container plate",
   "instruction": "Use the right arm to set the cup with rounded edges on the smooth round plate for serving.",
   "seed": 100081,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c027/card.mp4",
   "card_poster": "assets/cases/c027/poster.jpg",
   "triptych": "assets/cases/c027/triptych.mp4",
   "rollout": "assets/cases/c027/rollout.mp4",
   "reference": "assets/cases/c027/reference.jpg"
  },
  "c028": {
   "task": "place_dual_shoes",
   "title": "Place dual shoes",
   "instruction": "Grab two the white shoe, point tips left, place in the orange box for keeping shoes.",
   "seed": 100060,
   "raw_success": false,
   "success": true,
   "decisions": 6,
   "card_video": "assets/cases/c028/card.mp4",
   "card_poster": "assets/cases/c028/poster.jpg",
   "triptych": "assets/cases/c028/triptych.mp4",
   "rollout": "assets/cases/c028/rollout.mp4",
   "reference": "assets/cases/c028/reference.jpg"
  },
  "c029": {
   "task": "place_empty_cup",
   "title": "Place empty cup",
   "instruction": "Place the handheld round blue cup on top of the disc-shaped light gray coaster.",
   "seed": 100047,
   "raw_success": false,
   "success": true,
   "decisions": 4,
   "card_video": "assets/cases/c029/card.mp4",
   "card_poster": "assets/cases/c029/poster.jpg",
   "triptych": "assets/cases/c029/triptych.mp4",
   "rollout": "assets/cases/c029/rollout.mp4",
   "reference": "assets/cases/c029/reference.jpg"
  },
  "c030": {
   "task": "place_fan",
   "title": "Place fan",
   "instruction": "Use the left arm to grab the off-white fan with beige accents, then place it on the Yellow mat facing the robot.",
   "seed": 100026,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c030/card.mp4",
   "card_poster": "assets/cases/c030/poster.jpg",
   "triptych": "assets/cases/c030/triptych.mp4",
   "rollout": "assets/cases/c030/rollout.mp4",
   "reference": "assets/cases/c030/reference.jpg"
  },
  "c031": {
   "task": "place_mouse_pad",
   "title": "Place mouse pad",
   "instruction": "Pick up the flat-bottomed mouse and set it on the Green mat.",
   "seed": 100058,
   "raw_success": false,
   "success": true,
   "decisions": 6,
   "card_video": "assets/cases/c031/card.mp4",
   "card_poster": "assets/cases/c031/poster.jpg",
   "triptych": "assets/cases/c031/triptych.mp4",
   "rollout": "assets/cases/c031/rollout.mp4",
   "reference": "assets/cases/c031/reference.jpg"
  },
  "c032": {
   "task": "place_object_basket",
   "title": "Place object basket",
   "instruction": "Move the hard black box for card deck to the yellow rectangular basket with dual grips, then shift the yellow rectangular basket with dual grips.",
   "seed": 100131,
   "raw_success": false,
   "success": true,
   "decisions": 5,
   "card_video": "assets/cases/c032/card.mp4",
   "card_poster": "assets/cases/c032/poster.jpg",
   "triptych": "assets/cases/c032/triptych.mp4",
   "rollout": "assets/cases/c032/rollout.mp4",
   "reference": "assets/cases/c032/reference.jpg"
  },
  "c033": {
   "task": "place_object_scale",
   "title": "Place object scale",
   "instruction": "Pick the bell with raised round top up and put it on the electronicscale with gold round platform",
   "seed": 100017,
   "raw_success": false,
   "success": true,
   "decisions": 7,
   "card_video": "assets/cases/c033/card.mp4",
   "card_poster": "assets/cases/c033/poster.jpg",
   "triptych": "assets/cases/c033/triptych.mp4",
   "rollout": "assets/cases/c033/rollout.mp4",
   "reference": "assets/cases/c033/reference.jpg"
  },
  "c034": {
   "task": "place_object_stand",
   "title": "Place object stand",
   "instruction": "Use the left arm to place the lightweight bell with smooth surface on the angled rectangular metal displaystand",
   "seed": 100037,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c034/card.mp4",
   "card_poster": "assets/cases/c034/poster.jpg",
   "triptych": "assets/cases/c034/triptych.mp4",
   "rollout": "assets/cases/c034/rollout.mp4",
   "reference": "assets/cases/c034/reference.jpg"
  },
  "c035": {
   "task": "place_phone_stand",
   "title": "Place phone stand",
   "instruction": "Set the smartphone with black display on the adjustable phone holder.",
   "seed": 100127,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c035/card.mp4",
   "card_poster": "assets/cases/c035/poster.jpg",
   "triptych": "assets/cases/c035/triptych.mp4",
   "rollout": "assets/cases/c035/rollout.mp4",
   "reference": "assets/cases/c035/reference.jpg"
  },
  "c036": {
   "task": "place_shoe",
   "title": "Place shoe",
   "instruction": "Pick up the white shoe from the table and set it on the mat",
   "seed": 100108,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c036/card.mp4",
   "card_poster": "assets/cases/c036/poster.jpg",
   "triptych": "assets/cases/c036/triptych.mp4",
   "rollout": "assets/cases/c036/rollout.mp4",
   "reference": "assets/cases/c036/reference.jpg"
  },
  "c037": {
   "task": "press_stapler",
   "title": "Press stapler",
   "instruction": "Use the right arm to press the compact stapler.",
   "seed": 100072,
   "raw_success": false,
   "success": true,
   "decisions": 2,
   "card_video": "assets/cases/c037/card.mp4",
   "card_poster": "assets/cases/c037/poster.jpg",
   "triptych": "assets/cases/c037/triptych.mp4",
   "rollout": "assets/cases/c037/rollout.mp4",
   "reference": "assets/cases/c037/reference.jpg"
  },
  "c038": {
   "task": "put_bottles_dustbin",
   "title": "Put bottles dustbin",
   "instruction": "Ensure the dustbin the curved rectangular trash can contains the yellow bottle with elongated cylinder body, the bottle with ridges, and the medium black bottle.",
   "seed": 100122,
   "raw_success": false,
   "success": true,
   "decisions": 14,
   "card_video": "assets/cases/c038/card.mp4",
   "card_poster": "assets/cases/c038/poster.jpg",
   "triptych": "assets/cases/c038/triptych.mp4",
   "rollout": "assets/cases/c038/rollout.mp4",
   "reference": "assets/cases/c038/reference.jpg"
  },
  "c039": {
   "task": "put_object_cabinet",
   "title": "Put object cabinet",
   "instruction": "Open the slanted wooden cabinet's drawer and set the light yellow cleaning soap inside with the other arm.",
   "seed": 100926,
   "raw_success": false,
   "success": true,
   "decisions": 6,
   "card_video": "assets/cases/c039/card.mp4",
   "card_poster": "assets/cases/c039/poster.jpg",
   "triptych": "assets/cases/c039/triptych.mp4",
   "rollout": "assets/cases/c039/rollout.mp4",
   "reference": "assets/cases/c039/reference.jpg"
  },
  "c040": {
   "task": "rotate_qrcode",
   "title": "Rotate qrcode",
   "instruction": "Grab the tabletop paymentsign, lift it, and rotate to see the qrcode.",
   "seed": 100024,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c040/card.mp4",
   "card_poster": "assets/cases/c040/poster.jpg",
   "triptych": "assets/cases/c040/triptych.mp4",
   "rollout": "assets/cases/c040/rollout.mp4",
   "reference": "assets/cases/c040/reference.jpg"
  },
  "c041": {
   "task": "scan_object",
   "title": "Scan object",
   "instruction": "Grab the beige box with golden decoration while grabbing the black scanner with ergonomic handle with the other arm, then scan.",
   "seed": 100092,
   "raw_success": false,
   "success": true,
   "decisions": 4,
   "card_video": "assets/cases/c041/card.mp4",
   "card_poster": "assets/cases/c041/poster.jpg",
   "triptych": "assets/cases/c041/triptych.mp4",
   "rollout": "assets/cases/c041/rollout.mp4",
   "reference": "assets/cases/c041/reference.jpg"
  },
  "c042": {
   "task": "stack_blocks_three",
   "title": "Stack blocks three",
   "instruction": "Create a three-level stack with blue block supported by green block, which is supported by red block.",
   "seed": 100107,
   "raw_success": false,
   "success": true,
   "decisions": 9,
   "card_video": "assets/cases/c042/card.mp4",
   "card_poster": "assets/cases/c042/poster.jpg",
   "triptych": "assets/cases/c042/triptych.mp4",
   "rollout": "assets/cases/c042/rollout.mp4",
   "reference": "assets/cases/c042/reference.jpg"
  },
  "c043": {
   "task": "stack_blocks_two",
   "title": "Stack blocks two",
   "instruction": "Move red block to the center, then put green block on top.",
   "seed": 100008,
   "raw_success": false,
   "success": true,
   "decisions": 6,
   "card_video": "assets/cases/c043/card.mp4",
   "card_poster": "assets/cases/c043/poster.jpg",
   "triptych": "assets/cases/c043/triptych.mp4",
   "rollout": "assets/cases/c043/rollout.mp4",
   "reference": "assets/cases/c043/reference.jpg"
  },
  "c044": {
   "task": "stack_bowls_three",
   "title": "Stack bowls three",
   "instruction": "Start stacking the small smooth brown-rimmed bowl from the bottom to the top.",
   "seed": 100134,
   "raw_success": false,
   "success": true,
   "decisions": 9,
   "card_video": "assets/cases/c044/card.mp4",
   "card_poster": "assets/cases/c044/poster.jpg",
   "triptych": "assets/cases/c044/triptych.mp4",
   "rollout": "assets/cases/c044/rollout.mp4",
   "reference": "assets/cases/c044/reference.jpg"
  },
  "c045": {
   "task": "stack_bowls_two",
   "title": "Stack bowls two",
   "instruction": "Stack the light blue bowl with darkened rim directly over the smooth bowl with glossy finish.",
   "seed": 100004,
   "raw_success": false,
   "success": true,
   "decisions": 6,
   "card_video": "assets/cases/c045/card.mp4",
   "card_poster": "assets/cases/c045/poster.jpg",
   "triptych": "assets/cases/c045/triptych.mp4",
   "rollout": "assets/cases/c045/rollout.mp4",
   "reference": "assets/cases/c045/reference.jpg"
  },
  "c046": {
   "task": "stamp_seal",
   "title": "Stamp seal",
   "instruction": "Use the right arm to grab the reddish rectangular seal, stamp Gray.",
   "seed": 100160,
   "raw_success": false,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c046/card.mp4",
   "card_poster": "assets/cases/c046/poster.jpg",
   "triptych": "assets/cases/c046/triptych.mp4",
   "rollout": "assets/cases/c046/rollout.mp4",
   "reference": "assets/cases/c046/reference.jpg"
  },
  "c047": {
   "task": "turn_switch",
   "title": "Turn switch",
   "instruction": "Activate the switch at the lightweight plastic switch angled edges",
   "seed": 100031,
   "raw_success": false,
   "success": true,
   "decisions": 2,
   "card_video": "assets/cases/c047/card.mp4",
   "card_poster": "assets/cases/c047/poster.jpg",
   "triptych": "assets/cases/c047/triptych.mp4",
   "rollout": "assets/cases/c047/rollout.mp4",
   "reference": "assets/cases/c047/reference.jpg"
  },
  "c048": {
   "task": "place_fan",
   "title": "Place fan",
   "instruction": "Pick up the portable curved handle fan and set it on the Magenta mat facing the robot.",
   "seed": 100053,
   "raw_success": false,
   "success": false,
   "decisions": 8,
   "card_video": "assets/cases/c048/card.mp4",
   "card_poster": "assets/cases/c048/poster.jpg",
   "triptych": "assets/cases/c048/triptych.mp4",
   "rollout": "assets/cases/c048/rollout.mp4",
   "reference": "assets/cases/c048/reference.jpg"
  },
  "c049": {
   "task": "click_bell",
   "title": "Click bell",
   "instruction": "Direct the right arm to click the palm-sized bell's top.",
   "seed": 100066,
   "raw_success": false,
   "success": false,
   "decisions": 8,
   "card_video": "assets/cases/c049/card.mp4",
   "card_poster": "assets/cases/c049/poster.jpg",
   "triptych": "assets/cases/c049/triptych.mp4",
   "rollout": "assets/cases/c049/rollout.mp4",
   "reference": "assets/cases/c049/reference.jpg"
  },
  "c050": {
   "task": "place_mouse_pad",
   "title": "Place mouse pad",
   "instruction": "Grab the small rounded plastic mouse and set it on the Green mat.",
   "seed": 100104,
   "raw_success": false,
   "success": false,
   "decisions": 8,
   "card_video": "assets/cases/c050/card.mp4",
   "card_poster": "assets/cases/c050/poster.jpg",
   "triptych": "assets/cases/c050/triptych.mp4",
   "rollout": "assets/cases/c050/rollout.mp4",
   "reference": "assets/cases/c050/reference.jpg"
  },
  "c051": {
   "task": "put_bottles_dustbin",
   "title": "Put bottles dustbin",
   "instruction": "Move all of the yellow bottle with elongated cylinder body, the bottle with ridges, and the plastic bottle with ridges near bottom into the simple black garbage bin.",
   "seed": 100049,
   "raw_success": false,
   "success": false,
   "decisions": 34,
   "card_video": "assets/cases/c051/card.mp4",
   "card_poster": "assets/cases/c051/poster.jpg",
   "triptych": "assets/cases/c051/triptych.mp4",
   "rollout": "assets/cases/c051/rollout.mp4",
   "reference": "assets/cases/c051/reference.jpg"
  },
  "c052": {
   "task": "adjust_bottle",
   "title": "Adjust bottle",
   "instruction": "Pick up the green bottle using the right arm in an upright position",
   "seed": 100058,
   "raw_success": true,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c052/card.mp4",
   "card_poster": "assets/cases/c052/poster.jpg",
   "triptych": "assets/cases/c052/triptych.mp4",
   "rollout": "assets/cases/c052/rollout.mp4",
   "reference": "assets/cases/c052/reference.jpg"
  },
  "c053": {
   "task": "pick_dual_bottles",
   "title": "Pick dual bottles",
   "instruction": "Use one arm for the plastic soda bottle and the other for the green bottle with white label.",
   "seed": 100094,
   "raw_success": true,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c053/card.mp4",
   "card_poster": "assets/cases/c053/poster.jpg",
   "triptych": "assets/cases/c053/triptych.mp4",
   "rollout": "assets/cases/c053/rollout.mp4",
   "reference": "assets/cases/c053/reference.jpg"
  },
  "c054": {
   "task": "shake_bottle",
   "title": "Shake bottle",
   "instruction": "Pick up the bottle with white cap and shake it.",
   "seed": 100119,
   "raw_success": true,
   "success": true,
   "decisions": 3,
   "card_video": "assets/cases/c054/card.mp4",
   "card_poster": "assets/cases/c054/poster.jpg",
   "triptych": "assets/cases/c054/triptych.mp4",
   "rollout": "assets/cases/c054/rollout.mp4",
   "reference": "assets/cases/c054/reference.jpg"
  },
  "c055": {
   "task": "click_bell",
   "title": "Click bell",
   "instruction": "Use the left arm to press the smooth metal bell's top center.",
   "seed": 100008,
   "raw_success": true,
   "success": true,
   "decisions": 2,
   "card_video": "assets/cases/c055/card.mp4",
   "card_poster": "assets/cases/c055/poster.jpg",
   "triptych": "assets/cases/c055/triptych.mp4",
   "rollout": "assets/cases/c055/rollout.mp4",
   "reference": "assets/cases/c055/reference.jpg"
  }
 },
 "compares": [
  {
   "before": "assets/compare/0-raw.jpg",
   "after": "assets/compare/0-fiction.jpg",
   "caption": "Beat block hammer · policy query at step 50"
  },
  {
   "before": "assets/compare/1-raw.jpg",
   "after": "assets/compare/1-fiction.jpg",
   "caption": "Open microwave · policy query at step 250"
  },
  {
   "before": "assets/compare/2-raw.jpg",
   "after": "assets/compare/2-fiction.jpg",
   "caption": "Pick dual bottles · policy query at step 50"
  },
  {
   "before": "assets/compare/3-raw.jpg",
   "after": "assets/compare/3-fiction.jpg",
   "caption": "Lift pot · policy query at step 50"
  }
 ],
 "inputDemo": [
  {
   "src": "assets/inputs/depth.png",
   "caption": "Current depth, three cameras (input)"
  },
  {
   "src": "assets/inputs/reference.jpg",
   "caption": "Clean reference from another training episode (input)"
  },
  {
   "src": "assets/inputs/fiction.jpg",
   "caption": "Fiction output, sent to π0.5"
  }
 ],
 "perTask": [
  {
   "task": "adjust_bottle",
   "n": 100,
   "raw": 82,
   "fic": 99
  },
  {
   "task": "beat_block_hammer",
   "n": 100,
   "raw": 29,
   "fic": 54
  },
  {
   "task": "blocks_ranking_rgb",
   "n": 100,
   "raw": 45,
   "fic": 18
  },
  {
   "task": "blocks_ranking_size",
   "n": 100,
   "raw": 22,
   "fic": 48
  },
  {
   "task": "click_alarmclock",
   "n": 100,
   "raw": 52,
   "fic": 44
  },
  {
   "task": "click_bell",
   "n": 100,
   "raw": 37,
   "fic": 33
  },
  {
   "task": "dump_bin_bigbin",
   "n": 100,
   "raw": 81,
   "fic": 86
  },
  {
   "task": "grab_roller",
   "n": 100,
   "raw": 96,
   "fic": 97
  },
  {
   "task": "handover_block",
   "n": 100,
   "raw": 17,
   "fic": 28
  },
  {
   "task": "handover_mic",
   "n": 100,
   "raw": 9,
   "fic": 80
  },
  {
   "task": "hanging_mug",
   "n": 100,
   "raw": 15,
   "fic": 28
  },
  {
   "task": "lift_pot",
   "n": 100,
   "raw": 33,
   "fic": 96
  },
  {
   "task": "move_can_pot",
   "n": 100,
   "raw": 12,
   "fic": 44
  },
  {
   "task": "move_pillbottle_pad",
   "n": 100,
   "raw": 26,
   "fic": 46
  },
  {
   "task": "move_playingcard_away",
   "n": 100,
   "raw": 70,
   "fic": 91
  },
  {
   "task": "move_stapler_pad",
   "n": 100,
   "raw": 18,
   "fic": 9
  },
  {
   "task": "open_laptop",
   "n": 100,
   "raw": 70,
   "fic": 93
  },
  {
   "task": "open_microwave",
   "n": 100,
   "raw": 48,
   "fic": 89
  },
  {
   "task": "pick_diverse_bottles",
   "n": 100,
   "raw": 44,
   "fic": 62
  },
  {
   "task": "pick_dual_bottles",
   "n": 100,
   "raw": 54,
   "fic": 81
  },
  {
   "task": "place_a2b_left",
   "n": 100,
   "raw": 39,
   "fic": 71
  },
  {
   "task": "place_a2b_right",
   "n": 100,
   "raw": 38,
   "fic": 62
  },
  {
   "task": "place_bread_basket",
   "n": 100,
   "raw": 54,
   "fic": 62
  },
  {
   "task": "place_bread_skillet",
   "n": 100,
   "raw": 52,
   "fic": 64
  },
  {
   "task": "place_burger_fries",
   "n": 100,
   "raw": 84,
   "fic": 71
  },
  {
   "task": "place_can_basket",
   "n": 100,
   "raw": 12,
   "fic": 54
  },
  {
   "task": "place_cans_plasticbox",
   "n": 100,
   "raw": 72,
   "fic": 44
  },
  {
   "task": "place_container_plate",
   "n": 100,
   "raw": 70,
   "fic": 91
  },
  {
   "task": "place_dual_shoes",
   "n": 100,
   "raw": 44,
   "fic": 38
  },
  {
   "task": "place_empty_cup",
   "n": 100,
   "raw": 76,
   "fic": 88
  },
  {
   "task": "place_fan",
   "n": 100,
   "raw": 22,
   "fic": 63
  },
  {
   "task": "place_mouse_pad",
   "n": 100,
   "raw": 28,
   "fic": 25
  },
  {
   "task": "place_object_basket",
   "n": 100,
   "raw": 34,
   "fic": 57
  },
  {
   "task": "place_object_scale",
   "n": 100,
   "raw": 46,
   "fic": 66
  },
  {
   "task": "place_object_stand",
   "n": 100,
   "raw": 49,
   "fic": 82
  },
  {
   "task": "place_phone_stand",
   "n": 100,
   "raw": 37,
   "fic": 49
  },
  {
   "task": "place_shoe",
   "n": 100,
   "raw": 49,
   "fic": 86
  },
  {
   "task": "press_stapler",
   "n": 100,
   "raw": 68,
   "fic": 76
  },
  {
   "task": "put_bottles_dustbin",
   "n": 100,
   "raw": 49,
   "fic": 74
  },
  {
   "task": "put_object_cabinet",
   "n": 100,
   "raw": 19,
   "fic": 28
  },
  {
   "task": "rotate_qrcode",
   "n": 100,
   "raw": 23,
   "fic": 76
  },
  {
   "task": "scan_object",
   "n": 100,
   "raw": 37,
   "fic": 41
  },
  {
   "task": "shake_bottle",
   "n": 100,
   "raw": 100,
   "fic": 99
  },
  {
   "task": "shake_bottle_horizontally",
   "n": 100,
   "raw": 100,
   "fic": 97
  },
  {
   "task": "stack_blocks_three",
   "n": 100,
   "raw": 15,
   "fic": 15
  },
  {
   "task": "stack_blocks_two",
   "n": 100,
   "raw": 42,
   "fic": 50
  },
  {
   "task": "stack_bowls_three",
   "n": 100,
   "raw": 51,
   "fic": 65
  },
  {
   "task": "stack_bowls_two",
   "n": 100,
   "raw": 72,
   "fic": 89
  },
  {
   "task": "stamp_seal",
   "n": 100,
   "raw": 33,
   "fic": 33
  },
  {
   "task": "turn_switch",
   "n": 100,
   "raw": 23,
   "fic": 36
  }
 ],
 "results5k": {
  "overall": {
   "raw": [
    2298,
    5000
   ],
   "fic": [
    3078,
    5000
   ]
  },
  "rescue": {
   "raw": [
    0,
    2702
   ],
   "fic": [
    1306,
    2702
   ]
  },
  "retention": {
   "raw": [
    2298,
    2298
   ],
   "fic": [
    1772,
    2298
   ]
  }
 }
};
