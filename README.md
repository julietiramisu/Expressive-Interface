# Running Deadlines

An experimental, interaction-driven web interface for the **Expressive Interfaces** assignment. *Running Deadlines* puts you on the desktop of a stressed-out university student during finals week: four deadlines, a running timer, and a frame that keeps closing in on you.

## Concept

The interface doesn't describe stress, it makes you feel it. Time and behaviour change the space around you: the frame squeezes inward as the pressure phases advance, and you can only reach the end by finishing all four tasks.

## How to Play

1. Click **Start the timer** on the home screen.
2. **Press and hold** a task to see what you need to do.
3. Press and turn in all **4 tasks** before the pressure builds.
4. Once every task is turned in, the final scene unlocks.

## Interface States

| # | State | Description |
|---|-------|-------------|
| 1 | Home | Start screen: "Finals week is here." |
| 2 | Pressure phase 1 | First background, timer running |
| 3 | Pressure phase 2 | Second background, frame squeezes further in |
| 4 | Pressure phase 3 | Third background, maximum pressure |
| 5 | Finale | Unlocked after all 4 tasks are turned in; returns to the first background |

## Technical Features

- **Squeezing frame:** after set amounts of time and at each phase, the frame squishes further inward.
- **Gated progression:** the final scene only unlocks once all 4 tasks have been pressed and turned in.
- **Hold-to-reveal:** press and hold a task to reveal its content.
- **Timer-driven phases:** background changes from 1 → 2 → 3, then back to 1 after the last task.
- **Responsive layout.**

## Project Requirements

- **4-6 interface states:** 5 states (home, three pressure phases, finale)
- **3+ dynamic behaviours:** timer-driven phases, squeezing frame, task-state tracking
- **2+ unconventional navigation or reveal mechanisms:** hold-to-reveal tasks, time-driven phase changes, finale gated by task completion
- **2+ animations or transitions:** frame squeeze, background changes between phases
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
