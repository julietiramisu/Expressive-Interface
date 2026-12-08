# Running Deadlines
 
An experimental, interaction-driven web interface for the **Expressive Interfaces** assignment. *Running Deadlines* puts you on the desktop of a stressed-out university student during finals week: four deadlines, a running timer, and a frame that keeps closing in on you.
 
**Live site:** https://julietiramisu.github.io/Expressive-Interface/
**Repository:** https://github.com/julietiramisu/Expressive-Interface
 
## Concept
 
The interface doesn't describe stress, it makes you feel it. Time and behaviour change the space around you: the frame squeezes inward as the pressure phases advance, and you can only reach the end by handling all four tasks.
 
## How to Play
 
1. Click **Start the timer** on the home screen.
2. **Press and hold** a task to see what you need to do.
3. Reveal and mark all **4 tasks** as handled. If the walls close in too far, hold **push back** to ease them open.
4. Once every task is handled, the release scene unlocks.
 
## Interface States
 
| # | State | Description |
|---|-------|-------------|
| 1 | Home | Start screen: "Finals week is here." |
| 2 | Open | Room to think (0-12 s) |
| 3 | Tightening | Walls start closing in (12-24 s) |
| 4 | Cramped | Space gets tighter still (24-34 s) |
| 5 | Critical | Maximum pressure (34-45 s) |
| 6 | Release | Unlocked after all 4 tasks are handled; the space opens back up |
 
## Technical Features
 
- **Squeezing frame:** a 45-second countdown moves through four pressure phases. In each phase, JavaScript updates CSS variables: page padding shrinks from 28px to 9px, the gap between task cards from 15px to 5px, and the side walls close in by up to 24vw (8vw on screens 700px wide or less).
- **Push back:** hold the button for 0.7 s to ease the walls open by up to 55%; release and they close in again.
- **Hold-to-reveal tasks:** hold a task for about 1.1 s to reveal it, then mark it as handled.
- **Gated progression:** the release scene only unlocks once all 4 tasks are handled, which stops the timer and resets the pressure.
- **No game over:** if the timer hits zero, the interface stays at critical and you can still finish.
- **Keyboard and pointer support, responsive layout.**
 
## Assignment Requirements
 
- **4-6 interface states:** 6 states (home, four pressure phases, release)
- **3+ dynamic behaviours:** timer-driven phases, squeezing frame, push-back, task-state tracking
- **2+ unconventional navigation or reveal mechanisms:** hold-to-reveal tasks, time-driven phase changes, release gated by task completion
- **2+ animations or transitions:** frame and wall squeeze, fade into the release scene
- **Responsive layout**

## Built With

HTML, CSS, and JavaScript. Hosted on GitHub Pages.

## Credits

App icons and background photos are from Pinterest: 
- **Home background:** https://www.pinterest.com/pin/786863366114456654/
- **Pink background:** https://www.pinterest.com/pin/755690012519181616/
- **Blue background:** https://www.pinterest.com/pin/616782111512568393/
- **Weather icon:** https://www.pinterest.com/pin/321303754693457053/
- **Notes icon:** https://www.pinterest.com/pin/917045542896587499/
- **Mail icon:** https://www.pinterest.com/pin/1063975480729329053/
- **Games icon:** https://www.pinterest.com/pin/243475923600347277/
