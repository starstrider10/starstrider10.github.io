// [title, context, frames, stable URL slug, collection]. Frames use ID or URL, width, height, alt and optional clip.
const selection = [
  ["Wisteria", "Portraits", [
    ["paf4b26e51a6da9ce", 2000, 1333, "A figure framed by the walkway under flowering vines"],
    ["p30dcaeff7f08b9d2", 1126, 2000, "Looking up toward purple clusters of flowers in shade"],
    ["pfc647e983ce501e0", 2000, 1126, "A portrait framed by hanging wisteria and late sunlight"],
    ["p111fcc88d9c02917", 2000, 1333, "Hands catching a stripe of sunlight beneath the trellis"],
    ["pc5827b836f5059ed", 1333, 2000, "Portrait under sunlit purple flowers"]
  ], "wisteria", "portraits"],
  ["Deception", "Fine art", [
    ["p0747a73da611fa21", 1333, 2000, "A boat drawing a broad white wake in dark water"]
  ], "deception", "archive"],
  ["Fire Hunters", "Batu Ferringhi, Malaysia", [
    ["p6929f6482af1d757", 1333, 2000, "A performer spins a shower of sparks across the sand"],
    ["p9bf393f3ed4180c4", 1600, 2000, "A plume of fire rises high against the night sky"],
    ["p0b550c88eca6851f", 2000, 1333, "A performer holding a burning torch above the crowd"],
    ["pe6db01197d4f2706", 2000, 1125, "Flames illuminate a low sweeping movement against the dark water"],
    ["pfc4c5d6ff549a878", 1333, 2000, "A performer surrounded by arcs of flame on the beach"],
    ["pf06f51d5df20cc8a", 1333, 2000, "Two performers move through the firelight"],
    ["p7a1ad4dab897fcb2", 2000, 1333, "A performer swings fire overhead on the sand"],
    ["p866f9302f6180885", 2000, 1333, "Low arcs of flame trace a circle over the beach"]
  ], "fire-hunters", "events"],
  ["Mt. Ruth", "North Cascades", [
    ["p8a9bbef1bb2ed441", 2000, 1333, "A climber following tracks from shadow into sunlight"],
    ["p684ec892c61d634e", 2000, 1333, "A line of climbers crosses the snow at the edge of the forest"],
    ["pfd6ad357ecf68895", 2000, 1333, "A climber traverses a slope beneath broken clouds"],
    ["pbc878940bf87e968", 2000, 1333, "A lone figure climbing a pale slope"],
    ["p86029e14b84ee714", 2000, 1333, "A narrow line of tracks winds up a blue and white ridge"],
    ["p348af13775f2e4c8", 2000, 1333, "Two people look out across the mountains"],
    ["p8a36416c581d1dad", 1333, 2000, "The climbing party resting beside their packs"],
    ["pb3744a9872961921", 2000, 1333, "A climber rests on the snow overlooking distant peaks"],
    ["pcbfa594cf81c4402", 2000, 1333, "Snow-covered peaks in the blue hour"],
    ["pc2370d6306c1063a", 2000, 1333, "Twilight over the snowy North Cascades"]
  ], "mt-ruth", "adventures"],
  ["Jimmy", "Graduation", [
    ["pc2425da3bc4e41c5", 2000, 1333, "A seated portrait in a sunlit university hall"],
    ["p3f42dbedc6dbfecc", 1333, 2000, "Black and white graduation portrait by a window"],
    ["p392ab6028ac9d6f0", 1333, 2000, "A graduate on the steps between stone columns"],
    ["p132f7b27cac2d6aa", 1333, 2000, "Jimmy in his graduation stole against the trees"],
    ["pbea812e2145c35b8", 1333, 2000, "Jimmy adjusts his stole with a smile"],
    ["p5825ad1ba56cf8e0", 1333, 2000, "Hands lift a graduation cap into the light"],
    ["p4b7cb4ff7ea397ff", 1333, 2000, "Jimmy framed by two large trees"],
    ["pd60b805a0beb0346", 2000, 1333, "A graduate in the shade of a tree beside the street"],
    ["p7332bab654ed5588", 2000, 1333, "Jimmy crosses a sunlit lawn under a canopy of trees"],
    ["p2efe2cdbcd9fb4c7", 1333, 2000, "Jimmy stands on an interior staircase"],
    ["pab1d73ceaf06149e", 2000, 1333, "Jimmy looks over his shoulder in a university hall"],
    ["pdcb84c38a3875f34", 2000, 1333, "Jimmy at the university W sculpture"]
  ], "jimmy", "portraits"],
  ["another year", "Birthday portraits", [
    ["p83e312bbe9191da4", 1333, 2000, "A small figure under the moon in a field at dusk"],
    ["ped7d630a557939b5", 2000, 1333, "Hansen holds gold balloons against a darkening sky"],
    ["p9f07ed49206e7581", 2000, 1333, "A figure leans into the last strip of light on the horizon"],
    ["pa55e2e319a3e3473", 2000, 1333, "A figure silhouetted against dusk beside airborne balloons"]
  ], "another-year", "portraits"],
  ["Vantage", "Sport climbing", [
    ["pc4969199412a2684", 2000, 1333, "Two helmeted climbers handling rope"],
    ["p01c2ab6c7a00be9d", 2000, 1333, "Climbers and rope at the foot of a wall"],
    ["p056acc59a5ec440f", 2000, 1333, "A group gathering by red lights after dark"]
  ], "vantage", "adventures"],
  ["Passing", "Street photography", [
    ["p3e5551a55bfbdaa5", 2000, 1333, "A bicycle passes through a black and white blur of city lights"]
  ], "passing", "archive"],
  ["Jade Lake", "North Cascades", [
    ["p329ef27dcdb51e48", 2000, 1333, "A backpacker follows a trail into sunlight"],
    ["p14d9b2f434788cfc", 2000, 1333, "A group resting near the trees"],
    ["p754395ff4676eee8", 2000, 1333, "Hikers crossing rocks above a glacial lake"],
    ["p513da882f3a6110b", 2000, 1333, "A tent overlooking the water"],
    ["p7c9c159b8c1b16c0", 2000, 1333, "Two figures on a rocky ridge"]
  ], "jade-lake", "adventures"],
  ["Mt. Baker", "Mountaineering", [
    ["pc2a72b847a08a75c", 2000, 1333, "A yellow sleeping bag in a hollow of blue ice"],
    ["pe07f375a54b9931c", 2000, 1333, "A small pool of light in the darkness"],
    ["pd49eabc53bfeca0c", 2000, 1333, "Climbers gather by headlamp in the dark"],
    ["pab88d1bbca49f090", 2000, 1333, "A headlamp lights a path across the snow"],
    ["p6c7dcd9a1dc997ef", 2000, 1333, "A climber ascends a steep snow slope"],
    ["p488371d3471b76b6", 2000, 1333, "Boots overlooking a glacier"],
    ["pe80787a7af3d7c19", 2000, 1333, "A mountaineer in blue standing above the clouds at twilight"],
    ["p4375e45ad031f330", 2000, 1333, "Four climbers stand together in pink morning light"],
    ["pc05943d8c60ec00a", 2000, 1381, "A climber lifting an axe in the pink dawn light"],
    ["p8e56ec1f56747fc2", 2000, 1333, "A dark ridge under a break in the clouds"],
    ["p530b3e83f7b0451c", 2000, 1333, "A distant climber approaching snow-covered peaks"],
    ["p5a8793c5f4bf2886", 2000, 1333, "A climbing party pauses on the snow"],
    ["p601aea9f1d369f8c", 2000, 1333, "A climber pauses below a broad snowy slope"],
    ["pa8a06622439e7c3f", 2000, 1333, "A climber looks over a snowfield and distant peaks"]
  ], "mt-baker", "adventures"],
  ["A Weekend Together", "Community retreat", [
    ["p4af030fa814f77fe", 1333, 2000, "A quiet kitchen lit by the window"],
    ["p91abc8ca8981f721", 1333, 2000, "Holding up groceries in a supermarket aisle"],
    ["pbe5f61acd5c6af36", 1333, 2000, "A friend at the grocery checkout"],
    ["p8daedd3a6319f9d6", 2000, 1333, "A smile across the table at dinner"],
    ["p0414c1d9bc51272e", 1500, 2000, "Two friends seen through a bright window"],
    ["pa2d707599165cce3", 2000, 1333, "Arms raised above friends in a clearing"],
    ["pc03588a990d7ca19", 2000, 1333, "Friends laughing in a circle on the grass"],
    ["p50045816a92e4db5", 1333, 2000, "Friends lying together in the grass"],
    ["pc775420fc313064f", 2000, 1333, "A laugh across a crowded table"],
    ["pd43dca7c44be18fa", 2000, 1333, "Friends crowd into the foreground in the kitchen"],
    ["p01f403e08b3e3e5a", 2000, 1333, "Friends sharing a joke while cooking"],
    ["p2bf6eff3288b0ffd", 2000, 1333, "A laugh in the cabin kitchen"],
    ["p22fc5ceb4c78728c", 2000, 1333, "Friends leaning into a photograph at the dining table"],
    ["p0b07858919fa7a7b", 1333, 2000, "Friends gathered under pink blossoms"],
    ["p7fec6197d1497e42", 2000, 1333, "A quiet moment on the porch looking out into the trees"]
  ], "a-weekend-together", "events"],
  ["Nicole", "Portraits", [
    ["assets/portrait-projects/nicole-wide-walk.jpg", 1280, 720, "Nicole walking away along the path", "assets/portrait-projects/nicole-wide-walk.mp4"],
    ["assets/portrait-projects/nicole-dscf4656-1440.webp", 1440, 960, "Nicole faces the camera by a creek framed by autumn trees"],
    ["assets/portrait-projects/nicole-close-turn.jpg", 1280, 720, "Nicole turns away in a closer view", "assets/portrait-projects/nicole-close-turn.mp4"],
    ["assets/portrait-projects/nicole-dscf4643-1440.webp", 1440, 960, "Nicole looks back over her shoulder beside tall reeds"]
  ], "nicole", "portraits"],
  ["Christie", "Portraits", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1200/v1776312211/20260331-LEO02454-christie_vpilnj.jpg", 1200, 1796, "Christie in graduation robes on a path beneath cherry blossoms"],
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1200/v1776312209/20260331-LEO02409-christie_b9fuye.jpg", 1200, 802, "Christie in profile on the lawn beneath cherry blossoms"],
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1200/v1776312213/20260331-LEO02645-christie_ynp7ql.jpg", 1200, 1796, "Christie — portrait 1"],
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1200/v1776312210/20260331-LEO02435-christie_b1utmx.jpg", 1200, 1796, "Christie — portrait 3"],
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1200/v1776312207/20260331-LEO02395-christie_wrauru.jpg", 1200, 1796, "Christie — portrait 5"]
  ], "christie", "portraits"],
  ["Isabella", "Portraits", [
    ["assets/portrait-projects/isabella-bbb04965-1440.webp", 1440, 2161, "Isabella — portrait 1"],
    ["assets/portrait-projects/isabella-dscf4527-1440.webp", 1440, 960, "Isabella — portrait 2"],
    ["assets/portrait-projects/isabella-bbb05093-1440.webp", 1440, 960, "Isabella — portrait 3"],
    ["assets/portrait-projects/isabella-dscf4551-1440.webp", 1440, 960, "Isabella — portrait 4"],
    ["assets/portrait-projects/isabella-bbb05185-1440.webp", 1440, 2161, "Isabella — portrait 5"],
    ["assets/portrait-projects/isabella-bbb05198-1440.webp", 1440, 960, "Isabella — portrait 6"]
  ], "isabella", "portraits"],
  ["A Portrait of Spring", "Portraits", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1200/v1776367252/20250331-LEO05614-anabel_tzhkoc.jpg", 1200, 800, "Close portrait of Anabel with pale blossoms softly out of focus behind her"],
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1200/v1776367251/20250331-LEO05535-anabel_ju8x6c.jpg", 1200, 800, "Anabel sitting at the foot of a cherry tree beneath a broad canopy of blossoms"],
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1200/v1776367251/20250331-LEO05491-anabel_dhtvvq.jpg", 1200, 800, "Anabel seen from behind beneath backlit cherry blossoms"]
  ], "spring-portraits", "portraits"],
  ["Caleb", "Portraits", [
    ["assets/portrait-projects/caleb-leo01312-1440.webp", 1440, 962, "Caleb seated in a sunlit room beside plants and window blinds"],
    ["assets/portrait-projects/caleb-leo01280-1440.webp", 1440, 962, "Caleb making coffee beside a warm lamp and wall prints"],
    ["assets/portrait-projects/caleb-leo01278-1440.webp", 1440, 2156, "Coffee equipment and a glowing lamp, framed over Caleb’s shoulder"],
    ["assets/portrait-projects/caleb-leo01296-1440.webp", 1440, 2156, "Caleb pouring from a metal pitcher into a cup beside the window"],
    ["assets/portrait-projects/caleb-leo01306-1440.webp", 1440, 962, "Caleb in profile beside a cup, with sunlight across his face"],
    ["assets/portrait-projects/caleb-leo01335-1440.webp", 1440, 962, "A cup and open notebook on a wooden table striped with sunlight"]
  ], "caleb", "portraits"],
  ["Kaua", "Portraits", [
    ["assets/portrait-projects/kaua-garden-wall-1440.webp", 1440, 960, "Kaua seated on a stone wall among ferns and autumn trees"],
    ["assets/portrait-projects/kaua-01-1440.webp", 1440, 2160, "Kaua in a green shirt beneath warm backlight in the trees"],
    ["assets/portrait-projects/kaua-02-1440.webp", 1440, 2160, "Kaua looking upward in a burgundy sweater beneath orange leaves"],
    ["assets/portrait-projects/kaua-grass-1440.webp", 1440, 960, "Kaua lying with arms outstretched on the grass beneath autumn trees"],
    ["assets/portrait-projects/kaua-03-1440.webp", 1440, 2160, "Close portrait of Kaua in a burgundy sweater against golden foliage"],
    ["assets/portrait-projects/kaua-04-1440.webp", 1440, 960, "Kaua looking aside beside a wooden railing in sunlit woodland"],
    ["assets/portrait-projects/kaua-upside-down-1440.webp", 1440, 960, "Kaua hanging upside down from a tree branch in the park"]
  ], "kaua", "portraits"],
  ["Environmental portraits", "Portraiture", [
    ["assets/environment-jingxi-1440.webp", 1440, 960, "Portrait in warm window light, with patterned blinds filling the surrounding scene"],
    ["assets/expedition-portrait-1440.webp", 1333, 2000, "Kyle seated on rock in an alpine landscape"],
    ["assets/environment-lakeside-wide-1440.webp", 1440, 960, "A person holding a camera beneath trees beside a lake"],
    ["assets/environment-lakeside-close-1440.webp", 1440, 960, "Close portrait beside a sunlit lake, with mountains across the water"],
    ["assets/environment-vivian-1440.webp", 1440, 962, "A person in a white skirt standing in a wide meadow"],
    ["assets/environment-isabella-1440.webp", 1440, 960, "Portrait framed by orange and red autumn leaves"],
    ["assets/environment-forest-1440.webp", 1440, 962, "Leo standing on a forest path surrounded by green foliage"]
  ], "outdoor-portraits", "archive"],
  ["Women in UX — UX Role Possibilities Panel", "Events", [
    ["assets/event-projects/wiux-panel-bbb06188-1440.webp", 1440, 960, "Audience members frame a panel discussion beneath a career question"],
    ["assets/event-projects/wiux-panel-bbb06198-1440.webp", 1440, 960, "Three organizers stand behind the lectern during the discussion"],
    ["assets/event-projects/wiux-panel-bbb06185-1440.webp", 1440, 960, "A panelist gestures with both hands as another listens"],
    ["assets/event-projects/wiux-panel-bbb06246-1440.webp", 1440, 960, "An attendee speaks from her seat during the discussion"],
    ["assets/event-projects/wiux-panel-bbb06220-1440.webp", 1440, 960, "Panelists share a laugh during the conversation"],
    ["assets/event-projects/wiux-panel-bbb06252-1440.webp", 1440, 960, "An organizer listens in the foreground with the panel behind her"],
    ["assets/event-projects/wiux-panel-bbb06300-1440.webp", 1440, 960, "A panelist gestures during a conversation with attendees after the talk"],
    ["assets/event-projects/wiux-panel-bbb06282-1440.webp", 1440, 960, "Panelists and attendees gather for a celebratory group photograph"]
  ], "wiux-panel", "events"],
  ["Women in UX — Vibe-Coding Portfolios", "Events", [
    ["assets/event-projects/women-in-ux-bbb05368-1440.webp", 1440, 960, "Wide view of the lecture room with the presentation projected at the front"],
    ["assets/event-projects/women-in-ux-bbb05236-1440.webp", 1440, 960, "Presenter in a blue beanie gestures beside the monitor"],
    ["assets/event-projects/women-in-ux-bbb05300-1440.webp", 1440, 960, "View of the audience from behind the presenter"],
    ["assets/event-projects/women-in-ux-bbb05256-1440.webp", 1440, 960, "An attendee listens with her hands clasped"],
    ["assets/event-projects/women-in-ux-bbb05377-1440.webp", 1440, 960, "Hands on a laptop keyboard beside a tumbler"],
    ["assets/event-projects/women-in-ux-bbb05325-1440.webp", 1440, 960, "Attendees smile as they talk at their desks"],
    ["assets/event-projects/women-in-ux-bbb05293-1440.webp", 1440, 960, "Six people pose together by the lecture room windows"]
  ], "women-in-ux", "events"],
  ["Figma event", "Events", [
    ["assets/event-projects/figma-event-bbb05908-1440.webp", 1440, 960, "Wide view of the room and rows of workshop tables"],
    ["assets/event-projects/figma-event-bbb05990-1440.webp", 1440, 960, "A facilitator leans over a table to speak with participants"],
    ["assets/event-projects/figma-event-bbb05950-1440.webp", 1440, 960, "Hands work with a stylus on a tablet beside colorful pieces"],
    ["assets/event-projects/figma-event-bbb05973-1440.webp", 1440, 960, "Participants lean toward a laptop at a shared table"],
    ["assets/event-projects/figma-event-bbb05969-1440.webp", 1440, 960, "A participant laughs beside an open laptop"],
    ["assets/event-projects/figma-event-bbb05865-1440.webp", 1440, 2160, "Side portrait of a smiling attendee wearing colorful hair clips"],
    ["assets/event-projects/figma-event-bbb06012-1440.webp", 1440, 960, "Three attendees pose as another person takes their photo"],
    ["assets/event-projects/figma-event-bbb05838-1440.webp", 1440, 960, "Attendees look off frame in purple light"],
    ["assets/event-projects/figma-event-bbb06094-1440.webp", 1440, 960, "Group poses behind a table, holding up colorful pieces"]
  ], "figma-event", "events"],
  ["Crater Lake", "Outdoors", [
    ["pe028742b59c7f4c3", 2000, 1333, "A backpacker overlooks the still blue water of Crater Lake"]
  ], "crater-lake", "archive"],
  ["Temple roof", "Travel", [
    ["p712e4cd4e0fbf201", 1333, 2000, "Painted dragons on a temple roof"]
  ], "temple-roof", "archive"],
  ["Taipei 101", "Travel", [
    ["p0799d14ccb060407", 1333, 2000, "Taipei 101 silhouetted against a gold sky"]
  ], "taipei-101", "archive"],
  ["Reeds", "Wildlife", [
    ["p3807304093e98f2f", 2000, 1333, "A bird near the reeds at the water’s edge"]
  ], "reeds", "archive"],
  ["Still water", "Landscapes", [
    ["p4ef7979481220c9d", 2000, 1333, "Sunset reflected across still water"]
  ], "still-water", "archive"],
  ["Footbridge", "Fine art", [
    ["pd2325217ff620213", 2000, 1126, "Low light crossing a footbridge beneath trees"]
  ], "footbridge", "archive"],
  ["Above the clouds", "Landscapes", [
    ["p52b6b3d5cbd0f3be", 2000, 1600, "A plane beneath pink and orange clouds"]
  ], "above-the-clouds", "archive"],
  ["Batu Caves Fire Performance", "Travel", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1785868409/adventure/backpacking/2024-batuCaves-fireshow-_LEO1677_f1utmg.jpg", 1600, 2400, "Batu Caves Fire Performance"]
  ], "f1utmg", "archive"],
  ["Jiantiao Knife-Edge Ridge", "Travel", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1785868406/adventure/backpacking/2024-taiwan-steepRidge-_LEO9481_pqtruu.jpg", 1600, 2400, "Jiantiao Knife-Edge Ridge"]
  ], "pqtruu", "archive"],
  ["Tamsui Sunset Reflections", "Travel", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1785868404/adventure/backpacking/2024-tamsui-sunset-_LEO2236_zfbd35.jpg", 1600, 1067, "Tamsui Sunset Reflections"]
  ], "zfbd35", "archive"],
  ["Lantern of Dreams", "Travel", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1785868402/adventure/backpacking/2024-shifen-lanterns-_LEO1332_hv5bsb.jpg", 1600, 2400, "Lantern of Dreams"]
  ], "hv5bsb", "archive"],
  ["Tamsui Coastal Dusk", "Travel", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1785868399/adventure/backpacking/2024-tamsui-coastline-_LEO2336_rn3byk.jpg", 1600, 2400, "Tamsui Coastal Dusk"]
  ], "rn3byk", "archive"],
  ["Shifen Waterfall", "Travel", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1785868398/adventure/backpacking/2024-shifen-oldStreet-_LEO1219_ibsn5f.jpg", 1600, 2400, "Shifen Waterfall"]
  ], "ibsn5f", "archive"],
  ["Deep Blue Sea Turtles", "Wildlife", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1785549250/adventure/backpacking/2025-turtles-DSC02317_xcg51t.jpg", 1600, 1067, "Deep Blue Sea Turtles"]
  ], "xcg51t", "archive"],
  ["Penang Macaque Fine Art (B&W)", "Wildlife", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776317924/2024-penangMonkeyBW-_LEO2166_lj6u3m.jpg", 1600, 2400, "Penang Macaque Fine Art (B&W)"]
  ], "lj6u3m", "archive"],
  ["Penang Macaque in Foliage", "Wildlife", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776317923/2024-penangMonkey-_LEO2303_ltgpwr.jpg", 1600, 2400, "Penang Macaque in Foliage"]
  ], "ltgpwr", "archive"],
  ["Cascades Mountain Range Horizon", "Outdoors", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776373117/20250405-LEO06783-cascades_range_mt_fmcslp.jpg", 1600, 1067, "Cascades Mountain Range Horizon"]
  ], "fmcslp", "archive"],
  ["Oregon Coastal Mist", "Outdoors", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776373116/2025-oregonCoast-DSC01581_lu0noq.jpg", 1600, 1067, "Oregon Coastal Mist"]
  ], "lu0noq", "archive"],
  ["Sandy", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776367256/20250404-LEO06515-sandy_rq3twv.jpg", 1600, 1067, "Environmental portrait of Sandy"]
  ], "rq3twv", "archive"],
  ["Sandy", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776367255/20250404-LEO06415-sandy_uwivd0.jpg", 1600, 1067, "Environmental portrait of Sandy"]
  ], "uwivd0", "archive"],
  ["Sandy", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776367253/20250404-LEO06204-sandy_h7d3uu.jpg", 1600, 1067, "Environmental portrait of Sandy"]
  ], "h7d3uu", "archive"],
  ["Quynh", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776312206/20260329-LEO01897-quynh_ru8j9k.jpg", 1600, 2395, "Environmental portrait of Quynh"]
  ], "ru8j9k", "archive"],
  ["Megan", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776312204/20260302-LEO01464-megan_rmlipv.jpg", 1600, 2395, "Environmental portrait of Megan"]
  ], "rmlipv", "archive"],
  ["Megan", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776312203/20260302-LEO01418-megan_l6o749.jpg", 1600, 1069, "Environmental portrait of Megan"]
  ], "l6o749", "archive"],
  ["Kat", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776312190/20250528-LEO08665-kat_u5qz4n.jpg", 1600, 1067, "Environmental portrait of Kat"]
  ], "u5qz4n", "archive"],
  ["Kat", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776312188/20250528-LEO08630-kat_hnr6ko.jpg", 1600, 1067, "Environmental portrait of Kat"]
  ], "hnr6ko", "archive"],
  ["Kat", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776312187/20250528-A9200129-kat_rcylk0.jpg", 1600, 2400, "Environmental portrait of Kat"]
  ], "rcylk0", "archive"],
  ["Kat", "Portraiture", [
    ["https://res.cloudinary.com/decv98oqz/image/upload/f_auto,q_auto,w_1600/v1776312186/20250528-A9200110-kat_ogij3l.jpg", 1600, 1067, "Environmental portrait of Kat"]
  ], "ogij3l", "archive"],
  ["Evening street", "Street photography", [
    ["assets/street-evening.webp", 1600, 1600, "Evening street"]
  ], "dsc01862", "archive"],
];

const homepage = [
  ["taipei-101", "p0799d14ccb060407"],
  ["fire-hunters", "p6929f6482af1d757"],
  ["another-year", "p83e312bbe9191da4"],
  ["wisteria", "p30dcaeff7f08b9d2"],
  ["deception", "p0747a73da611fa21"],
  ["mt-baker", "pc2a72b847a08a75c"],
  ["mt-ruth", "p8a9bbef1bb2ed441"],
  ["jimmy", "pc2425da3bc4e41c5"],
  ["jade-lake", "p329ef27dcdb51e48"],
  ["vantage", "pc4969199412a2684"],
  ["passing", "p3e5551a55bfbdaa5"],
  ["mt-baker", "p4375e45ad031f330"],
  ["christie", null],
  ["a-weekend-together", "pc03588a990d7ca19"],
  ["mt-ruth", "p86029e14b84ee714"],
];
const cinema = ["p62c1a4836860abda", "pc2a72b847a08a75c", "p0747a73da611fa21", "p83e312bbe9191da4", "p6929f6482af1d757"];
