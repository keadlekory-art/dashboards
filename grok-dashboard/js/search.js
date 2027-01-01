// Client-side semantic search using Transformers.js
// Model: Xenova/all-MiniLM-L6-v2 (~30MB, cached by browser)

const RESEARCH_CHUNKS = [
  {
    id: "gbot-orbit",
    bot: "G Bot",
    title: "Dance Orbit Experiments",
    text: "Full 360-degree orbits around a crowd of dancers are unreliable with current video models. The model often orbits halfway then plays footage in reverse, making dancers look robotic. Background faces blend together. Prefer shorter arcs instead.",
    link: "bots/g-bot.html#dance-scene-video-experiments"
  },
  {
    id: "gbot-arc",
    bot: "G Bot",
    title: "90-Degree Arc Recommendation",
    text: "A 90-degree arc (or closer to 45-60 degrees) from front to three-quarter view works much better. Faces and costumes hold, including the laurel wreath. Camera glides smoothly in one direction. This is the best take so far for the Greek dance storyboard.",
    link: "bots/g-bot.html#current-recommendation"
  },
  {
    id: "gbot-characters",
    bot: "G Bot",
    title: "Character Preservation",
    text: "Bob, the laurel-wreathed man, and the salt-and-pepper man kept their faces and costumes on the arc shot. Clapping looks stiff and repetitive with soft fingers. Suggestion: change action to swaying, turning, and raising cups for more natural motion.",
    link: "bots/g-bot.html#character-preservation"
  },
  {
    id: "gbot-workarounds",
    bot: "G Bot",
    title: "AI Video Workarounds",
    text: "Alternatives to full orbit: 90-degree arc, lateral tracking shot along the line of dancers, or fake a 360 by cutting multiple short arcs with cuts hidden behind a torch or close dancer.",
    link: "bots/g-bot.html#ai-video-workarounds"
  },

  {
    id: "gbot-bob-sheets",
    bot: "G Bot",
    title: "Bob Character Sheets",
    text: "Three separate reference sheets for Bob, made after a combined sheet put every view facing front. Bob is bald with a short white beard, no glasses, an off-white tunic with dark patterned trim, and a charcoal-gray patterned himation. Turnaround: front, 3/4, side, and back. Poses: seated with a goblet, standing with grapes, leaning forward at a table, and a toast. Face sheet: front, profile, 3/4, plus six expressions in costume. Deadpan does not show a raised eyebrow clearly. Use the face sheet for close-ups and the turnaround for wide shots.",
    link: "bots/g-bot.html#bob-character-sheets"
  },
  {
    id: "gbot-symposium-stills",
    bot: "G Bot",
    title: "Symposium Panel 1 Stills",
    text: "Panel 1 stills of Socrates, Bob, and Plato at a golden-hour symposium table in a marble colonnade, made with the three character sheets as references. Panel1_Symposium_Medium.jpg is a closer shot: Socrates on the left in a floral-bordered dark himation, Bob in the center reaching for a grape, Plato on the right with a laurel wreath and green cloak. Panel1_Symposium_Wide.jpg shows the full colonnade, torches, and sunset over the hills, with the characters still matching the sheets.",
    link: "bots/g-bot.html#symposium-panel-1-stills"
  },
  {
    id: "gbot-symposium-demos",
    bot: "G Bot",
    title: "Symposium Panel 1 Demo Videos",
    text: "Two silent 8-second demo clips animated from the wide Panel 1 still: Panel1_Symposium_Demo.mp4 (slow dolly-in; faces and costumes hold; some hand blur) and Panel1_Symposium_Demo_v2.mp4 (smoother, more natural movement; small remaining wobbles in hands and Plato's goblet). The v2 take was saved to the Greek-Storyboard folder. Video files are not in the dashboard.",
    link: "bots/g-bot.html#symposium-panel-1-stills"
  },
  {
    id: "scout-pika",
    bot: "AI Tools Scout",
    title: "Pika Enact",
    text: "Pika Enact is a research preview of live directing on set. Move actors with the mouse, give performance notes, and steer the camera while picture and sound generate in real time. Enterprise-only for now. Shows direction of cinematic AI video.",
    link: "bots/ai-tools-scout.html#pika-enact"
  },
  {
    id: "scout-ideogram",
    bot: "AI Tools Scout",
    title: "Ideogram 4.6",
    text: "Ideogram 4.6 generates and edits images in native 4K. Detail is created at full size rather than upscaled. Stack precise edits without changing the rest of the frame. Good for character stills and keyframes before animating.",
    link: "bots/ai-tools-scout.html#ideogram-46"
  },
  {
    id: "scout-krea",
    bot: "AI Tools Scout",
    title: "Krea Video Swap and Drama Studio",
    text: "Krea Video Swap replaces a person, face, outfit, or object in an existing clip while keeping original motion, camera moves, cuts, and audio. Needs paid plan. Drama Studio opened with 12 new visual styles and voices with accents for consistent characters.",
    link: "bots/ai-tools-scout.html#krea-video-swap"
  },
  {
    id: "scout-tip",
    bot: "AI Tools Scout",
    title: "Character Sheet Tip",
    text: "Make a character sheet before generating video: one still showing front, side, back, and face close-up. Give the video tool that sheet plus a location image as references. Name which image is the character and which is the place, then describe action and one camera move. Catch drift early by comparing new angles to the sheet.",
    link: "bots/ai-tools-scout.html#character-sheet-tip"
  },
  {
    id: "scout-elevenlabs",
    bot: "AI Tools Scout",
    title: "ElevenLabs Black Friday",
    text: "ElevenLabs Creator annual plan is $99 for the first year (55% off) through December 1. Free contest The Year of More with $200K in prizes, entries close November 30.",
    link: "bots/ai-tools-scout.html#elevenlabs-black-friday"
  },
  {
    id: "scout-flux",
    bot: "AI Tools Scout",
    title: "FLUX In Production Competition",
    text: "Black Forest Labs short-film competition with prize pool over $25K including $10K top prize. Apply by November 30, submit by December 11. You keep the rights to your film. Good portfolio piece.",
    link: "bots/ai-tools-scout.html#flux-in-production"
  },

  {
    id: "scout-google-flow-is-retiring-some-video-models-on-dec-5",
    bot: "AI Tools Scout",
    title: "Google Flow retires some video models on Dec 5 (Nov 23)",
    text: "After December 5, Flow drops Veo 3.1 Fast, Veo 3.1 Quality, and Omni Flash 1.1. Google recommends Omni Flash 1.2 or Veo 3.1 Lite. Veo Extend is gone; extending a clip needs a paid Google AI plan plus Omni Flash 1.2.",
    link: "bots/ai-tools-scout.html#google-flow-is-retiring-some-video-models-on-dec-5"
  },
  {
    id: "scout-kling-image-4-0",
    bot: "AI Tools Scout",
    title: "Kling Image 4.0 (Nov 23)",
    text: "Kling's new image model is sharper on skin and lighting, outputs native 8K, and can make sets of matching images. Useful for starting frames and character consistency.",
    link: "bots/ai-tools-scout.html#kling-image-4-0"
  },
  {
    id: "scout-5-new-google-flow-tools",
    bot: "AI Tools Scout",
    title: "5 new Google Flow tools (Nov 23)",
    text: "Character Poster and Character Arc help keep a character consistent, even as they age. Pocket Studio makes extra camera angles from a phone clip, plus style tools Pixel Machine and Lucid Glass.",
    link: "bots/ai-tools-scout.html#5-new-google-flow-tools"
  },
  {
    id: "scout-tip-2026-11-23",
    bot: "AI Tools Scout",
    title: "Tip: Lock your main character before you animate (Nov 23)",
    text: "In Flow, use Omni Flash 1.2 with Ingredients/References to Video. Make 2 or 3 clean stills of your main character in the same outfit and lighting, reuse them in every shot, and paste one written character line word for word into every prompt.",
    link: "bots/ai-tools-scout.html#tip-2026-11-23"
  },
  {
    id: "scout-kling-4-0-now-does-native-4k-and-10-bit-hdr",
    bot: "AI Tools Scout",
    title: "Kling 4.0 native 4K and 10-bit HDR (Nov 24)",
    text: "Kling 4.0 outputs 4K, HDR also works at 1080p, and 21:9 widescreen is supported. Better shadow and highlight detail for night, neon, and backlit scenes. HDR costs extra per second.",
    link: "bots/ai-tools-scout.html#kling-4-0-now-does-native-4k-and-10-bit-hdr"
  },
  {
    id: "scout-genie-4-arrives-in-project-genie",
    bot: "AI Tools Scout",
    title: "Genie 4 in Project Genie (Nov 24)",
    text: "Google AI Ultra subscribers can use Genie 4: type a new prompt mid-session and the world changes. Adds a world-building helper agent and a remixable community gallery. AI Pro users can join a waitlist.",
    link: "bots/ai-tools-scout.html#genie-4-arrives-in-project-genie"
  },
  {
    id: "scout-runway-adds-minimax-h3-image",
    bot: "AI Tools Scout",
    title: "Runway adds MiniMax H3 Image (Nov 24)",
    text: "A fast, low-cost image model on Runway paid plans that accepts up to 16 reference images, helpful for keeping a character or set the same across starting frames.",
    link: "bots/ai-tools-scout.html#runway-adds-minimax-h3-image"
  },
  {
    id: "scout-gemini-app-can-now-make-gifs",
    bot: "AI Tools Scout",
    title: "Gemini app can now make GIFs (Nov 24)",
    text: "The Gemini app uses Gemini Omni 1.2 Flash to make looping clips about 3 seconds long, handy for quick motion tests or teasers. Rolling out in the US and other countries.",
    link: "bots/ai-tools-scout.html#gemini-app-can-now-make-gifs"
  },
  {
    id: "scout-midjourney-v9-may-cost-about-twice-as-much-per-image",
    bot: "AI Tools Scout",
    title: "Midjourney V9 may cost about twice as much per image (Nov 24)",
    text: "At Nov 11 office hours, Midjourney founder David Holz said V9 is due within about 30 days and each image could cost about twice as much. No final price set.",
    link: "bots/ai-tools-scout.html#midjourney-v9-may-cost-about-twice-as-much-per-image"
  },
  {
    id: "scout-nvidia-sana-video-2-0",
    bot: "AI Tools Scout",
    title: "NVIDIA SANA-Video 2.0 (Nov 24)",
    text: "NVIDIA released a free, open-source text-to-video model that makes 720p clips in seconds, with a browser demo. Less polished than Kling or Veo, but a no-cost way to sketch shot ideas.",
    link: "bots/ai-tools-scout.html#nvidia-sana-video-2-0"
  },
  {
    id: "scout-tip-2026-11-24",
    bot: "AI Tools Scout",
    title: "Tip: Give each shot one camera move (Nov 24)",
    text: "Write prompts in order: shot size, subject and action, one camera move chosen for emotion (push-in, pull-out, tracking, orbit), then light and mood. Asking for several moves in one clip is the common mistake.",
    link: "bots/ai-tools-scout.html#tip-2026-11-24"
  },
  {
    id: "scout-google-flow-now-makes-15-second-shots-and-can-extend-them",
    bot: "AI Tools Scout",
    title: "Google Flow 15-second shots and extensions (Nov 25)",
    text: "Flow's Omni Flash can make one continuous 15-second scene and add up to 10 more seconds per prompt, and can restyle a shot while keeping faces and camera move. Needs Google AI Plus, Pro, or Ultra.",
    link: "bots/ai-tools-scout.html#google-flow-now-makes-15-second-shots-and-can-extend-them"
  },
  {
    id: "scout-magi-2-from-sand-ai",
    bot: "AI Tools Scout",
    title: "MAGI-2 from Sand AI (Nov 25)",
    text: "A big new video model making up to 30 seconds of 1080p video with sound in one go, accepting up to 20 reference images, clips, or audio files. Open-source release coming.",
    link: "bots/ai-tools-scout.html#magi-2-from-sand-ai"
  },
  {
    id: "scout-midjourney-niji-8",
    bot: "AI Tools Scout",
    title: "Midjourney Niji 8 (Nov 25)",
    text: "Midjourney's anime-style model is faster and more coherent, with a new Edit feature that keeps a character consistent from a character sheet and a background.",
    link: "bots/ai-tools-scout.html#midjourney-niji-8"
  },
  {
    id: "scout-higgsfield-editing-room",
    bot: "AI Tools Scout",
    title: "Higgsfield Editing Room (Nov 25)",
    text: "Upload your own footage up to 10 minutes and change one moment: swap a person, change angle or location, add a camera move, or relight. Edits stack and can be compared with the original.",
    link: "bots/ai-tools-scout.html#higgsfield-editing-room"
  },
  {
    id: "scout-suno-visuals",
    bot: "AI Tools Scout",
    title: "Suno Visuals (Nov 25)",
    text: "Suno turns a song in your library into video clips up to 15 seconds that follow the music and can lip-sync to the vocals.",
    link: "bots/ai-tools-scout.html#suno-visuals"
  },
  {
    id: "scout-black-friday-prices-to-know",
    bot: "AI Tools Scout",
    title: "Black Friday prices: Kling and Higgsfield (Nov 25)",
    text: "Kling offered 50% off the first year of annual plans (Standard about $60 for year one) and 35% off for three months for new monthly users. Higgsfield's Black Friday Market sold discounted credit packs and Bonus Seconds through Nov 30; Bonus Seconds expire after 72 hours.",
    link: "bots/ai-tools-scout.html#black-friday-prices-to-know"
  },
  {
    id: "scout-tip-2026-11-25",
    bot: "AI Tools Scout",
    title: "Tip: Build a full scene in Flow with Extend (Nov 25)",
    text: "Generate a 15-second opening shot with one camera move, click Extend and describe only what happens next with the same lighting words, attach references for new characters or props, then arrange clips in Scenebuilder.",
    link: "bots/ai-tools-scout.html#tip-2026-11-25"
  },
  {
    id: "scout-luma-adds-a-character-library-and-brand-kit",
    bot: "AI Tools Scout",
    title: "Luma Character Library and Brand Kit (Nov 26)",
    text: "Save a character's face, body, wardrobe, and expressions in Luma once, then type @ and their name in later prompts to keep them the same. Open on every plan.",
    link: "bots/ai-tools-scout.html#luma-adds-a-character-library-and-brand-kit"
  },
  {
    id: "scout-runway-now-works-inside-chat-assistants",
    bot: "AI Tools Scout",
    title: "Runway MCP connector for chat assistants (Nov 26)",
    text: "A connector lets you sign in with your Runway account and make Runway images and video from ChatGPT, Claude, Grok Bot, and others. Uses normal Runway credits.",
    link: "bots/ai-tools-scout.html#runway-now-works-inside-chat-assistants"
  },
  {
    id: "scout-civitai-metadata-studio",
    bot: "AI Tools Scout",
    title: "Civitai Metadata Studio (Nov 26)",
    text: "A free browser tool that opens an AI image and shows the saved recipe, like prompt, seed, and model settings, when the app kept them.",
    link: "bots/ai-tools-scout.html#civitai-metadata-studio"
  },
  {
    id: "scout-x-s-new-vertical-video-editor",
    bot: "AI Tools Scout",
    title: "X vertical video editor (Nov 26)",
    text: "X's built-in editor can record in segments, add green-screen backgrounds, turn wide video vertical, and caption automatically. Depends on region.",
    link: "bots/ai-tools-scout.html#x-s-new-vertical-video-editor"
  },
  {
    id: "scout-sensenova-u1-6-a-free-open-source-image-model",
    bot: "AI Tools Scout",
    title: "SenseNova U1.6 open-source image model (Nov 26)",
    text: "SenseTime released a free image generator and editor that checks its own work and redraws garbled text. Works in ComfyUI; useful for title cards or posters.",
    link: "bots/ai-tools-scout.html#sensenova-u1-6-a-free-open-source-image-model"
  },
  {
    id: "scout-tip-2026-11-26",
    bot: "AI Tools Scout",
    title: "Tip: Make a character sheet before you shoot (Nov 26)",
    text: "Prompt Gemini or Grok for a character sheet with front, side, back views and three expressions on a plain gray background. Save the best one and attach it as the reference in every shot, reusing outfit and lighting words.",
    link: "bots/ai-tools-scout.html#tip-2026-11-26"
  },
  {
    id: "scout-higgsfield-s-black-friday-sale-ends-at-4-pm-pacific-today",
    bot: "AI Tools Scout",
    title: "Higgsfield Black Friday sale ends (Nov 27)",
    text: "Higgsfield Plus (1,200 credits a month) was $30/month yearly instead of $59, and Ultra (3,000 credits) $40/month yearly instead of $129. Sale ended 4 PM Pacific Nov 27.",
    link: "bots/ai-tools-scout.html#higgsfield-s-black-friday-sale-ends-at-4-pm-pacific-today"
  },
  {
    id: "scout-minimax-h3-family",
    bot: "AI Tools Scout",
    title: "MiniMax H3 Family (Nov 27)",
    text: "MiniMax grouped its video models into one family. Top H3 makes 2K video and can swap one person, clothing, or object or relight part of a shot. H3-Lite about $0.20 for a 5-second test clip, sold per second via the developer platform.",
    link: "bots/ai-tools-scout.html#minimax-h3-family"
  },
  {
    id: "scout-hitpaw-edimakor-5-4",
    bot: "AI Tools Scout",
    title: "HitPaw Edimakor 5.4 (Nov 27)",
    text: "Low-cost desktop video editor added a video mode for AI story videos, can swap a person's look, movement, or outfit, and has 20 new animated caption styles. Holiday sale through Dec 11.",
    link: "bots/ai-tools-scout.html#hitpaw-edimakor-5-4"
  },
  {
    id: "scout-kandinsky-6-5-from-sber",
    bot: "AI Tools Scout",
    title: "Kandinsky 6.5 from Sber (Nov 27)",
    text: "Sber's new image and video models can put several reference characters in one clip, set first and last frames, and make 2K clips up to 10 seconds. Only in Sber's GigaChat app.",
    link: "bots/ai-tools-scout.html#kandinsky-6-5-from-sber"
  },
  {
    id: "scout-tip-2026-11-27",
    bot: "AI Tools Scout",
    title: "Tip: Storyboard first, then let it direct the clip (Nov 27)",
    text: "List 3 or 4 key moments of a scene, make a storyboard image with one panel per moment, attach character and storyboard references and tell the prompt what each is for, and regenerate only the moment that drifts.",
    link: "bots/ai-tools-scout.html#tip-2026-11-27"
  },
  {
    id: "scout-cyber-monday-deals-last-call",
    bot: "AI Tools Scout",
    title: "Cyber Monday deals, last call (Nov 30)",
    text: "Runway 30% off the first year of yearly plans through Dec 1, Pika up to 60% off yearly plans through Dec 2, Kling 50% off the first year, Higgsfield sale up to 75% off yearly ending 4 PM Pacific Nov 30.",
    link: "bots/ai-tools-scout.html#cyber-monday-deals-last-call"
  },
  {
    id: "scout-wizstar-r1",
    bot: "AI Tools Scout",
    title: "Wizstar R1 (Nov 30)",
    text: "Wizstar's own reference-to-video model: 1 to 9 reference images plus a prompt make a 5 to 15 second 720p clip with sound. Launch offer let paying members use it without credits.",
    link: "bots/ai-tools-scout.html#wizstar-r1"
  },
  {
    id: "scout-scarlet-a-free-open-source-ai-video-editor",
    bot: "AI Tools Scout",
    title: "Scarlet open-source AI video editor (Nov 30)",
    text: "Scarlet runs on Mac and Windows; you tell an AI assistant what to cut, and it removes dead air and retakes and adds captions. Mainly for talking videos.",
    link: "bots/ai-tools-scout.html#scarlet-a-free-open-source-ai-video-editor"
  },
  {
    id: "scout-tiktok-s-ad-tool-gets-seedance-2-5",
    bot: "AI Tools Scout",
    title: "TikTok Symphony ad tool gets Seedance 2.5 (Nov 30)",
    text: "TikTok's Symphony ad tool makes AI video ads up to 30 seconds (up from 15) using up to 50 reference images, clips, and sounds. Only some paying advertisers.",
    link: "bots/ai-tools-scout.html#tiktok-s-ad-tool-gets-seedance-2-5"
  },
  {
    id: "scout-tip-2026-11-30",
    bot: "AI Tools Scout",
    title: "Tip: Control the camera move with first and last frames (Nov 30)",
    text: "Make a first frame and a last frame with the camera moved, upload both, and keep the prompt about the motion only. Works with Google's Omni model in Flow and Artlist. If rushed, make the frames closer or the clip longer.",
    link: "bots/ai-tools-scout.html#tip-2026-11-30"
  },
  {
    id: "scout-kling-adds-dolby-vision-hdr",
    bot: "AI Tools Scout",
    title: "Kling adds Dolby Vision HDR (Dec 1)",
    text: "Kling added Dolby Vision HDR for brighter highlights, deeper blacks, and richer color. See the Dec 2 correction: you pick it before generating, not with one click afterward.",
    link: "bots/ai-tools-scout.html#kling-adds-dolby-vision-hdr"
  },
  {
    id: "scout-capcut-now-works-inside-chatgpt",
    bot: "AI Tools Scout",
    title: "CapCut inside ChatGPT (Dec 1)",
    text: "Upload clips in a ChatGPT chat, describe the edit, and get a rough cut you can keep editing in CapCut. Installing from the plugin list is US-only for now.",
    link: "bots/ai-tools-scout.html#capcut-now-works-inside-chatgpt"
  },
  {
    id: "scout-reminder-flow-veo-retirement-2026-12-01",
    bot: "AI Tools Scout",
    title: "Reminder: Flow retires Veo 3.1 Fast and Quality on Dec 5 (Dec 1)",
    text: "Reminder that Google Flow retires Veo 3.1 Fast and Quality on Dec 5, so finish any shots from those models that week.",
    link: "bots/ai-tools-scout.html#reminder-flow-veo-retirement-2026-12-01"
  },
  {
    id: "scout-tip-2026-12-01",
    bot: "AI Tools Scout",
    title: "Tip: A lip-synced dialogue shot (Dec 1)",
    text: "Make one line in ElevenLabs with no music and trim silence, make a well-lit portrait facing camera with mouth closed, upload image and audio to Kling AI Avatar, and prompt only motion. Make each speaker separately for two-person scenes.",
    link: "bots/ai-tools-scout.html#tip-2026-12-01"
  },
  {
    id: "scout-seed-audio-1-5-from-bytedance",
    bot: "AI Tools Scout",
    title: "Seed Audio 1.5 from ByteDance (Dec 2)",
    text: "Audio model that watches a video clip and makes a matching soundtrack of dialogue, sound effects, ambience, and music up to 6 minutes, with separate tracks and dubbing into 30+ languages. On Dreamina, Runway, and Higgsfield.",
    link: "bots/ai-tools-scout.html#seed-audio-1-5-from-bytedance"
  },
  {
    id: "scout-kling-s-dolby-vision-a-correction",
    bot: "AI Tools Scout",
    title: "Kling Dolby Vision correction (Dec 2)",
    text: "Correction: Dolby Vision is picked before you generate, in Kling 4.0 at 4K, Omni Reference or Keyframes mode, website only, and only for Premier (normally $181.99/month), Ultra+, and Team plans.",
    link: "bots/ai-tools-scout.html#kling-s-dolby-vision-a-correction"
  },
  {
    id: "scout-elevenlabs-retires-gpt-image-1-5",
    bot: "AI Tools Scout",
    title: "ElevenLabs retires GPT Image 1.5 (Dec 2)",
    text: "ElevenLabs removed GPT Image 1.5 from Image & Video; saved Flows now use GPT Image 2.5 Sunburst. Defaults changed to high quality and 16:9 widescreen.",
    link: "bots/ai-tools-scout.html#elevenlabs-retires-gpt-image-1-5"
  },
  {
    id: "scout-reminder-flow-veo-retirement-2026-12-02",
    bot: "AI Tools Scout",
    title: "Reminder: Flow drops Veo 3.1 Fast and Quality Friday Dec 5 (Dec 2)",
    text: "Reminder that Google Flow drops Veo 3.1 Fast and Quality on Dec 5. Dec 5 is actually a Saturday, corrected the next day.",
    link: "bots/ai-tools-scout.html#reminder-flow-veo-retirement-2026-12-02"
  },
  {
    id: "scout-tip-2026-12-02",
    bot: "AI Tools Scout",
    title: "Tip: J-cuts and L-cuts (Dec 2)",
    text: "Unlink audio from video, then J-cut by bringing the next shot's audio in early, or L-cut by letting the last shot's sound carry over. Add a short audio fade where sounds overlap to smooth choppy AI cuts.",
    link: "bots/ai-tools-scout.html#tip-2026-12-02"
  },
  {
    id: "scout-suno-remix-the-holiday-classics",
    bot: "AI Tools Scout",
    title: "Suno Remix the Holiday Classics (Dec 3)",
    text: "Remix more than 40 public-domain holiday songs like Silent Night and Jingle Bells: change genre, lyrics, mood, or mash two songs, on every plan. Check usage rights before commercial posting.",
    link: "bots/ai-tools-scout.html#suno-remix-the-holiday-classics"
  },
  {
    id: "scout-heygen-avatar-6-fast-mode",
    bot: "AI Tools Scout",
    title: "HeyGen Avatar 6 Fast Mode (Dec 3)",
    text: "Makes Avatar 6 talking-head videos up to 2.5x faster at the same quality, but costs twice the credits.",
    link: "bots/ai-tools-scout.html#heygen-avatar-6-fast-mode"
  },
  {
    id: "scout-gemini-4-live",
    bot: "AI Tools Scout",
    title: "Gemini 4 Live (Dec 3)",
    text: "Google's real-time voice model rolling out in Gemini Live, answering over 3x faster. Google AI Studio gets 2,000+ preset voices to try character voices.",
    link: "bots/ai-tools-scout.html#gemini-4-live"
  },
  {
    id: "scout-camtasia-pro-generative-screencast",
    bot: "AI Tools Scout",
    title: "Camtasia Pro generative screencast (Dec 3)",
    text: "Camtasia turns screenshots into a narrated how-to video with cursor moves and focus added. Training video is a real job market for AI video skills.",
    link: "bots/ai-tools-scout.html#camtasia-pro-generative-screencast"
  },
  {
    id: "scout-google-photos-video-maker",
    bot: "AI Tools Scout",
    title: "Google Photos video maker (Dec 3)",
    text: "Describe the video you want and Google Photos finds clips and times cuts to the beat of your song; changing the song re-times the cuts.",
    link: "bots/ai-tools-scout.html#google-photos-video-maker"
  },
  {
    id: "scout-reminder-flow-veo-retirement-2026-12-03",
    bot: "AI Tools Scout",
    title: "Reminder: Flow Veo 3.1 models go away Saturday Dec 5 (Dec 3)",
    text: "Correction: Flow's Veo 3.1 Fast and Quality models go away Saturday, Dec 5, not Friday as said the day before.",
    link: "bots/ai-tools-scout.html#reminder-flow-veo-retirement-2026-12-03"
  },
  {
    id: "scout-tip-2026-12-03",
    bot: "AI Tools Scout",
    title: "Tip: Keep dialogue scenes on one side of the line (Dec 3)",
    text: "The 180-degree rule: keep every shot on the same side of the line between two characters so one faces screen-right and the other screen-left. Write screen direction into each prompt; mirror a flipped clip or reset with a cutaway.",
    link: "bots/ai-tools-scout.html#tip-2026-12-03"
  },
  {
    id: "scout-flux-3-1-image",
    bot: "AI Tools Scout",
    title: "FLUX 3.1 Image (Dec 4)",
    text: "Black Forest Labs image model makes and edits images in about 3 seconds, up to 4K, with mask editing to change one brushed area. API about 1.5 cents per image fast or 3 cents quality.",
    link: "bots/ai-tools-scout.html#flux-3-1-image"
  },
  {
    id: "scout-midjourney-v9-is-close",
    bot: "AI Tools Scout",
    title: "Midjourney V9 is close (Dec 4)",
    text: "Midjourney said V9 could come out the next week, with better prompt following, better text, and a new 4K upscaler. Community rating round opened at midjourney.com/rank-v9.",
    link: "bots/ai-tools-scout.html#midjourney-v9-is-close"
  },
  {
    id: "scout-higgsfield-higgsline",
    bot: "AI Tools Scout",
    title: "Higgsfield Higgsline (Dec 4)",
    text: "A 2D animation app: draw key frames, the AI draws in-betweens, and you can redraw any frame by hand. Unveiled Dec 2, launched Dec 11.",
    link: "bots/ai-tools-scout.html#higgsfield-higgsline"
  },
  {
    id: "scout-elevenlabs-image-and-video-api",
    bot: "AI Tools Scout",
    title: "ElevenLabs Image & Video API (Dec 4)",
    text: "Run a whole ElevenLabs Flow from code with one call: image, video, voiceover, music, sound effects, and lip sync, returning a finished video. Mainly for developers.",
    link: "bots/ai-tools-scout.html#elevenlabs-image-and-video-api"
  },
  {
    id: "scout-higgsfield-isekai",
    bot: "AI Tools Scout",
    title: "Higgsfield Isekai (Dec 4)",
    text: "Free tool that turns photos of people or pets into cartoon or anime-style story scenes that still look like them.",
    link: "bots/ai-tools-scout.html#higgsfield-isekai"
  },
  {
    id: "scout-reminder-flow-veo-retirement-2026-12-04",
    bot: "AI Tools Scout",
    title: "Last reminder: Flow drops Veo 3.1 Fast and Quality Saturday Dec 5 (Dec 4)",
    text: "Last reminder that Flow drops Veo 3.1 Fast and Quality on Saturday, Dec 5.",
    link: "bots/ai-tools-scout.html#reminder-flow-veo-retirement-2026-12-04"
  },
  {
    id: "scout-tip-2026-12-04",
    bot: "AI Tools Scout",
    title: "Tip: Keep the light coming from the same side (Dec 4)",
    text: "Pick one main light source and side per scene and paste the same lighting phrase into every shot. Give the light a reason, motivated lighting. Flipping a wrongly lit clip works only if it doesn't break the 180-degree rule.",
    link: "bots/ai-tools-scout.html#tip-2026-12-04"
  },
  {
    id: "scout-elevenlabs-audio-effects",
    bot: "AI Tools Scout",
    title: "ElevenLabs Audio Effects (Dec 7)",
    text: "Put a voice in a place while generating it: phone or radio filter, background noise, room size from closet to cathedral, and distance from the mic.",
    link: "bots/ai-tools-scout.html#elevenlabs-audio-effects"
  },
  {
    id: "scout-elevenlabs-flows-gets-a-video-timeline",
    bot: "AI Tools Scout",
    title: "ElevenLabs Flows video timeline (Dec 7)",
    text: "Flows gets a multi-track editor on the canvas and an agent that makes a rough cut, plus a Voice Design node that creates a voice from text or a character picture and keeps it the same.",
    link: "bots/ai-tools-scout.html#elevenlabs-flows-gets-a-video-timeline"
  },
  {
    id: "scout-higgsfield-arena",
    bot: "AI Tools Scout",
    title: "Higgsfield Arena (Dec 7)",
    text: "Public leaderboard where creative professionals compare AI video models blind, scoring Camera Work, Acting, and Lighting & Look. Higgsfield sells many of the models it ranks.",
    link: "bots/ai-tools-scout.html#higgsfield-arena"
  },
  {
    id: "scout-veed-fabric-h3",
    bot: "AI Tools Scout",
    title: "VEED Fabric H3 (Dec 7)",
    text: "Talking-avatar model from a picture and audio, with a prompt directing emotion, gestures, and camera move. VEED developer API only, $0.125 per second, up to 14 seconds at 768p.",
    link: "bots/ai-tools-scout.html#veed-fabric-h3"
  },
  {
    id: "scout-tip-2026-12-07",
    bot: "AI Tools Scout",
    title: "Tip: Shot/reverse shot for a two-person scene (Dec 7)",
    text: "Keep screen sides consistent in every prompt, make a wide master shot first, make each close-up looking just off camera with the same background details, and check eyelines with the sound off.",
    link: "bots/ai-tools-scout.html#tip-2026-12-07"
  },
  {
    id: "scout-alibaba-happywan",
    bot: "AI Tools Scout",
    title: "Alibaba HappyWan (Dec 8)",
    text: "Video model making clips up to 45 seconds with sound and dialogue, with up to 70 reference images, videos, or audio files. Available on Higgsfield, Runway, and CapCut; Pika gave paid plans free daily videos for a limited time.",
    link: "bots/ai-tools-scout.html#alibaba-happywan"
  },
  {
    id: "scout-higgsfield-run-time-hackathon",
    bot: "AI Tools Scout",
    title: "Higgsfield RUN:TIME Hackathon (Dec 8)",
    text: "Free 48-hour contest with a $500,000 prize pool: a 45 to 90 second film on Higgsfield with something green on screen. Closed Wed Dec 9, 3:59 AM Pacific.",
    link: "bots/ai-tools-scout.html#higgsfield-run-time-hackathon"
  },
  {
    id: "scout-adobe-firefly-music-for-video",
    bot: "AI Tools Scout",
    title: "Adobe Firefly Music for Video (Dec 8)",
    text: "Two free-to-try Firefly Quick Actions: a soundtrack matching a video's mood, pace, and length, or music from text. Adobe says tracks are licensed for use anywhere.",
    link: "bots/ai-tools-scout.html#adobe-firefly-music-for-video"
  },
  {
    id: "scout-descript-december-update",
    bot: "AI Tools Scout",
    title: "Descript December update (Dec 8)",
    text: "Highlight a script line and Descript turns it into animated on-screen text; pair any AI voice with any avatar. Useful for title cards and captions.",
    link: "bots/ai-tools-scout.html#descript-december-update"
  },
  {
    id: "scout-vidu-s3-open-source",
    bot: "AI Tools Scout",
    title: "Vidu S3 open source (Dec 8)",
    text: "ShengShu released free models for real-time character animation and video editing. Needs a powerful graphics card and some code.",
    link: "bots/ai-tools-scout.html#vidu-s3-open-source"
  },
  {
    id: "scout-tip-2026-12-08",
    bot: "AI Tools Scout",
    title: "Tip: Add room tone under your dialogue (Dec 8)",
    text: "Make 30+ seconds of room tone in ElevenLabs Sound Effects, put it on its own track under the whole scene, mute the AI clips' background noise, and listen for cuts that pop.",
    link: "bots/ai-tools-scout.html#tip-2026-12-08"
  },
  {
    id: "scout-nano-banana-3-in-google-flow",
    bot: "AI Tools Scout",
    title: "Nano Banana 3 in Google Flow (Dec 9)",
    text: "Flow gets Google's new image model and an editor that changes a clicked object, splits pictures into layers, takes up to 14 reference images, and upscales to 8K. Editor and Flow Tools are web only.",
    link: "bots/ai-tools-scout.html#nano-banana-3-in-google-flow"
  },
  {
    id: "scout-nano-banana-3-in-gemini",
    bot: "AI Tools Scout",
    title: "Nano Banana 3 in Gemini (Dec 9)",
    text: "Gemini app gets an image area with a gallery and custom styles: give a few reference images once and new pictures use that look. Runway also added it for paid plans.",
    link: "bots/ai-tools-scout.html#nano-banana-3-in-gemini"
  },
  {
    id: "scout-kling-image-4-0-free-on-comfy-router",
    bot: "AI Tools Scout",
    title: "Kling Image 4.0 free on Comfy Router (Dec 9)",
    text: "Kling's 8K image model free for now through Comfy Router; reports say free through Dec 13, then half off through Dec 31. Works through an API key and some code.",
    link: "bots/ai-tools-scout.html#kling-image-4-0-free-on-comfy-router"
  },
  {
    id: "scout-synthesia-s-free-ai-video-detector",
    bot: "AI Tools Scout",
    title: "Synthesia free AI video detector (Dec 9)",
    text: "Checks a video for Synthesia's hidden watermark and Content Credentials label; only finds Synthesia videos. AI video labeling laws in California and the EU.",
    link: "bots/ai-tools-scout.html#synthesia-s-free-ai-video-detector"
  },
  {
    id: "scout-leonardo-ai-mcp",
    bot: "AI Tools Scout",
    title: "Leonardo.Ai MCP (Dec 9)",
    text: "Connect Leonardo to assistants like Claude or ChatGPT and ask for images, video, or voiceover in chat, using Leonardo tokens and saved to your Leonardo account.",
    link: "bots/ai-tools-scout.html#leonardo-ai-mcp"
  },
  {
    id: "scout-tip-2026-12-09",
    bot: "AI Tools Scout",
    title: "Tip: Build a set plate for your scene (Dec 9)",
    text: "Make a wide shot of your location with a character in Nano Banana 3, use layer extraction to get the empty background, reuse it as a reference in every shot there, then animate best stills as start frames.",
    link: "bots/ai-tools-scout.html#tip-2026-12-09"
  },
  {
    id: "scout-midjourney-v9-is-out",
    bot: "AI Tools Scout",
    title: "Midjourney V9 is out (Dec 10)",
    text: "V9 is the default on web and Discord: closer prompt following, prompts up to 4x longer, better text, 4K upscaler, and --thinking mode. HD uses more fast GPU time; add --v 8.2 to keep the old look.",
    link: "bots/ai-tools-scout.html#midjourney-v9-is-out"
  },
  {
    id: "scout-flux-3-1-video",
    bot: "AI Tools Scout",
    title: "FLUX 3.1 Video (Dec 10)",
    text: "Black Forest Labs video model takes up to 8 images, clips, and sound files and keeps face and details the same. On Higgsfield at 5 to 20 seconds and up to 4K; reference shots cost more.",
    link: "bots/ai-tools-scout.html#flux-3-1-video"
  },
  {
    id: "scout-ideogram-4-6-dev-free-to-download",
    bot: "AI Tools Scout",
    title: "Ideogram 4.6 Dev, free to download (Dec 10)",
    text: "Run Ideogram's editing model on your own computer; change one thing per sentence. Needs about 24 GB graphics memory; free for businesses under $1M a year.",
    link: "bots/ai-tools-scout.html#ideogram-4-6-dev-free-to-download"
  },
  {
    id: "scout-premiere-s-ai-assistant-can-now-ask-after-effects-for-titles",
    bot: "AI Tools Scout",
    title: "Premiere AI Assistant asks After Effects for titles (Dec 10)",
    text: "Beta: ask Premiere's assistant for a title card, lower third, or end card; After Effects builds editable text and shapes in the timeline. Needs both beta apps.",
    link: "bots/ai-tools-scout.html#premiere-s-ai-assistant-can-now-ask-after-effects-for-titles"
  },
  {
    id: "scout-higgsfield-prompt-battle",
    bot: "AI Tools Scout",
    title: "Higgsfield Prompt Battle (Dec 10)",
    text: "Contest with a $500,000 prize pool over 93 places: write one prompt with a reference, two models make videos, voters pick. Open until Dec 16 at noon Pacific.",
    link: "bots/ai-tools-scout.html#higgsfield-prompt-battle"
  },
  {
    id: "scout-reminder-higgsline-launch-2026-12-10",
    bot: "AI Tools Scout",
    title: "Reminder: Higgsline launches Dec 11 (Dec 10)",
    text: "Reminder that Higgsfield's 2D animation tool Higgsline launches Dec 11.",
    link: "bots/ai-tools-scout.html#reminder-higgsline-launch-2026-12-10"
  },
  {
    id: "scout-tip-2026-12-10",
    bot: "AI Tools Scout",
    title: "Tip: Color-match your shots in DaVinci Resolve (Dec 10)",
    text: "Pick a hero shot, use Shot Match to This Clip on the Color page, compare each clip with the hero on a face or wall, then fine-tune with the color wheels.",
    link: "bots/ai-tools-scout.html#tip-2026-12-10"
  },
  {
    id: "scout-elevenlabs-voice-changer-v2",
    bot: "AI Tools Scout",
    title: "ElevenLabs Voice Changer v2 (Dec 11)",
    text: "Record a line yourself and swap in another voice while keeping timing, pauses, and emphasis. Can change sung takes, with controls for accent, melody, and rhythm.",
    link: "bots/ai-tools-scout.html#elevenlabs-voice-changer-v2"
  },
  {
    id: "scout-topaz-december-release",
    bot: "AI Tools Scout",
    title: "Topaz December release, Starlight 2.7 (Dec 11)",
    text: "Starlight 2.7 keeps depth of field and motion blur with more natural faces and fabric, same price. A second model turns 8-bit footage into 10-bit or 16-bit to reduce banding. Topaz Web Video on phones.",
    link: "bots/ai-tools-scout.html#topaz-december-release"
  },
  {
    id: "scout-stanislavsky-opens-up",
    bot: "AI Tools Scout",
    title: "Stanislavsky opens up (Dec 11)",
    text: "Timur Bekmambetov's AI filmmaking platform breaks a screenplay into scenes, characters, and locations with department briefs, exporting to Premiere, DaVinci Resolve, or Final Cut. Invite or request access.",
    link: "bots/ai-tools-scout.html#stanislavsky-opens-up"
  },
  {
    id: "scout-higgsline-launches-today",
    bot: "AI Tools Scout",
    title: "Higgsline launches (Dec 11)",
    text: "Higgsfield's 2D animation app launched: draw key frames, AI draws in-betweens, redraw any frame by hand.",
    link: "bots/ai-tools-scout.html#higgsline-launches-today"
  },
  {
    id: "scout-flux-3-1-video-is-half-price-on-black-forest-labs-api",
    bot: "AI Tools Scout",
    title: "FLUX 3.1 Video half price on Black Forest Labs API (Dec 11)",
    text: "Quality and Fast versions 50% off until Dec 23 on Black Forest Labs' API, up to 4K. Apps like Higgsfield charge their own credits.",
    link: "bots/ai-tools-scout.html#flux-3-1-video-is-half-price-on-black-forest-labs-api"
  },
  {
    id: "scout-tip-2026-12-11",
    bot: "AI Tools Scout",
    title: "Tip: Use cutaways to hide jumps between AI clips (Dec 11)",
    text: "Make a 1 to 3 second shot of a scene detail with matching lighting and location, put it between two clips that don't match, and keep dialogue or room tone running underneath.",
    link: "bots/ai-tools-scout.html#tip-2026-12-11"
  },
  {
    id: "scout-kling-4-5-preview",
    bot: "AI Tools Scout",
    title: "Kling 4.5 Preview (Dec 14)",
    text: "Kling's model makes 3 to 45 second clips with better acting and lip-synced dialogue in 18+ languages, steadier tracking and orbits, and a cheaper 480p Draft Mode before 1080p renders. Subscribers, website.",
    link: "bots/ai-tools-scout.html#kling-4-5-preview"
  },
  {
    id: "scout-seedance-2-5-draft-mode-on-higgsfield",
    bot: "AI Tools Scout",
    title: "Seedance 2.5 Draft Mode on Higgsfield (Dec 14)",
    text: "Higgsfield added a 480p Draft option in Seedance 2.5's Quality menu, and drafts can be upscaled to 1080p. Trend: test cheap, then pay for the final shot.",
    link: "bots/ai-tools-scout.html#seedance-2-5-draft-mode-on-higgsfield"
  },
  {
    id: "scout-ideogram-plan-prices-went-up",
    bot: "AI Tools Scout",
    title: "Ideogram plan prices went up (Dec 14)",
    text: "Yearly plans rose: Plus $15 to $16 a month, Pro $42 to $48, Team $20 to $24 per user. New Max plan $99 a month yearly or $125 monthly. Monthly prices unchanged; plans now include credits for other models.",
    link: "bots/ai-tools-scout.html#ideogram-plan-prices-went-up"
  },
  {
    id: "scout-tip-2026-12-14",
    bot: "AI Tools Scout",
    title: "Tip: Write a long clip as a numbered shot list (Dec 14)",
    text: "For 30 to 45 second clips, write numbered shots with shot size and camera direction, keep the character description word for word, test in Draft Mode, then render the best take at full quality.",
    link: "bots/ai-tools-scout.html#tip-2026-12-14"
  },
  {
    id: "scout-pixverse-v7",
    bot: "AI Tools Scout",
    title: "PixVerse V7 (Dec 15)",
    text: "PixVerse flagship makes up to 60 seconds of video with sound, up to 2K, up to 40 shots; 60-second mode in beta. Timestamps like [0.5s] in the prompt time cuts, dialogue, or sound effects.",
    link: "bots/ai-tools-scout.html#pixverse-v7"
  },
  {
    id: "scout-runway-swap",
    bot: "AI Tools Scout",
    title: "Runway Swap (Dec 15)",
    text: "Pick a character, object, or location in an existing clip, give a reference image, and Runway swaps it in while keeping motion, lighting, and camera. Paid plans; cost not stated.",
    link: "bots/ai-tools-scout.html#runway-swap"
  },
  {
    id: "scout-eleven-dubbing-v2-5",
    bot: "AI Tools Scout",
    title: "Eleven Dubbing v2.5 (Dec 15)",
    text: "ElevenLabs dubbing translates a voice track into more than 90 languages, keeps emotion and delivery, can dub singing, and makes 60% fewer word errors than before.",
    link: "bots/ai-tools-scout.html#eleven-dubbing-v2-5"
  },
  {
    id: "scout-reminder-free-happywan-videos-on-pika-through-dec-20",
    bot: "AI Tools Scout",
    title: "Reminder: Free HappyWan videos on Pika through Dec 20 (Dec 15)",
    text: "Paid Pika plans could try HappyWan free at up to 720p: 1 video on Starter, 5 on Creator, 10 a day on Fancy. Free plan excluded.",
    link: "bots/ai-tools-scout.html#reminder-free-happywan-videos-on-pika-through-dec-20"
  },
  {
    id: "scout-tip-2026-12-15",
    bot: "AI Tools Scout",
    title: "Tip: Plan a minute of video as a timed shot list (Dec 15)",
    text: "Write beginning, problem, and ending in one sentence each, choose continuity anchors, break the minute into about 8 timestamped shots, say what each reference is for, and keep one direction of travel.",
    link: "bots/ai-tools-scout.html#tip-2026-12-15"
  },
  {
    id: "scout-google-flow-agent-can-now-build-60-second-videos",
    bot: "AI Tools Scout",
    title: "Google Flow agent builds 60-second videos (Dec 16)",
    text: "Flow's redesigned agent plans a shot list, makes clips, adds timed narration and music, and fixes one shot at a time. Early access for some Google AI Ultra subscribers; clips still use Flow credits.",
    link: "bots/ai-tools-scout.html#google-flow-agent-can-now-build-60-second-videos"
  },
  {
    id: "scout-lyria-4-in-google-flow-music",
    bot: "AI Tools Scout",
    title: "Lyria 4 in Google Flow Music (Dec 16)",
    text: "Google's music model turns a hummed melody into instruments, takes a sound reference, and can change one part like the drums without starting over.",
    link: "bots/ai-tools-scout.html#lyria-4-in-google-flow-music"
  },
  {
    id: "scout-elevenlabs-voice-design-v4",
    bot: "AI Tools Scout",
    title: "ElevenLabs Voice Design v4 (Dec 16)",
    text: "Describe a voice in words; v4 gets regional accents and textures like gravel or whisper more right and keeps the voice consistent. Remix a voice to be older, younger, or a new accent.",
    link: "bots/ai-tools-scout.html#elevenlabs-voice-design-v4"
  },
  {
    id: "scout-seedance-2-6-announced",
    bot: "AI Tools Scout",
    title: "Seedance 2.6 announced (Dec 16)",
    text: "ByteDance's next video model in flagship and Flash versions: steadier motion, better prompt following, more consistent characters, improved reference generation, editing, and extension.",
    link: "bots/ai-tools-scout.html#seedance-2-6-announced"
  },
  {
    id: "scout-mirelo-sfx-adds-sound-to-silent-clips",
    bot: "AI Tools Scout",
    title: "Mirelo SFX adds sound to silent clips (Dec 16)",
    text: "Upload a video and it adds matching sound effects, background sound, and optional music. On Higgsfield Dec 12; v2.1 reached Runway's API Dec 15.",
    link: "bots/ai-tools-scout.html#mirelo-sfx-adds-sound-to-silent-clips"
  },
  {
    id: "scout-tip-2026-12-16",
    bot: "AI Tools Scout",
    title: "Tip: Give each character one designed voice (Dec 16)",
    text: "In ElevenLabs Voice Design, write one detailed description per character (age, gender, accent, pace, mood, texture), save the best preview, reuse it for every line, and keep a cast sheet.",
    link: "bots/ai-tools-scout.html#tip-2026-12-16"
  },
  {
    id: "scout-meta-muse-video-2-and-muse-image-2",
    bot: "AI Tools Scout",
    title: "Meta Muse Video 2 and Muse Image 2 (Dec 17)",
    text: "Meta's video model makes 4 to 30 second clips with sound at 720p from text or references, keeps consistency, extends and edits. API $0.08 per second. Many hyped social posts are paid ads.",
    link: "bots/ai-tools-scout.html#meta-muse-video-2-and-muse-image-2"
  },
  {
    id: "scout-runway-ace-music-1-0",
    bot: "AI Tools Scout",
    title: "Runway ACE Music 1.0 (Dec 17)",
    text: "Runway makes music in any style, exported as MP3, WAV, or FLAC, and turns a song into chord charts, sheet music, or MIDI for Logic Pro.",
    link: "bots/ai-tools-scout.html#runway-ace-music-1-0"
  },
  {
    id: "scout-kling-4-5-preview-is-open-worldwide-at-up-to-50-off",
    bot: "AI Tools Scout",
    title: "Kling 4.5 Preview open worldwide at up to 50% off (Dec 17)",
    text: "Kling 4.5 Preview no longer early access only. Subscribers got up to 50% off through Dec 21, starting at $0.014 per second.",
    link: "bots/ai-tools-scout.html#kling-4-5-preview-is-open-worldwide-at-up-to-50-off"
  },
  {
    id: "scout-tip-2026-12-17",
    bot: "AI Tools Scout",
    title: "Tip: Ask for hard cuts on purpose (Dec 17)",
    text: "Label each shot and its camera move in one prompt, e.g. '3 separate shots with hard cuts', keep the character description the same, and give a storyboard frame or character sheet as reference.",
    link: "bots/ai-tools-scout.html#tip-2026-12-17"
  },
  {
    id: "scout-elevenlabs-launches-eleven-lipsync",
    bot: "AI Tools Scout",
    title: "ElevenLabs Eleven Lipsync (Dec 21)",
    text: "ElevenLabs lip-sync model redraws only the mouth and lower face of speakers to match new audio; listeners stay as filmed. Replacement line must be about the same length. API $3.30 per minute up to 1080p, $4.95 in 4K.",
    link: "bots/ai-tools-scout.html#elevenlabs-launches-eleven-lipsync"
  },
  {
    id: "scout-runway-adds-seedance-2-6-and-2-6-flash",
    bot: "AI Tools Scout",
    title: "Runway adds Seedance 2.6 and 2.6 Flash (Dec 21)",
    text: "Seedance 2.6 in Runway's app, API, and MCP: 4 to 30 second clips with sound at 720p, 1080p, or 4K, starting at 32 credits per second.",
    link: "bots/ai-tools-scout.html#runway-adds-seedance-2-6-and-2-6-flash"
  },
  {
    id: "scout-higgsfield-launches-anime-studio",
    bot: "AI Tools Scout",
    title: "Higgsfield Anime Studio (Dec 21)",
    text: "Upload a script, build reusable cast, locations, and props up to 4K, and make 3 to 45 second scenes with sound at 480p or 1080p in 30+ styles.",
    link: "bots/ai-tools-scout.html#higgsfield-launches-anime-studio"
  },
  {
    id: "scout-luma-dream-machine-adds-kling-4-5-preview-and-seedance-2-6",
    bot: "AI Tools Scout",
    title: "Luma adds Kling 4.5 Preview and Seedance 2.6 (Dec 21)",
    text: "Luma prices: Kling 4.5 Preview 22 credits per second at 480p or 82 at 1080p with audio. Seedance 2.6 costs 82, 203, or 327 credits per second at 720p, 1080p, or 4K.",
    link: "bots/ai-tools-scout.html#luma-dream-machine-adds-kling-4-5-preview-and-seedance-2-6"
  },
  {
    id: "scout-artlist-cuts-its-annual-ai-plan-discount-from-40-to-30",
    bot: "AI Tools Scout",
    title: "Artlist annual AI discount cut from 40% to 30% (Dec 21)",
    text: "Annual-billed AI plans rose about 17 to 18%: AI Starter $13.99 (was $11.99), AI Core $27.99 (was $23.99), AI Pro $69.99 (was $59.99) a month billed annually. Monthly prices unchanged.",
    link: "bots/ai-tools-scout.html#artlist-cuts-its-annual-ai-plan-discount-from-40-to-30"
  },
  {
    id: "scout-tip-2026-12-21",
    bot: "AI Tools Scout",
    title: "Tip: Fix a dialogue line with lip sync (Dec 21)",
    text: "Record a replacement line of about the same length in Logic Pro or ElevenLabs, run the clip and new audio through Eleven Lipsync, and lay quiet room tone under the cut.",
    link: "bots/ai-tools-scout.html#tip-2026-12-21"
  },
  {
    id: "scout-luma-launches-luma-build",
    bot: "AI Tools Scout",
    title: "Luma launches Luma Build (Dec 22)",
    text: "An app store inside Luma to find, remix, build, and share small creative tools on your Luma canvas, including Motion Studio and Blockout Buddy. Early access in waves on eligible paid plans; uses Luma credits.",
    link: "bots/ai-tools-scout.html#luma-launches-luma-build"
  },
  {
    id: "scout-runway-updates-the-models-on-its-paid-plans",
    bot: "AI Tools Scout",
    title: "Runway updates models on paid plans (Dec 22)",
    text: "Runway's pricing page lists Kling 4.5 instead of Kling 4.0 on Standard, Pro, and Max, and Seedance 2.6 instead of Seedance 2.5 on Pro and Max. Plan prices unchanged.",
    link: "bots/ai-tools-scout.html#runway-updates-the-models-on-its-paid-plans"
  },
  {
    id: "scout-runway-dev-adds-video-and-audio-references-to-muse-video-2",
    bot: "AI Tools Scout",
    title: "Runway Dev: Muse Video 2 video and audio references (Dec 22)",
    text: "Through Runway's developer API, Muse Video 2 takes up to 5 reference videos and 5 audio clips, named @Video1 or @Audio1. Runway Dev also added Tripo H3.5, 3D models from text or up to 4 images for about $0.30 to $0.75.",
    link: "bots/ai-tools-scout.html#runway-dev-adds-video-and-audio-references-to-muse-video-2"
  },
  {
    id: "scout-kling-s-api-discount-on-4-5-preview-ended",
    bot: "AI Tools Scout",
    title: "Kling API discount on 4.5 Preview ended (Dec 22)",
    text: "Kling's developer API returned to list prices: 480p draft $0.049 to $0.066 per second, 1080p $0.197 to $0.246 per second. API only.",
    link: "bots/ai-tools-scout.html#kling-s-api-discount-on-4-5-preview-ended"
  },
  {
    id: "scout-tip-2026-12-22",
    bot: "AI Tools Scout",
    title: "Tip: Compare a new model against a shot you already like (Dec 22)",
    text: "Run the same prompt and reference image through the newer model with the same length and aspect ratio, then compare character consistency, lighting direction, and camera move.",
    link: "bots/ai-tools-scout.html#tip-2026-12-22"
  },
  {
    id: "scout-flux-video-upscale-v2",
    bot: "AI Tools Scout",
    title: "FLUX Video Upscale V2 (Dec 23)",
    text: "Black Forest Labs upscaler takes 480p to 4K in one pass, up to 5x Creative or 3x Precise, clips up to 60 seconds, keeps frame rate up to 30 fps and audio sync, same price as V1. Precise keeps faces and text faithful.",
    link: "bots/ai-tools-scout.html#flux-video-upscale-v2"
  },
  {
    id: "scout-flux-3-1-video-discount-drops-from-50-to-25",
    bot: "AI Tools Scout",
    title: "FLUX 3.1 Video discount drops from 50% to 25% (Dec 23)",
    text: "On Black Forest Labs' API, 50% off ran through Dec 23; from Dec 23 through Jan 6, 2027 it is 25% off. API only.",
    link: "bots/ai-tools-scout.html#flux-3-1-video-discount-drops-from-50-to-25"
  },
  {
    id: "scout-tencent-releases-hy-world-3",
    bot: "AI Tools Scout",
    title: "Tencent Hy World 3 (Dec 23)",
    text: "Turns text, images, or a panorama into a navigable 3D world with objects separated from the background, editable in Blender. Code not released yet.",
    link: "bots/ai-tools-scout.html#tencent-releases-hy-world-3"
  },
  {
    id: "scout-renderforest-ends-its-christmas-sale",
    bot: "AI Tools Scout",
    title: "Renderforest ends Christmas sale (Dec 23)",
    text: "Standard prices back after a sale from Dec 21. Added Nano Banana 3 and GPT Image 2.6 image models that export transparent PNG and SVG, useful for cut-outs or title graphics.",
    link: "bots/ai-tools-scout.html#renderforest-ends-its-christmas-sale"
  },
  {
    id: "scout-tip-2026-12-23",
    bot: "AI Tools Scout",
    title: "Tip: Upscale your best takes, not every take (Dec 23)",
    text: "Upscale only the 480p draft takes that made the cut: Precise mode for dialogue close-ups, Creative mode for landscapes or stylized shots. Upscale before color grading.",
    link: "bots/ai-tools-scout.html#tip-2026-12-23"
  },
  {
    id: "scout-motion-transfer-research-2026-11-22",
    bot: "AI Tools Scout",
    title: "Research note: Motion-transfer tools for the Greek dance recast (Nov 22)",
    text: "Comparison for recreating a real dancer's moves with the Greek character. Top picks: Kling VIDEO 3.0 Motion Control, Higgsfield Genjutsu Motion Transfer, Luma Ray 3.2 Modify Video. Alternatives: Runway Act-Two, Wan 2.2 Animate, Viggle V4. Flow's Omni Flash 1.2 video-to-video edit, plus a full-body still workflow.",
    link: "bots/ai-tools-scout.html#motion-transfer-research-2026-11-22"
  },
  {
    id: "shot-workflow",
    bot: "Shot Director",
    title: "Prompt Coaching Workflow",
    text: "Describe a scene in plain words. Receive a ready-to-use prompt that spells out shot size (ECU, CU, MS, WS), camera angle and movement, lens and focal length, depth of field, lighting setup, color grade, and mood. Brief explanation of why each choice works so you learn the vocabulary.",
    link: "bots/shot-director.html#core-workflow"
  },
  {
    id: "shot-apps",
    bot: "Shot Director",
    title: "Multi-App Adaptation",
    text: "Prompts start with shared cinematic vocabulary then include tweaks for the specific app (Grok Imagine, Midjourney, Runway, Kling, Veo, or a mix). Just name the app when you send a scene.",
    link: "bots/shot-director.html#app-adaptation"
  },
  {
    id: "shot-library",
    bot: "Shot Director",
    title: "Personal Shot Library",
    text: "Keeps a personal library of shot types and prompts that worked for you. Helps plan full shot lists for short stories. Offer to generate a test image when useful.",
    link: "bots/shot-director.html#personal-library"
  },
  {
    id: "shot-example",
    bot: "Shot Director",
    title: "Example Scene Starters",
    text: "Starter examples: an old man waiting alone at a rainy bus stop at night, or a woman finds an old letter in the attic. Describe however it comes to you, even rough.",
    link: "bots/shot-director.html#getting-started"
  },
  {
    id: "shot-camera-reference",
    bot: "Shot Director",
    title: "Camera Directions Reference Sheet",
    text: "A 30-entry visual reference sheet for shot sizes, camera angles, camera movements, and lenses, with example images and copy-ready prompt phrases for AI short story videos. Use it to pick framing, angle, movement, and lens wording for prompts.",
    link: "bots/shot-director.html#camera-directions-reference"
  },
  {
    id: "shot-film-stock-reference",
    bot: "Shot Director",
    title: "Film Stock Reference Sheet",
    text: "A 24-entry visual reference of film stocks, including color negative, motion picture, slide, black and white, and specialty stocks, with example images, look descriptions, and copy-ready prompt phrases for film looks, grain, and color in AI video prompts.",
    link: "bots/shot-director.html#film-stock-reference"
  },
  {
    id: "project-dance",
    bot: "Projects",
    title: "Greek Dance Storyboard",
    text: "Current project with G Bot involving orbit and arc shots of robed dancers. Focus on character face and costume preservation, AI video technique experiments, and finding reliable camera moves.",
    link: "index.html#greek-dance-storyboard"
  },
  {
    id: "project-cinematic",
    bot: "Projects",
    title: "Cinematic Short Stories",
    text: "AI-generated short story videos combining image generation, video, voice, and editing. Emphasis on character consistency across shots and cinematic quality.",
    link: "index.html#cinematic-short-stories"
  },
  {
    id: "project-zanthia",
    bot: "Projects",
    title: "Zanthia (Zachary's Movie Project)",
    text: "Sci-fi saga Kory is developing with his son Zachary, managed by Zachary's Movie Project Bot. Ten students live through a 4-year advanced military academy, starting at age 16, on the world Zanthia, where magic appeared 100 years ago from a forgotten ancient civilization. It's in early development, with a story bible, the student names, the magic system, the main character, and the villain still being worked out.",
    link: "index.html#zanthia"
  },
  {
    id: "grok-files-drive",
    bot: "Dashboard",
    title: "Grok Files (Google Drive)",
    text: "All of Kory's Grok project files in one private Google Drive folder, organized into categories: Dashboard archives, Videos and Storyboards, Characters and Reference Images, Prompts and Camera Guides, and Stories and Scripts. The folder is private to Kory's Google account and opens in a new tab.",
    link: "index.html#grok-files-drive"
  },
  {
    id: "ai-apps",
    bot: "Dashboard",
    title: "My AI Apps",
    text: "Quick links to Kory's AI apps: Grok for chat, image and video generation; Gemini for research and writing; Google Flow for AI filmmaking; Artlist for music, SFX, stock footage and AI tools; ElevenLabs for AI voice and text-to-speech; and Google Labs Project Genie for generating interactive, explorable worlds.",
    link: "index.html#ai-apps"
  },
  {
    id: "scout-higgsfield-launches-kling-4-5-preview",
    bot: "AI Tools Scout",
    title: "Higgsfield launches Kling 4.5 Preview (Dec 24)",
    text: "Kuaishou's Kling 4.5 Preview is live on Higgsfield, generating one continuous multi-shot AI video up to 45 seconds with native dialogue, music, and SFX from a single prompt, plus a 480p Draft Mode to test framing and cuts before rendering 1080p.",
    link: "bots/ai-tools-scout.html#higgsfield-launches-kling-4-5-preview"
  },
  {
    id: "scout-ideogram-4-6-layerize",
    bot: "AI Tools Scout",
    title: "Ideogram 4.6 Layerize (Dec 24)",
    text: "Ideogram 4.6 Layerize splits flat 1K or 2K images into separate transparent foreground layers, a cleanly filled-in background, and optional editable text layers in about 37 seconds ($0.04/image + $0.03/layer, capped at $0.94). Useful for movie posters, title cards, thumbnails, and compositing.",
    link: "bots/ai-tools-scout.html#ideogram-4-6-layerize"
  },
  {
    id: "scout-openai-sound-generation-chatgpt-codex",
    bot: "AI Tools Scout",
    title: "OpenAI adds sound generation to ChatGPT and Codex (Dec 24)",
    text: "Paid ChatGPT plans on web and desktop (Work with higher reasoning) can generate and layer stereo sound effects, ambience, instrumental music, and speech timed to specific moments in a scene, with plain-English adjustments. No vocal songs, voice cloning, or API yet.",
    link: "bots/ai-tools-scout.html#openai-sound-generation-chatgpt-codex"
  },
  {
    id: "scout-inworld-voice-isolator-v1-5",
    bot: "AI Tools Scout",
    title: "Inworld Voice Isolator v1.5 (Dec 24)",
    text: "Open-source Apache 2.0 48 kHz audio cleanup model that runs locally: separates stereo vocals from instrumentals, keeps main speaker or all speakers, and preserves natural room reverb. Useful for voiceover cleanup and archival interview restoration.",
    link: "bots/ai-tools-scout.html#inworld-voice-isolator-v1-5"
  },
  {
    id: "scout-zyphra-releases-zonos3-small",
    bot: "AI Tools Scout",
    title: "Zyphra releases ZONOS3-Small (Dec 24)",
    text: "Open-weight Apache 2.0 audio model (61B total, 3.9B active MoE) for 44.1 kHz text-to-speech, voice cloning, voice design from text prompts, and sound effects with inline delivery cues like laughs or background sounds.",
    link: "bots/ai-tools-scout.html#zyphra-releases-zonos3-small"
  },
  {
    id: "scout-synthesia-boosts-video-allowances-35-percent",
    bot: "AI Tools Scout",
    title: "Synthesia boosts video allowances 35% on Starter and Pro (Dec 24)",
    text: "Synthesia increased estimated annual video allowances with no price change: Starter up to ~35 videos/year (from ~24) and Pro up to ~130 videos/year (from ~96), following a New Year Pro promo drop to $44/month.",
    link: "bots/ai-tools-scout.html#synthesia-boosts-video-allowances-35-percent"
  },
  {
    id: "scout-tip-2026-12-24",
    bot: "AI Tools Scout",
    title: "Practical tip: Build a three-layer sound bed before you lock your edit (Dec 24)",
    text: "Split scene audio into three tracks in your editor or Logic Pro: clean dialogue in the center, a steady ambient bed underneath (room tone, wind, rain), and timed sound effects on key beats so cuts between AI video clips feel seamless.",
    link: "bots/ai-tools-scout.html#tip-2026-12-24"
  },
  {
    id: "scout-ideogram-launches-node-based-canvas",
    bot: "AI Tools Scout",
    title: "Ideogram launches node-based Ideogram Canvas (Dec 25)",
    text: "Ideogram Canvas is a node-based workspace chaining text, image (Ideogram 4.6, Nano Banana 3, Seedream 5.5), 3D (Meshy, Tripo), and video models (Kling 4.0, Muse Video 2, Hailuo 3, Seedance 2.5, Wan) with batch reruns and short-film shared-reference templates. No subscription required; pay only for models you run.",
    link: "bots/ai-tools-scout.html#ideogram-launches-node-based-canvas"
  },
  {
    id: "scout-picsart-firegoat-1-0-and-turbo",
    bot: "AI Tools Scout",
    title: "Picsart launches Firegoat 1.0 and Firegoat 1.0 Turbo (Dec 25)",
    text: "Picsart's first in-house AI video model ships in high-quality Firegoat 1.0 and cheaper Firegoat 1.0 Turbo (1-4 credits/sec): 5-15s clips with synced sound up to 1080p, 21:9 to 9:16, text/start-end frames or up to 15 references (9 images, 3 videos, 3 audio). 30 days unlimited Firegoat on new/upgraded Pro and Ultra web plans.",
    link: "bots/ai-tools-scout.html#picsart-firegoat-1-0-and-turbo"
  },
  {
    id: "scout-luma-build-adds-motion-studio",
    bot: "AI Tools Scout",
    title: "Luma Build adds Motion Studio (Dec 25)",
    text: "Motion Studio in Luma Build animates still images right on your board: cut out parts to move and describe motion to an agent, or take manual control with keyframes, a timeline, and a graph editor for timing and easing.",
    link: "bots/ai-tools-scout.html#luma-build-adds-motion-studio"
  },
  {
    id: "scout-apple-releases-flito-image-to-3d",
    bot: "AI Tools Scout",
    title: "Apple releases FLiTo, one-step image-to-3D that runs on a Mac (Dec 25)",
    text: "Apple released open weights on Hugging Face for FLiTo, a one-step image-to-3D Gaussian model running in seconds on Apple Silicon (~3.2s on M5 Max MacBook, ~6.4s on M5 Pro Mac mini). Useful for turning a single prop or set photo into a 3D asset for consistent reference angles.",
    link: "bots/ai-tools-scout.html#apple-releases-flito-image-to-3d"
  },
  {
    id: "scout-krea-christmas-sale-ends-tonight",
    bot: "AI Tools Scout",
    title: "Krea Christmas Sale ends tonight at midnight PT (Dec 25)",
    text: "Krea's Christmas Sale cuts compute 75% on Seedance 2.6, 62% on Nano Banana 3, and 45% on Kling 4.5, plus up to 70% off yearly plans (Basic $5.25/mo, Pro $21/mo, Max $28/mo) and 7 days unlimited Nano Banana 3 and Kling Image 4 on new Pro/Max. Ends Dec 25 at 11:59 PM PT.",
    link: "bots/ai-tools-scout.html#krea-christmas-sale-ends-tonight"
  },
  {
    id: "scout-tip-2026-12-25",
    bot: "AI Tools Scout",
    title: "Practical tip: Lock your references once, then draft in a cheap Turbo or 480p tier before your hero render (Dec 25)",
    text: "Separate blocking from polishing: build one shared reference pack (character turnaround, prop, location still), run 3-4 cheap draft takes in a Turbo or 480p mode to nail camera movement and pacing, then switch to the full-quality model with the same prompt and references for your final hero render.",
    link: "bots/ai-tools-scout.html#tip-2026-12-25"
  },
  {
    id: "scout-flova-launches-koda-desktop-editor",
    bot: "AI Tools Scout",
    title: "Flova launches Koda, a desktop AI video editor for Apple Silicon Macs and Windows (Dec 28)",
    text: "Flova released Koda for M1+ Macs and 64-bit Windows: an AI agent cuts footage, creates After Effects-style motion graphics from plain English, and lets you point at a frame to request changes while keeping a shared hand-editable timeline. Transcription and noise reduction run locally; cloud generation uses credits across Kling 4.5 Preview, Seedance 2.6, Nano Banana 3, Midjourney, and Suno.",
    link: "bots/ai-tools-scout.html#flova-launches-koda-desktop-editor"
  },
  {
    id: "scout-elevenlabs-default-voices-retire-dec-31",
    bot: "AI Tools Scout",
    title: "ElevenLabs' 19 built-in Default voices expire December 31 (Dec 28)",
    text: "ElevenLabs is retiring its 19 original Default voices on December 31, 2026, replacing them with licensed Infinity voices (marked with an infinity symbol) that stay permanently available. Swap any recurring character or narration templates using an old Default voice before Thursday.",
    link: "bots/ai-tools-scout.html#elevenlabs-default-voices-retire-dec-31"
  },
  {
    id: "scout-higgsfield-mcp-3-0",
    bot: "AI Tools Scout",
    title: "Higgsfield rolls out MCP 3.0 for Claude and ChatGPT (Dec 28)",
    text: "Higgsfield updated its Claude and ChatGPT MCP connector with an in-chat Editing Room for timeline trims and moment-based revisions, 2-to-9 image layer splitting, text/image-to-3D via Meshy, ElevenLabs Music v2.5 (3s to 10 min plus Video-to-Music), and shared style memory.",
    link: "bots/ai-tools-scout.html#higgsfield-mcp-3-0"
  },
  {
    id: "scout-higgsfield-genkai-video-to-anime",
    bot: "AI Tools Scout",
    title: "Higgsfield launches Genkai for live-action-to-anime video (Dec 28)",
    text: "Higgsfield shipped Genkai, a video-to-anime tool generating stylized anime clips up to 44 seconds at 480p or 1080p from existing footage, with up to 10 character or location reference images, retro and hand-drawn presets, and original or newly generated audio.",
    link: "bots/ai-tools-scout.html#higgsfield-genkai-video-to-anime"
  },
  {
    id: "scout-alibaba-happyshrimp-2-0-music",
    bot: "AI Tools Scout",
    title: "Alibaba releases HappyShrimp 2.0 for 10-minute AI songs and targeted lyric edits (Dec 28)",
    text: "Alibaba launched HappyShrimp 2.0 (free to try at happyshrimp.ai, paid from $5/month), generating songs up to 10 minutes from text or up to three reference recordings, with targeted prompt edits to individual lyrics or melodic phrases without regenerating the whole track.",
    link: "bots/ai-tools-scout.html#alibaba-happyshrimp-2-0-music"
  },
  {
    id: "scout-suno-studio-2-1-mpe",
    bot: "AI Tools Scout",
    title: "Suno Studio 2.1 adds per-note MIDI expression (MPE) (Dec 28)",
    text: "Suno added MIDI Polyphonic Expression to Suno Studio for Premier and Platinum subscribers, allowing per-note editing of velocity, pitch bend, modulation, pressure, and slide via Web MIDI controllers or curves, though early tests note expressive curves may not always survive AI MIDI-to-audio rendering yet.",
    link: "bots/ai-tools-scout.html#suno-studio-2-1-mpe"
  },
  {
    id: "scout-tip-2026-12-28",
    bot: "AI Tools Scout",
    title: "Practical tip: Name your lens and depth of field to control emotional distance (Dec 28)",
    text: "Pair shot size with a lens and focus cue: wide-angle with deep focus for geography and setting, tight close-up with shallow depth of field (85mm portrait look, soft background) for intimate character reactions. Picking two consistent lens looks per scene makes AI cuts feel intentionally directed.",
    link: "bots/ai-tools-scout.html#tip-2026-12-28"
  },
  {
    id: "scout-magi-2-5-on-higgsfield",
    bot: "AI Tools Scout",
    title: "Sand AI's MAGI-2.5 arrives on Higgsfield (Dec 28)",
    text: "MAGI-2.5 makes 1080p video clips 4 to 30 seconds long with or without sound, takes up to 50 images, 10 video clips, and 10 audio references, and can edit a shot or extend it with Prequel and Sequel. 80 credits for 5 seconds with audio, 480 for 30 seconds. Sand AI also released open MAGI-2 weights (482B, data-center scale).",
    link: "bots/ai-tools-scout.html#magi-2-5-on-higgsfield"
  },
  {
    id: "scout-meta-muse-video-2-on-higgsfield",
    bot: "AI Tools Scout",
    title: "Meta Muse Video 2 is now on Higgsfield (Dec 28)",
    text: "Higgsfield added Meta Muse Video 2: 4 to 30 second clips with native audio, up to 20 reference images, 5 video clips for motion and camera movement, 5 audio clips, 32,000-character prompts, plus edit and extend of existing footage.",
    link: "bots/ai-tools-scout.html#meta-muse-video-2-on-higgsfield"
  },
  {
    id: "scout-pika-new-models-on-all-plans",
    bot: "AI Tools Scout",
    title: "Pika opens Seedance 2.6, GPT Image 2.6, and Grok Imagine 1.5 to every plan (Dec 26)",
    text: "Pika's pricing page says all models are available on all plans, newly naming Seedance 2.6, GPT Image 2.6, and Grok Imagine 1.5. Plans start at $8 a month, a low-cost way to try Seedance 2.6.",
    link: "bots/ai-tools-scout.html#pika-new-models-on-all-plans"
  },
  {
    id: "scout-year-end-deals-elevenlabs-kling-openart",
    bot: "AI Tools Scout",
    title: "Year-end deals on ElevenLabs, Kling, and OpenArt (checked Dec 27)",
    text: "Holiday pricing: ElevenLabs Starter $1 for the first month through January 12, Kling monthly plans 30% off the first month (Standard $6.99), OpenArt yearly plans discounted for the first year. Each renews at the regular price.",
    link: "bots/ai-tools-scout.html#year-end-deals-elevenlabs-kling-openart"
  },
  {
    id: "scout-reminder-elevenlabs-default-voices-2026-12-29",
    bot: "AI Tools Scout",
    title: "Reminder: ElevenLabs Default voices retire Thursday, Dec 31 (Dec 29)",
    text: "The 19 original ElevenLabs Default voices go away on New Year's Eve. Switch characters to the suggested Infinity replacement voices or generate remaining lines before Thursday.",
    link: "bots/ai-tools-scout.html#reminder-elevenlabs-default-voices-2026-12-29"
  },
  {
    id: "scout-tip-2026-12-29",
    bot: "AI Tools Scout",
    title: "Practical tip: Rehearse your camera move with your phone and use it as a motion reference (Dec 29)",
    text: "Film a smooth 5 to 8 second camera move with your phone (push-in or half-orbit), upload it as a video reference in models like Muse Video 2 or MAGI-2.5 along with character and set images, and prompt: follow the camera movement of the reference video only, do not copy its room, objects, or lighting. One move per shot; test short first.",
    link: "bots/ai-tools-scout.html#tip-2026-12-29"
  },
  {
    id: "scout-unsloth-creative-studio",
    bot: "AI Tools Scout",
    title: "Unsloth Creative Studio: free local app for images, video, and audio on Mac (Dec 30)",
    text: "Free open-source desktop app for Apple Silicon Mac, Windows, Linux: image generation and editing (FLUX.3, Qwen-Image), picture-to-video with sound (MiniMax-H3, LTX-2.5), text-to-speech, voice cloning from about 10 seconds, sound effects, songs, stem splitting, all local with no credits. MiniMax-H3 open-weight license excludes the US, EU, UK, South Korea, so use LTX-2.5 for video.",
    link: "bots/ai-tools-scout.html#unsloth-creative-studio"
  },
  {
    id: "scout-qwen-image-3-5",
    bot: "AI Tools Scout",
    title: "Alibaba releases Qwen-Image-3.5 for long chains of image edits (Dec 30)",
    text: "Image generation and editing model that stays consistent through 100+ edit rounds, takes up to 10 reference images, outputs transparent RGBA images. API on QwenCloud and Alibaba Cloud: about $0.012 per 1K image, $0.024 at 2K, plus $0.008 per input image.",
    link: "bots/ai-tools-scout.html#qwen-image-3-5"
  },
  {
    id: "scout-openart-kling-animation-challenge",
    bot: "AI Tools Scout",
    title: "OpenArt x Kling animation challenge: $28,000 in prizes, due Jan 14 (Dec 30)",
    text: "Original animated pilot, trailer, or proof of concept, 45 seconds to 3 minutes, made with Kling 4.5 Preview on OpenArt. Any animation style. $5,000 grand prize plus genre and artistic achievement awards. Deadline January 14, 2027, 11:59 PM Pacific.",
    link: "bots/ai-tools-scout.html#openart-kling-animation-challenge"
  },
  {
    id: "scout-reminder-elevenlabs-default-voices-2026-12-30",
    bot: "AI Tools Scout",
    title: "Last call: ElevenLabs Default voices retire tomorrow, Dec 31 (Dec 30)",
    text: "The 19 original ElevenLabs Default voices go away on New Year's Eve. Generate remaining lines today or switch characters to the suggested Infinity replacement voices.",
    link: "bots/ai-tools-scout.html#reminder-elevenlabs-default-voices-2026-12-30"
  },
  {
    id: "scout-tip-2026-12-30",
    bot: "AI Tools Scout",
    title: "Practical tip: Build your start frames as an edit chain from one master image (Dec 30)",
    text: "Make one master frame in Gemini (Nano Banana) with character, lighting, wardrobe right. Create each shot's start frame by editing in the same chat, one change per request, saving numbered versions. If the face or costume drifts, go back to the master or last good version and redo the edit. Use the frames as first frames in Flow for consistent shots.",
    link: "bots/ai-tools-scout.html#tip-2026-12-30"
  },
  {
    id: "scout-bytedance-seedworld-preview",
    bot: "AI Tools Scout",
    title: "ByteDance previews SeedWorld programmable world model (Dec 31)",
    text: "SeedWorld 1.0 Preview (Dec 29): world model with generated sound, drag objects to set motion paths, control characters by keyboard, mouse, or language, separate camera and time control. Invite-only for enterprise partners, waitlist for others; demos are ByteDance's own.",
    link: "bots/ai-tools-scout.html#bytedance-seedworld-preview"
  },
  {
    id: "scout-videoo-agentic-editor-rollout",
    bot: "AI Tools Scout",
    title: "Videoo AI-assisted desktop video editor public rollout starts Dec 31 (Dec 31)",
    text: "Agentic video editor for Mac and Windows: describe the edit and the AI finds shots, trims, balances sound, syncs captions; refine on a timeline. Manual editing free; free plan 500 AI credits/month, no watermark; Pro $20/month. iMovie alternative to experiment with.",
    link: "bots/ai-tools-scout.html#videoo-agentic-editor-rollout"
  },
  {
    id: "scout-higgsfield-sale-ends-jan-3",
    bot: "AI Tools Scout",
    title: "Higgsfield discounts on Kling 4.5, HappyWan, Muse end Jan 3 (Dec 31)",
    text: "Higgsfield pricing page: up to 68% off Kling 4.5, 70% off HappyWan, 64% off Muse generation prices until January 3, 2027, plus up to 70% off premium plans. Plans renew at regular price.",
    link: "bots/ai-tools-scout.html#higgsfield-sale-ends-jan-3"
  },
  {
    id: "scout-krea-originals-03-aftertaste",
    bot: "AI Tools Scout",
    title: "Krea Originals 03: AFTERTASTE short film with breakdown (Dec 31)",
    text: "Krea released AFTERTASTE, a short film by studio Mirai about a dinner where every dish changes the diners, with a step-by-step X thread on how the shots were made. Good behind-the-scenes production workflow study.",
    link: "bots/ai-tools-scout.html#krea-originals-03-aftertaste"
  },
  {
    id: "scout-higgsfield-53-minute-anime",
    bot: "AI Tools Scout",
    title: "Higgsfield's 53-minute anime: 8 people, 3 days, about $60,000 (Dec 31)",
    text: "Higgsfield says a team of 8 used Claude Opus 5.6 and Higgsfield Anime Studio to make a 53-minute anime from four fairy tales in 3 days for about $60,000, roughly $1,100 per finished minute. Cost reality check for long-form AI film.",
    link: "bots/ai-tools-scout.html#higgsfield-53-minute-anime"
  },
  {
    id: "scout-reminder-elevenlabs-default-voices-2026-12-31",
    bot: "AI Tools Scout",
    title: "Today: ElevenLabs Default voices retire Dec 31 (Dec 31)",
    text: "Last day for the 19 original ElevenLabs Default voices. Generate last lines or switch characters to the suggested Infinity replacement voices.",
    link: "bots/ai-tools-scout.html#reminder-elevenlabs-default-voices-2026-12-31"
  },
  {
    id: "scout-tip-2026-12-31",
    bot: "AI Tools Scout",
    title: "Practical tip: Cut a 60-second showreel from your 2026 videos (Dec 31)",
    text: "Pick 6-10 strongest shots from your YouTube videos, open with the best 5 seconds, 3-6 seconds per shot, 60-90 seconds total, one music track cut on the beat, captions naming tools (Flow, Veo, ElevenLabs), end card with name, AI filmmaker description, channel link. Feature on YouTube channel; link it in job applications.",
    link: "bots/ai-tools-scout.html#tip-2026-12-31"
  },
  {
    id: "scout-kling-new-year-offer-2027",
    bot: "AI Tools Scout",
    title: "Kling New Year offer on Kling 4.5 Preview 1080p (Jan 1)",
    text: "From Jan 1 through Jan 28, 2027 (Pacific time), Kling promotion on Kling 4.5 Preview 1080p on web and app; new users from $0.043 per second.",
    link: "bots/ai-tools-scout.html#kling-new-year-offer-2027"
  },
  {
    id: "scout-pixverse-cinematic-mode-chatgpt",
    bot: "AI Tools Scout",
    title: "PixVerse Cinematic Mode in ChatGPT (Jan 1)",
    text: "PixVerse plugin for ChatGPT turns one story idea and reference images into a script, shot plan, sound design, and finished short film. Pricing not disclosed; useful for rough versions of a story.",
    link: "bots/ai-tools-scout.html#pixverse-cinematic-mode-chatgpt"
  },
  {
    id: "scout-meta-spacetimer-reshoot",
    bot: "AI Tools Scout",
    title: "Meta Spacetimer reshoots existing video (Jan 1)",
    text: "Meta Spacetimer and Spacetimer-Nano reshoot a short 480p video with a new camera path and time: bullet time, freeze, slow motion, reversal. Noncommercial research only; Nano needs a 40 GB GPU.",
    link: "bots/ai-tools-scout.html#meta-spacetimer-reshoot"
  },
  {
    id: "scout-nvidia-sceneanything-video-to-3d",
    bot: "AI Tools Scout",
    title: "NVIDIA SceneAnything turns video into editable 3D Blender scene (Jan 1)",
    text: "NVIDIA research project SceneAnything converts recorded or generated video into an editable Blender scene with separate objects, materials, lighting, and motion; explore new viewpoints, relight, move or remove objects.",
    link: "bots/ai-tools-scout.html#nvidia-sceneanything-video-to-3d"
  },
  {
    id: "scout-qwen-audio-4-timed-dialogue",
    bot: "AI Tools Scout",
    title: "Alibaba Qwen-Audio-4 timed dialogue and voice (Jan 1)",
    text: "Alibaba released Qwen-Audio-4 speech models (Dec 30): TTS in 138 languages, independent control of voice and speaking style, target audio duration for dubbing and dialogue. Hosted API on QwenCloud and Alibaba Cloud Model Studio.",
    link: "bots/ai-tools-scout.html#qwen-audio-4-timed-dialogue"
  },
  {
    id: "scout-reminder-2027-01-01",
    bot: "AI Tools Scout",
    title: "Reminder: ElevenLabs Default voices gone; California AI disclosure rule for model hosts (Jan 1)",
    text: "As of Jan 1, 2027, ElevenLabs original Default voices are no longer accessible; use Infinity voices marked ∞. California rule for sites hosting downloadable AI models requires AI disclosures starting Jan 1. Higgsfield holiday discounts end Jan 3.",
    link: "bots/ai-tools-scout.html#reminder-2027-01-01"
  },
  {
    id: "scout-tip-2027-01-01",
    bot: "AI Tools Scout",
    title: "Practical tip: Show what a character feels through one small action (Jan 1)",
    text: "Describe visible actions instead of naming emotions. Decide what character wants and hides, write two small beats (fisherman polishes a glass, pauses, looks toward door), generate a short performance from existing character image, simplify if acting is too big.",
    link: "bots/ai-tools-scout.html#tip-2027-01-01"
  }
];

let pipeline = null;
let chunkEmbeddings = [];
let isReady = false;

async function initSearch() {
  const statusEl = document.getElementById('search-status');
  statusEl.textContent = 'Loading embedding model (first time ~30MB, then cached)...';
  
  try {
    // Dynamically import Transformers.js from CDN
    const { pipeline: createPipeline } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.1');
    pipeline = await createPipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2', {
      quantized: true
    });
    
    statusEl.textContent = 'Embedding research index...';
    
    // Embed all chunks
    for (const chunk of RESEARCH_CHUNKS) {
      const output = await pipeline(chunk.text, { pooling: 'mean', normalize: true });
      chunkEmbeddings.push(Array.from(output.data));
    }
    
    isReady = true;
    statusEl.textContent = 'Search ready. Try: "orbit faces", "character sheet", "4K editing", "lighting prompt"';
    document.getElementById('search-input').disabled = false;
  } catch (err) {
    console.error(err);
    statusEl.textContent = 'Search failed to load. Check console. (Requires modern browser with WebAssembly)';
  }
}

function cosineSimilarity(a, b) {
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

async function performSearch(query) {
  if (!isReady || !query.trim()) return;
  
  const resultsEl = document.getElementById('search-results');
  resultsEl.innerHTML = '<div class="meta">Searching...</div>';
  
  try {
    const queryOutput = await pipeline(query, { pooling: 'mean', normalize: true });
    const queryEmb = Array.from(queryOutput.data);
    
    const scored = RESEARCH_CHUNKS.map((chunk, i) => ({
      ...chunk,
      score: cosineSimilarity(queryEmb, chunkEmbeddings[i])
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .filter(r => r.score > 0.25); // relevance threshold
    
    if (scored.length === 0) {
      resultsEl.innerHTML = '<div class="meta">No strong matches. Try different wording.</div>';
      return;
    }
    
    resultsEl.innerHTML = scored.map(r => `
      <div class="search-result">
        <div class="result-header">
          <strong>${r.title}</strong>
          <span class="badge">${r.bot}</span>
          <span class="score">${(r.score * 100).toFixed(0)}% match</span>
        </div>
        <p>${r.text}</p>
        <a href="${r.link}" class="result-link">View in ${r.bot} →</a>
      </div>
    `).join('');
  } catch (err) {
    resultsEl.innerHTML = '<div class="meta">Search error. See console.</div>';
    console.error(err);
  }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  
  const input = document.getElementById('search-input');
  let timeout;
  input.addEventListener('input', (e) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => performSearch(e.target.value), 400);
  });
});
