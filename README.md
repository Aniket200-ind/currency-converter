# Frontend Mentor - FX Checker solution

This is a solution to the [FX Checker challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/foreign-exchange-currency-converter). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

![](./screenshot.png)

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

FX Checker is a dark-themed currency converter app that allows users to convert between different currencies, view live exchange rates, track favorite pairs, compare with renowned currencies, track historical currency rates visually with charts, and log their conversion history. The app is designed to be responsive and accessible, providing a seamless experience across devices.

Users do not need to create an account to use the app. They can favorite currency pairs and log their conversions, which are stored in the browser's local storage for easy access.

### The challenge

Your users should be able to:

#### Converter

- Enter an amount to send and see it convert in real time as they type
- Pick the "send" and "receive" currencies from a searchable currency picker
- See the live exchange rate for the active pair (for example, `1 INR = 0.0117 USD`)
- Swap the send and receive currencies with the swap button
- Favorite the active pair, and log a conversion to their history

#### Currency picker

- Search available currencies by code or name
- Browse the currencies represented by the provided flag assets, grouped into "Popular" and "Other currencies"
- See a check against the currency that's currently selected

> The project uses the available currency data from the API, while the interface presents a curated selection of approximately 50 commonly used currencies.

#### Live markets ticker

- See a ticker of currency pairs, each with its current rate and 24-hour change (up or down)

#### Rate history

- View a line and area chart of the active pair's rate over time
- Switch the chart range between 1D, 1W, 1M, 3M, 1Y, and 5Y
- See the open, last, absolute change, and percentage change for the selected range

#### Compare

- See their send amount converted into a range of other currencies at once, each with its reference rate
- Pin or unpin any comparison row to their favorites

#### Favorites

- See their pinned pairs, each with its live rate and 24-hour change
- Load a pinned pair back into the converter by selecting its row
- Unpin a pair they no longer want to track

#### Conversion log

- See a log of conversions they've made, each showing the relative time, the pair, and the send and receive amounts
- Clear the whole log
- Delete an individual entry
- Export the log to a downloadable CSV file

#### UI & accessibility

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![FX Checker screenshot](./screenshot.png)

### Links

- Solution URL: [GitHub Repository](https://github.com/Aniket200-ind/currency-converter)
- Live Site URL: [FX Checker](https://fxchecker-currency-converter.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- [React](https://react.dev/) - JavaScript library for building the UI
- [Vite](https://vite.dev/) - Frontend tooling and development server
- [Tailwind CSS](https://tailwindcss.com/) v4 - Utility-first styling
- [Zustand](https://zustand.docs.pmnd.rs/) - Global state management
- [date-fns](https://date-fns.org/) - Date manipulation and formatting
- [Recharts](https://recharts.org/) - Historical exchange-rate charts
- [React Hot Toast](https://react-hot-toast.com/) - Toast notifications
- [Base UI](https://base-ui.com/) - Accessible, unstyled UI primitives
- Mobile-first responsive workflow

### What I learned

This project was an important return to hands-on development for me after a long break from building projects. My main goal was not only to complete the challenge, but also to rebuild my confidence with React, refresh concepts that had become rusty, and get comfortable working through a complete project again.

I started by reviewing several peer solutions from the Frontend Mentor community to understand how other developers approached the same requirements, how they structured their projects, and which technologies they chose. I then used AI tools to brainstorm possible approaches before deciding to keep the project relatively lightweight with React, Vite, and JavaScript.

One of the biggest learning points was state management. Rather than immediately trying to build everything at once, I gradually worked through the application feature by feature and eventually structured the application state with Zustand. This gave me a much better understanding of how shared state, asynchronous data fetching, loading states, errors, and derived data can be organized in a React application.

I also learned to distinguish between the data available from an API and the subset that should be presented by the UI. Although the API provides a larger set of currencies, I filtered the currency picker based on the flag assets supplied with the challenge so that the available options remained consistent with the provided design.

I also learned a lot about breaking down problems before implementing them. For example, when working on the currency picker and comparison features, I initially found the amount of logic overwhelming. Instead of jumping directly into implementation, I started separating the problem into smaller pieces: defining the expected behavior, deciding where the state should live, extracting helper functions, and then connecting the UI to the logic.

Some of the technical concepts I reinforced through the project include:

- Managing shared application state with Zustand
- Structuring asynchronous API requests and handling loading and error states
- Working with historical time-series data and date ranges using `date-fns`
- Transforming API data into structures suitable for charts and UI components
- Building reusable and controlled React components
- Understanding when logic belongs in a component, store, or helper function
- Refactoring a working application into smaller feature-focused components and Zustand slices
- Using memoization selectively for derived data and expensive components
- Thinking about accessibility through keyboard focus states and semantic HTML
- Debugging issues introduced during refactoring rather than immediately rewriting working code

One of the parts I am most proud of is the store and data-fetching architecture. After initially finding global state management overwhelming, I was able to build the store, separate it into feature-based slices, and later refactor the surrounding components once the application was working.

Most importantly, this project reminded me that being stuck on a problem does not necessarily mean that I am incapable of solving it. Breaking a difficult problem into smaller pieces and continuing to return to it helped me regain confidence in my ability to learn and build again.

### Continued development

This project helped me regain confidence with frontend development, but it also showed me several areas I want to improve in future projects.

- Deepen my understanding of React fundamentals, especially rendering behavior, `useEffect`, `useMemo`, `useRef`, hooks, and component lifecycle concepts.
- Become better at recognizing when state, derived data, or side effects belong in a component, a store, or a separate utility.
- Improve my debugging process by relying more heavily on browser DevTools and systematic debugging before asking an AI assistant to identify an issue.
- Reduce the amount of time I spend stepping away from difficult problems. Taking breaks is useful, but I want to become better at breaking overwhelming tasks into smaller, manageable problems so that I can maintain development momentum.
- Become more deliberate and effective when using AI as a development assistant, particularly for brainstorming, reviewing approaches, identifying edge cases, and evaluating trade-offs rather than simply generating code.
- Improve the quality and specificity of my technical prompts by providing better context, constraints, and terminology.

### Useful resources

- [Frontend Mentor](https://www.frontendmentor.io/) - The challenge platform and community I used for this project.
- [Frankfurter API](https://frankfurter.dev/) - Used as the source for exchange-rate and currency data.
- [React Documentation](https://react.dev/) - Reference for React concepts and APIs.
- [Zustand Documentation](https://zustand.docs.pmnd.rs/) - Reference for state management and store composition.
- [date-fns Documentation](https://date-fns.org/) - Reference for date manipulation and formatting.
- [Recharts Documentation](https://recharts.org/) - Reference for building the historical rate chart.
- [Base UI Documentation](https://base-ui.com/) - Reference for accessible UI primitives.

### AI Collaboration

AI tools were used throughout this project as development assistants rather than as a replacement for understanding the implementation. I used different tools at different stages depending on the problem I was trying to solve.

- **LM Arena** - Used during the initial planning stage to brainstorm the project structure, features, possible implementation approaches, and technology choices.
- **Zed + Ollama + GPT-OSS** - Used during the early development stages while building the initial application structure and features.
- **Google Antigravity with Gemini** - Used during the early development process as another coding and problem-solving assistant.
- **Amazon Q** - Used for debugging, developing the custom currency picker, and working through the initial structure of the Zustand store.
- **ChatGPT** - Used during later stages of development for debugging, architectural discussions, refactoring, implementation guidance, and reviewing approaches to individual features.

A particularly useful part of the process was using AI as a senior-development-style guide when I was learning unfamiliar concepts. Instead of always asking for complete solutions, I often asked for explanations and guidance so I could understand why an approach worked and make the implementation myself.

I also found that AI tools were most useful when I already had a clear idea of the problem I was trying to solve. One area I want to improve is writing more detailed prompts with better technical context, constraints, and terminology so that I can get more precise and useful feedback.

## Author

- GitHub Profile - [Aniket200-ind](https://github.com/Aniket200-ind)
- Frontend Mentor - [@Aniket200-ind](https://www.frontendmentor.io/profile/Aniket200-ind)