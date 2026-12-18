export const projects = [
    { name: "Grade Calc",
        date: "2025-09",
        folder: "sky",
        description: "Academic tracking application for weighted grades, semester analytics, and course organization across multiple years.",
        tags: ["Java", "Swing", "JUnit", "Testing"],
        github: "https://github.com/veronicahzh/Grade-Calculator",
        cover: {
            "image": "project_images/grade-calculator.webp",
            "alt": "Grade Calculator application window"
        },
        details: [
            {
                "heading": "Overview",
                "content": [
                    "This project came directly from a problem I was having. I was tracking my grades across a mess of spreadsheets, one per course, sometimes one per term, and every time I wanted a weighted average, I was either rebuilding formulas or doing the math in my head. I wanted something that already understood how my courses were structured and just handled the calculations for me."
                ]
            },
            {
                "heading": "What It Does",
                "content": [
                    "The app organizes academic data across assignments, courses, terms, and academic years. Each assignment stores a name, weight, and grade, and knows how to calculate its weighted contribution to the course average. The Course class aggregates those contributions, stores the course code and credit value, and tracks whether the course is a core requirement or elective. Term then weights each course average by its credit count, so the overall term average actually reflects the academic load of each class rather than treating a one-credit elective the same as a four-credit core course.",
                    "Users can save and reload their data between sessions, so grades do not have to be re-entered from scratch every time. A sidebar shows per-course statistics, and a progress bar gives a quick read on overall term standing.",
                    {
                        "image": "project_images/grade-calculator-main.webp",
                        "alt": "Grade Tracker main window showing Term 1 2025 with a 73.1% term average bar, a list of three courses, and course details for cpsc_210 including its assignments and GPA"
                    },
                    "Averages can also be viewed by category, course, term, or year, and the course list can be filtered to show only core or elective courses.",
                    {
                        "row": [
                            {
                                "image": "project_images/grade-calculator-averages.webp",
                                "alt": "View Averages dialog with options By Category, By Course, By Term, and By Year"
                            },
                            {
                                "image": "project_images/grade-calculator-filter.webp",
                                "alt": "Filter Courses dialog with options Elective, Core, and All"
                            }
                        ],
                        "phones": false
                    }
                ]
            },
            {
                "heading": "How the Structure Came Together",
                "content": [
                    "The design challenge I thought about most was keeping the hierarchy clean and preventing it from getting tangled as the scope grew. Once I committed to a strict structure, where assignments belong to courses, courses belong to terms, and nothing crosses those boundaries, a lot of other decisions became easier to make naturally."
                ]
            },
            {
                "heading": "What I Took Away",
                "content": [
                    "This was my first project that stretched over weeks rather than a few days, and what surprised me most was how much of the work was just staying organized and consistent. Writing code that still makes sense to you two weeks later requires a different kind of discipline than a hackathon sprint."
                ]
            }
        ]
    },
    { name: "ToneLens",
        badge: "HackCamp 2025 · Finalist",
        date: "2025-11",
        folder: "purple",
        description: "Context-aware tone analysis for digital conversations using Gemini AI, screenshot processing, and accessible UI.",
        tags: ["Gemini AI", "AI", "Image Processing", "UI/UX"],
        github: "https://github.com/veronicahzh/ToneLens",
        devpost: "https://devpost.com/software/tonelens",
        cover: {
            "image": "project_images/tonelens.webp",
            "alt": "ToneLens tone analysis interface"
        },
        details: [
            {
                "heading": "Overview",
                "content": [
                    "There is a particular kind of anxiety that comes with receiving a text you cannot quite read. Is this person annoyed? Are they being sarcastic? Did that come across wrong? Text strips out so much, including tone of voice, facial expression, and timing, and most of us fill in those gaps by guessing. This is especially difficult for people with social anxiety, neurodivergent users, or anyone who finds themselves overthinking messages. ToneLens was built during HackCamp 2025 around the question of whether AI could make that guessing more informed, and it was selected as a finalist."
                ]
            },
            {
                "heading": "What It Does",
                "content": [
                    "Rather than labeling a message as simply positive or negative, ToneLens identifies more nuanced emotional cues, things like sarcasm, weariness, casualness, formality, and passive-aggressiveness. You can either type a message to preview how it might land before you send it, or upload a screenshot of a conversation and get a per-message tone breakdown with confidence percentages displayed as visual progress bars.",
                    {
                        "row": [
                            {
                                "image": "project_images/tonelens-input.webp",
                                "alt": "ToneLens input screen with a text box to write or paste a message and an area to upload a screenshot"
                            },
                            {
                                "image": "project_images/tonelens-text-result.webp",
                                "alt": "Tone analysis for the message 'I am just so excited for my 8am class tomorrow...' showing Sarcastic 95% and Weary 80%"
                            }
                        ],
                        "phones": false
                    },
                    "For screenshot analysis, the system extracts text from the image and analyzes each message in the context of the broader conversation, rather than treating every message in isolation. That context matters because the same sentence can read very differently depending on what came before it.",
                    {
                        "image": "project_images/tonelens-screenshot-result.webp",
                        "alt": "An uploaded text conversation and its Conversation Breakdown, rating 'oh wow, another hackathon... thrilling.' as Sarcastic 95% and Weary 80%, and the next message as Casual 95%"
                    }
                ]
            },
            {
                "heading": "The Prompt Engineering Problem",
                "content": [
                    "The technically interesting part was getting Gemini to return results in a consistent, parseable format. Language models are naturally expressive, which usually works in their favor, but here I needed structured output that could be mapped directly to progress bars in the UI. Getting that reliability took a lot more prompt iteration than I initially expected.",
                    "Refining those prompts until the output was reliably structured took far more iteration than I expected. It changed how I think about AI integration. Sending data to an API is the easy part. Shaping what comes back is where most of the real work lives."
                ]
            }
        ]
    },
    { name: "How Cooked Are You?",
        label: "Cooked?",
        badge: "Honourable Mention · WiCS Vibecode-a-thon 2025",
        date: "2025-11",
        folder: "orange",
        description: "Study planner that rates your upcoming workload and generates a study schedule you can export to your calendar.",
        tags: ["React", "JavaScript", "Next.js", ".ics"],
        github: "https://github.com/veronicahzh/how-cooked-are-you",
        live: "https://howcookedareyou.vercel.app",
        cover: {
            "image": "project_images/how-cooked-are-you.webp",
            "alt": "How Cooked Are You? logo: a cartoon dog in a hat calmly holding a coffee mug while surrounded by flames"
        },
        details: [
            {
                "heading": "Overview",
                "content": [
                    "How Cooked Are You? is a web app for UBC students that takes your upcoming assignments and deadlines, rates how heavy your workload is, and builds a study schedule around it. The name comes from the way students describe a week where everything is due at once."
                ]
            },
            {
                "heading": "What It Does",
                "content": [
                    "You enter your upcoming assignments with their names, weightings, and due dates, and optionally import your existing schedule as an .ics file so the planner knows when you are already busy. The app weighs each deadline against how much it is worth and how soon it is due, then places you on a scale from <em>Chilling ☕</em> through <em>Slightly Toasted 🍞</em> and <em>Well Done 🥵</em> all the way to <em>ABSOLUTELY COOKED 💀</em>.",
                    {
                        "image": "project_images/how-cooked-start.webp",
                        "alt": "The How Cooked Are You? start screen, with an .ics calendar upload and fields for assignment name, due date, and weight"
                    },
                    {
                        "row": [
                            {
                                "image": "project_images/how-cooked-well-done.webp",
                                "alt": "One assignment worth 35% due in nine days, rated Well Done",
                                "caption": "One assignment"
                            },
                            {
                                "image": "project_images/how-cooked-absolutely.webp",
                                "alt": "An exam and a project due within two weeks, rated ABSOLUTELY COOKED",
                                "caption": "After adding an exam due sooner"
                            }
                        ],
                        "phones": false
                    },
                    "From there it generates a study schedule that works around your existing commitments and exports it as an .ics file you can drop straight into Google Calendar, Apple Calendar, or Outlook."
                ]
            },
            {
                "heading": "Two Hours, Start to Finish",
                "content": [
                    "The hardest part of this project was the clock. We had two hours total, and that included coming up with the idea. There was no time to brainstorm for long or let a concept slowly take shape, so we had to commit to an idea quickly and trust it. Every decision after that was a tradeoff between what would be impressive and what we could realistically finish, debug, and deploy before time ran out.",
                    "That pressure forced a lot of focus. We kept the scope tight, split the work so we were never blocked on each other, and prioritized the parts that made the app feel complete: a working score, a real schedule, and a calendar export people could actually use. Parsing .ics files and fitting study blocks around existing events had to work without much room for debugging."
                ]
            },
            {
                "heading": "Learning to Vibe Code",
                "content": [
                    "This was the first project where any of us really relied on vibe coding, and none of us had much experience with it going in. Our first prompts were too broad. Asking for a whole study planner at once gave us code that looked complete but did not quite match what we had in mind, and it was hard to tell which parts to fix.",
                    "What worked better was breaking the app into small, specific pieces and prompting for one at a time: the assignment form, the cooked score calculation, the .ics parsing, then the schedule export. We got more precise about describing inputs, outputs, and edge cases, and we tested each piece before moving on so we always knew what was working. By the end we were spending less time rewriting generated code and more time steering it, which is what made finishing in two hours possible."
                ]
            },
            {
                "heading": "Honourable Mention",
                "content": [
                    "We received an honourable mention. We focused on a problem students deal with regularly, managing several deadlines at once, and kept the solution simple: enter your assignments, see how heavy your workload is, and export a study plan to your calendar."
                ]
            }
        ]
    },
    { name: "Air Canvas",
        date: "2026-02",
        folder: "pink",
        description: "Draw in the air with your finger. A webcam tracks your hand and paints on the screen.",
        tags: ["Python", "OpenCV", "MediaPipe"],
        github: "https://github.com/veronicahzh/Air-Canvas",
        cover: {
            "image": "project_images/air-canvas.webp",
            "alt": "Air Canvas drawing over a live webcam feed"
        },
        details: [
            {
                "heading": "The Idea",
                "content": [
                    "I have always enjoyed drawing and digital art, but at some point I started wondering whether the act of drawing itself could be reimagined. Air Canvas grew out of that curiosity. I wanted to explore a completely different way of creating art beyond drawing directly by hand, and the idea of using a webcam to turn movement in the air into digital strokes felt both creatively exciting and technically challenging."
                ]
            },
            {
                "heading": "How It Works",
                "content": [
                    "The app uses MediaPipe to track hand landmarks through a webcam and translates specific gestures into drawing actions in real time. Raising just your index finger draws, holding up a fist pauses and having an open palm wipes the canvas clean.",
                    {
                        "image": "project_images/air-canvas-draw.webp",
                        "alt": "The word 'hi' drawn in white strokes over the live webcam feed"
                    },
                    {
                        "row": [
                            {
                                "image": "project_images/air-canvas-fist.webp",
                                "alt": "A closed fist in front of the webcam with MediaPipe hand landmarks drawn over it",
                                "caption": "Fist: pause"
                            },
                            {
                                "image": "project_images/air-canvas-palm.webp",
                                "alt": "An open palm in front of the webcam with MediaPipe hand landmarks drawn over it",
                                "caption": "Open palm: clear"
                            }
                        ],
                        "phones": false
                    },
                    "The gesture detection works by comparing each fingertip's position to a lower joint. For example, the index finger is checked using landmark 8 (the fingertip) and landmark 6 (a lower joint). If the fingertip is positioned above the joint, the finger is considered raised. Using this logic across all four fingers, the program can distinguish between a pointing hand, a closed fist, and an open palm, reliably enough to feel natural in practice.",
                    {
                        "image": "project_images/air-canvas-landmarks.webp",
                        "alt": "Diagram of MediaPipe's 21 hand landmarks, numbered 0 (wrist) to 20 (pinky tip), with landmark 8 as the index fingertip and 6 as the index finger's middle joint",
                        "caption": "Hand landmark reference from MediaPipe"
                    }
                ]
            },
            {
                "heading": "Behind The Scenes",
                "content": [
                    "The drawing is stored on a separate canvas layer that gets blended with the live webcam feed each frame, so you can always see both your hand and what you have drawn at the same time. Lines are rendered with anti-aliasing to keep strokes from looking jagged.",
                    "The smoothness problem took me a while to get right. Placing a dot at each detected fingertip position left the drawing looking scattered and choppy. To resolve this issue, the fix was to remember where the fingertip was in the previous frame and connect it to the current position with a line, which sounds obvious in retrospect, but working out exactly when to reset that memory required careful thinking about state. If I did not reset at the right moment, like when switching from drawing to a fist, stray lines would appear between gestures. The solution was to clear the stored position any time the hand was not actively in drawing mode."
                ]
            },
            {
                "heading": "What I Took Away",
                "content": [
                    "This project gave me a much more concrete sense of how frame-by-frame systems work. Every decision, from gesture detection to stroke rendering to canvas layering, has to complete fast enough to feel responsive. That constraint shapes everything about how you write the code."
                ]
            }
        ]
    },
    { name: "Defuse or Lose",
        label: "Defuse!",
        badge: "cmd-f 2026",
        date: "2026-03",
        folder: "butter",
        description: "Cross-platform multiplayer bomb-defusal game centered on communication, custom player roles, and teamwork.",
        tags: ["React Native", "Expo", "C++", "UI/UX"],
        github: "https://github.com/veronicahzh/defuse-or-lose",
        devpost: "https://devpost.com/software/diffuse-or-lose",
        cover: {
            "image": "project_images/defuse-or-lose.webp",
            "alt": "Defuse or Lose game screens"
        },
        details: [
            {
                "heading": "Overview",
                "content": [
                    "My teammates and I came into cmd-f 2026 wanting to push ourselves outside our comfort zones. We settled on building the core game logic in C++, not the obvious choice for a hackathon, but that was kind of the point. We wanted real practice with object-oriented design, not just another frontend project."
                ]
            },
            {
                "heading": "Gameplay",
                "content": [
                    "The game is a multiplayer bomb-defusal experience. A bomb is randomly generated with a combination of wires, toggles, buttons, and a password sequence.",
                    "Each player gets a different slice of the solution, so no one person has the full picture. One player might know which wires to cut, while another knows the correct button sequence. You have to communicate to figure out what to do. Wrong move, and the bomb goes off.",
                    {
                        "row": [
                            {
                                "image": "project_images/defuse-p1-intro.webp",
                                "alt": "Player 1's screen: You're alone in a room with a bomb. Hold to reveal."
                            },
                            {
                                "image": "project_images/defuse-p1-password.webp",
                                "alt": "Player 1's revealed clue: Password is 1432"
                            },
                            {
                                "image": "project_images/defuse-p2-intro.webp",
                                "alt": "Player 2's screen: You're alone in a room with a bomb. Hold to reveal."
                            },
                            {
                                "image": "project_images/defuse-p2-wire.webp",
                                "alt": "Player 2's revealed clue: Cut wire 5"
                            }
                        ],
                        "phones": true
                    },
                    {
                        "row": [
                            {
                                "image": "project_images/defuse-console.webp",
                                "alt": "Bomb Console with a 01:37 timer, five coloured wires, three toggles, and a four-button keypad for the password"
                            },
                            {
                                "image": "project_images/defuse-game-over.webp",
                                "alt": "Game Over screen: The bomb detonated."
                            }
                        ],
                        "phones": true
                    }
                ]
            },
            {
                "heading": "How the Backend Works",
                "content": [
                    "The backend is organized around classes like <code>bomb</code>, <code>player</code>, <code>solution</code>, and <code>game_master</code>. The bomb object tracks the current state of all components, including which wires are cut, which toggles are flipped, and what buttons have been pressed. The <code>game_master</code> manages the broader game state, including the timer, player rules, and whether the bomb has been defused or detonated. In the command-based version, all of this is serialized as JSON output, which was designed to serve as the communication layer with the frontend.",
                    "The solution system generates a fresh rule set for every game and compares the current bomb state against it on each action to determine whether the players are on track or have just triggered a detonation."
                ]
            },
            {
                "heading": "The Hard Part",
                "content": [
                    "That JSON bridge was where things got complicated. We had a fully working terminal version and a polished Figma design, but for a long stretch of the hackathon they had nothing to do with each other. Connecting them under time pressure meant a lot of fast experimentation, trying different approaches to passing state between the C++ logic and the React Native interface, testing quickly, adjusting, and repeating. Getting wire cuts and toggle flips to actually update the UI felt like a genuine breakthrough when it finally clicked, and it gave us a working demo to bring to the judges."
                ]
            },
            {
                "heading": "What I Took Away",
                "content": [
                    "The lesson I carried out of this project was that the backend and frontend need a shared communication plan from the very beginning. The game logic can be solid, but without that bridge defined early, you end up with two separate things that work independently and a shrinking clock to connect them."
                ]
            }
        ]
    },
    { name: "InsightUBC", date: "2026-06", folder: "teal"},
    { name: "Pix Portfolio", date: "2026-07", folder: "periwinkle"},
    { name: "LCD Sim", date: "2026-10", folder: "sage"},
    { name: "HTC App Portal", date: "2026-10", folder: "rose"},
    { name: "Back to the Bot",
        label: "B2TB",
        badge: "Runner Up · WiCS Vibecode-a-thon 2026",
        date: "2026-11",
        folder: "blue",
        description: "Retro-themed agent harness where coding bots from 1085, 1885, 1999 and 2248 chat in their era's voice while doing real work on your files.",
        tags: ["Node.js", "JavaScript", "Claude Code", "Codex CLI", "Canvas"],
        github: "https://github.com/veronicahzh/back-to-the-bot",
        cover: {
            "image": "project_images/back-to-the-bot.webp",
            "alt": "Back to the Bot chat screen in the 1885 era, with Deputy Rivets greeting the user above a pixel-art saloon and bank"
        },
        details: [
            {
                "heading": "Overview",
                "content": [
                    "The theme for this hackathon was Back to the Future, and none of us had actually seen the movie. So we used the project as an excuse to learn about the franchise, and what we learned ended up shaping the whole app. We even hid a few easter eggs for fans.",
                    "The idea came from a simple what if: what if you could travel back in time and get help from a coding assistant that only knows what people knew in that year? That became Back to the Bot, a retro chat app where each bot fully plays its era but still does real coding work on your files."
                ]
            },
            {
                "heading": "What It Does",
                "content": [
                    "Back to the Bot runs on your own machine. You chat in the browser with a bot from one of four eras: a Song Dynasty scholar in 1085, a cowboy robot deputy in 1885, a Y2K bot in 1999, or a curator from the Orbital Age in 2248. Behind the scenes, each one is a real coding agent powered by your existing Claude or ChatGPT subscription through the official Claude Code and Codex CLIs.",
                    {
                        "row": [
                            {
                                "image": "project_images/back-to-the-bot-1999.webp",
                                "alt": "Rollover, the 1999 bot, answering whether a computer will survive New Year's Eve with a Y2K survival checklist over falling green characters",
                                "caption": "1999: Rollover is nervous about Y2K."
                            },
                            {
                                "image": "project_images/back-to-the-bot-2248.webp",
                                "alt": "Curator Vellum, the 2248 bot, describing smartphones as specimens from the Hall of Early Machines over a starfield with rocket ships",
                                "caption": "2248: Curator Vellum treats smartphones as museum pieces."
                            }
                        ],
                        "phones": false
                    },
                    "Each bot only knows what was known in its year. Ask the 1885 deputy about aeroplanes and he has never heard of one, but he will still edit your files, treating your code like a time traveller's strange contraption. Every era has its own palette, its own thinking indicator, and its own animated pixel-art backdrop, from banners waving along the Great Wall to rocket ships crossing a starfield. In 1085, the whole app switches to Traditional Chinese and the conversation is laid out like a classical book, in vertical columns read right to left.",
                    {
                        "image": "project_images/back-to-the-bot-1885.webp",
                        "alt": "Deputy Rivets, the 1885 bot, saying he has never heard of an aeroplane, then writing and testing fizzbuzz.js, in front of a pixel-art saloon",
                        "caption": "1885: Deputy Rivets has never heard of an aeroplane, but he still writes and tests fizzbuzz.js."
                    },
                    {
                        "image": "project_images/back-to-the-bot-1085.webp",
                        "alt": "The 1085 Song Dynasty era in Traditional Chinese, with the conversation in vertical columns read right to left over the Great Wall, where 文機先生 explains a sum.js function",
                        "caption": "1085: 文機先生 has never heard of a telephone, and writes sum.js in vertical columns."
                    },
                    "Turning the time dial plays a portal transition that pulls the old era's bot into a swirl and spits the new one back out. The app even opens on a fake modern chat page that starts shaking, climbs a pixel speedometer to 88 mph, and drives a time car into a portal. And if you stay long enough, the screen glitches and the bot offers you a way home through Back to the Road, a small arcade runner hidden inside the chat.",
                    {
                        "image": "project_images/back-to-the-bot-intro.webp",
                        "alt": "Animation: typing hi into a fake modern chat page, which shakes, climbs a pixel speedometer to 88 mph, and sends a time car into a portal that opens on the 1085 era",
                        "caption": "The opening: a fake chat page, 88 mph, and a portal to 1085."
                    },
                    {
                        "image": "project_images/back-to-the-bot-minigame.webp",
                        "alt": "Animation: the screen glitches and the 1085 bot offers a ride home, then Back to the Road plays until the car hits 88 mph and warps the chat to 1885",
                        "caption": "Back to the Road: reach 88 mph to warp to the next era."
                    }
                ]
            },
            {
                "heading": "Keeping the Agents in Check",
                "content": [
                    "Since the bots can actually write files, we could not treat this like a normal chatbot. The harness never handles logins or tokens itself. It drives the official CLIs, which own your subscription sign-in, and removes API key variables from the agent's environment so nothing leaks through by accident.",
                    "The server only listens on your own machine and rejects requests from other hosts and other websites. Claude is confined to a single workspace folder with no shell access, and Codex runs in its sandbox, where it can only write inside that folder and has its web, connector, and browser tools switched off. The goal was for the agents to feel powerful inside the app without being able to reach anything you did not hand them."
                ]
            },
            {
                "heading": "Two Hours, Again",
                "content": [
                    "Like How Cooked Are You?, we had two hours total, idea included. We wanted to deliver something that felt genuinely cool, and our ideas were ambitious: four full eras, portal animations, a decoy welcome screen, and a hidden minigame. The clock made that really hard.",
                    "The biggest surprise was how much of our time went to waiting. The AI often took a long time to think, and every round of prompting and checking the result ate minutes we did not have. To keep moving, we generated our visual assets with ChatGPT instead of drawing them, and we had to decide quickly which ideas were worth the wait and which ones to let go."
                ]
            },
            {
                "heading": "What I Took Away",
                "content": [
                    "In a two hour build with AI, the bottleneck is not typing code, it is waiting on the model and deciding what to ask for next. Clear, specific prompts saved us far more time than fast ones. I also came away proud of the concept itself. Even under that much pressure, a fun idea with a strong theme carried the whole project."
                ]
            }
        ]
    }
]