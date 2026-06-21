
// ─────────────────────────────────────────────
//  Question bank
// ─────────────────────────────────────────────
const qa = [
    // ── BASICS ──
    {
        cat: 'basics', q: "What is React and what problem does it solve?",
        a: "React is a JavaScript library for building user interfaces, created by Facebook in 2013. It solves the problem of efficiently updating the DOM when application state changes. By using a Virtual DOM, React calculates the difference between the previous and new state and only updates what actually changed, resulting in faster and more predictable UI rendering."
    },

    {
        cat: 'basics', q: "What is the Virtual DOM and how does it work?",
        a: "The Virtual DOM is a lightweight in-memory representation of the real DOM. When state changes, React creates a new Virtual DOM tree and runs a diffing algorithm — called reconciliation — to compare it with the previous snapshot. Only the minimal set of real DOM changes required are applied, which is far more efficient than re-rendering the entire page."
    },

    {
        cat: 'basics', q: "What is JSX and why do we use it?",
        a: "JSX stands for JavaScript XML. It is a syntax extension that lets you write HTML-like markup directly inside JavaScript. Under the hood, Babel transpiles JSX into React.createElement calls. JSX makes code more readable by co-locating structure, logic, and styling within a single component file."
    },

    {
        cat: 'basics', q: "What is the difference between state and props?",
        a: "Props are read-only data passed from a parent component to a child — they are immutable within the child. State is mutable data managed internally by a component; when state changes, the component re-renders. Props flow down from parent to child, while state lives inside the component that owns it."
    },

    {
        cat: 'basics', q: "What are React Hooks and why were they introduced?",
        a: "Hooks are functions introduced in React 16.8 that let functional components use state and lifecycle features previously only available in class components. Common hooks include useState, useEffect, and useContext. They were introduced to avoid confusing 'this' bindings in class components and to make it easier to share stateful logic between components."
    },

    {
        cat: 'basics', q: "What are controlled and uncontrolled components?",
        a: "A controlled component's form data is managed by React state — the input value is driven by state and every change calls a handler. An uncontrolled component stores form data in the DOM itself, accessed via a ref. Controlled components are preferred for validation and conditional rendering, while uncontrolled ones suit simpler scenarios or third-party library integration."
    },

    {
        cat: 'basics', q: "What is the Context API and when should you use it?",
        a: "The Context API lets you share values across the component tree without prop drilling. You create a context with React.createContext, wrap your tree in a Provider, and consume the value with useContext. It is best for global, infrequently-changing data such as the current user, theme, or locale. For complex or high-frequency state updates, a dedicated state library is typically more appropriate."
    },

    {
        cat: 'basics', q: "What is the difference between React and React Native?",
        a: "React targets the browser DOM for web UIs. React Native is a framework for building native iOS and Android apps. Both share the same component model and React concepts, but React Native uses native mobile primitives — View instead of div, Text instead of paragraph — rather than HTML elements. Logic and state patterns transfer well between both."
    },

    // ── ADVANCED ──
    {
        cat: 'advanced', q: "Explain the useEffect hook in depth, including cleanup.",
        a: "useEffect runs side effects after every render by default. Passing an empty dependency array makes it run once, like componentDidMount. Listing specific dependencies makes it re-run whenever they change. Returning a function from useEffect registers a cleanup that runs before the next effect or when the component unmounts — equivalent to componentWillUnmount. This prevents memory leaks from subscriptions or timers."
    },

    {
        cat: 'advanced', q: "What is React.memo and when should you use it?",
        a: "React.memo is a higher-order component that memoizes a functional component's output. React skips re-rendering the wrapped component if its props have not changed shallowly. Use it for components that render frequently and receive the same props, such as list items or pure display components. Avoid overusing it — the memoization overhead can outweigh the savings for cheap components."
    },

    {
        cat: 'advanced', q: "How do useMemo and useCallback differ?",
        a: "useMemo memoizes the result of an expensive computation and returns a cached value until its dependencies change. useCallback memoizes a function reference, returning the same function instance between renders unless dependencies change. Use useMemo to avoid redundant heavy calculations, and useCallback to stabilize function references passed as props to child components or used inside useEffect dependency arrays."
    },

    {
        cat: 'advanced', q: "What is the React reconciliation algorithm?",
        a: "React's reconciliation algorithm, codenamed Fiber since React 16, determines how the Virtual DOM diff translates into real DOM mutations. It assumes two elements of different types produce different trees, and uses stable key props to match list children. The Fiber architecture breaks rendering into units of work so React can pause, prioritize, and resume rendering — enabling features like Concurrent Mode and Suspense."
    },

    {
        cat: 'advanced', q: "What is Concurrent Mode and what problems does it solve?",
        a: "Concurrent Mode, introduced progressively from React 18, allows React to prepare multiple UI versions simultaneously. It solves the problem of long-running renders blocking the browser's main thread, causing jank. With features like startTransition — to mark non-urgent updates — and useDeferredValue, React can keep the UI responsive during heavy re-renders by interrupting work and yielding to higher-priority events."
    },

    {
        cat: 'advanced', q: "Explain the useReducer hook and when to prefer it over useState.",
        a: "useReducer accepts a reducer function and an initial state, returning the current state and a dispatch function — similar to Redux. Prefer it over useState when state logic is complex, when the next state depends on the previous one in non-trivial ways, or when multiple sub-values are updated together. It also makes state transitions more predictable and easier to test in isolation."
    },

    {
        cat: 'advanced', q: "What are custom hooks and what rules must they follow?",
        a: "Custom hooks are JavaScript functions whose names begin with 'use' and that call built-in React hooks internally. They let you extract and reuse stateful logic across multiple components without changing the component hierarchy. They must follow the Rules of Hooks: only call hooks at the top level — not inside loops, conditions, or nested functions — and only call hooks from React functions or other custom hooks."
    },

    {
        cat: 'advanced', q: "How does React handle code splitting and lazy loading?",
        a: "React.lazy lets you dynamically import a component, returning a promise that resolves to the default export. Wrapping the lazy component in Suspense with a fallback UI displays a loading state while the bundle loads. Code splitting is typically done at the route level using React Router, sending only the code needed for the current page rather than the entire application bundle to the browser."
    },

    {
        cat: 'advanced', q: "What are React portals and when would you use them?",
        a: "Portals render a component's output into a different DOM node than its parent, using ReactDOM.createPortal. Despite rendering outside the parent hierarchy in the DOM, event bubbling still works through the React component tree. Common use cases are modals, tooltips, dropdowns, and notifications that need to escape overflow hidden or z-index constraints imposed by the parent container."
    },

    // ── ECOSYSTEM ──
    {
        cat: 'ecosystem', q: "What problem does Redux solve and how does it work?",
        a: "Redux provides predictable, centralized state management for JavaScript apps. The entire application state lives in a single store. Components dispatch actions — plain objects describing what happened. Pure reducer functions take the current state and an action and return the next state. This unidirectional data flow makes state transitions traceable and debuggable via tools like Redux DevTools."
    },

    {
        cat: 'ecosystem', q: "What is Redux Toolkit and how does it improve the Redux experience?",
        a: "Redux Toolkit is the official, opinionated way to write Redux. It reduces boilerplate with createSlice — which auto-generates actions and reducers — and configureStore, which sets up the Redux DevTools extension and middleware automatically. It also includes createAsyncThunk for handling async logic and RTK Query, a powerful data fetching and caching layer built on top of Redux."
    },

    {
        cat: 'ecosystem', q: "What is React Query and what advantages does it offer?",
        a: "React Query, now called TanStack Query, is a server-state management library. It handles fetching, caching, synchronizing, and updating asynchronous data with minimal code. It provides automatic background refetching, stale-while-revalidate caching, pagination and infinite scroll helpers, and optimistic updates. It removes the need to manually manage loading and error states in Redux or Context for server data."
    },

    {
        cat: 'ecosystem', q: "What is React Router and how does client-side routing work?",
        a: "React Router is the standard routing library for React. It uses the HTML5 History API to manipulate the browser URL without triggering a full page reload. Components like BrowserRouter, Routes, and Route declaratively map URL paths to components. Dynamic segments with colon notation enable parameterized routes. Nested routes and Outlet enable layouts. React Router v6 introduced relative routing, index routes, and a hooks-based API."
    },

    {
        cat: 'ecosystem', q: "What is Zustand and how does it compare to Redux?",
        a: "Zustand is a small, unopinionated state management library using hooks. You create a store with a single function call, defining state and actions together, and consume it directly in any component with a selector hook. Compared to Redux, Zustand has no actions, reducers, or providers — the store is globally accessible. It suits projects that need shared state without Redux's ceremony, though Redux Toolkit narrows the gap significantly."
    },

    {
        cat: 'ecosystem', q: "What are the main styling approaches in React?",
        a: "The main approaches are: CSS modules, which scope class names locally by default; CSS-in-JS libraries like Styled Components or Emotion, which attach styles to components using tagged template literals and support dynamic theming; utility-first frameworks like Tailwind CSS, which apply low-level classes directly in JSX; and plain global CSS or Sass. Each trade-off is between developer experience, runtime performance, and bundle size."
    },

    {
        cat: 'ecosystem', q: "What is a design system and how do you implement one in React?",
        a: "A design system is a shared set of design tokens, UI components, patterns, and documentation that keeps products visually and behaviorally consistent. In React, it is typically implemented as a component library — often in a monorepo with packages like @company/ui and @company/tokens — built from reusable primitives such as Button, Input, and Modal. Design tokens for color, spacing, typography, and breakpoints are defined once and consumed via CSS variables, a theme provider, or a styling library. Storybook is commonly used to document variants, states, and usage guidelines. A mature system also covers accessibility standards, versioning, and a contribution workflow so teams can adopt and extend components without fragmenting the UI."
    },

    {
        cat: 'ecosystem', q: "What is Next.js and what does it add on top of React?",
        a: "Next.js is a React framework built by Vercel that adds file-system based routing, server-side rendering, static site generation, incremental static regeneration, and API routes out of the box. Its App Router, introduced in Next.js 13, uses React Server Components by default, enabling components to fetch data directly on the server with zero client-side JavaScript. It significantly simplifies building production-ready React applications."
    },

    {
        cat: 'ecosystem', q: "What is Vite and why has it become popular for React projects?",
        a: "Vite is a modern frontend build tool that uses native ES modules in the browser during development, serving files on demand without bundling. This makes the development server start nearly instantly regardless of project size. For production, Vite uses Rollup for optimized bundling. It has largely replaced Create React App in the community due to its dramatically faster cold starts, hot module replacement, and simpler configuration."
    },
];

// ─────────────────────────────────────────────
//  State
// ─────────────────────────────────────────────
let isReadingAll = false;
let speakingIndex = -1;   // card index currently being spoken (single-card or all)
let currentCat = 'all';

// ─────────────────────────────────────────────
//  Build DOM
// ─────────────────────────────────────────────
function buildCards() {
    const container = document.getElementById('interview');

    const sections = [
        { cat: 'basics', label: 'Basics', color: '#61dafb' },
        { cat: 'advanced', label: 'Advanced', color: '#7c3aed' },
        { cat: 'ecosystem', label: 'Ecosystem & Libraries', color: '#f59e0b' },
    ];

    sections.forEach(sec => {
        const items = qa.map((item, i) => ({ ...item, idx: i })).filter(item => item.cat === sec.cat);

        const sl = document.createElement('div');
        sl.className = 'section-label';
        sl.dataset.cat = sec.cat;
        sl.innerHTML = `<span class="sl-dot" style="background:${sec.color}"></span>${sec.label}`;
        container.appendChild(sl);

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'qa-card';
            card.id = `card-${item.idx}`;
            card.dataset.cat = sec.cat;

            card.innerHTML = `
        <div class="question-block" onclick="toggleCard(${item.idx})">
          <span class="q-badge">Q${item.idx + 1}</span>
          <span class="question-text">${item.q}</span>
          <button class="speak-btn" id="spkbtn-${item.idx}"
                  onclick="event.stopPropagation(); speakCard(${item.idx})"
                  title="Read question & answer aloud">
            &#9654;
          </button>
          <svg class="chevron" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="answer-block">
          <div class="a-header">
            <span class="a-label">Answer</span>
          </div>
          <div class="answer-text" id="atext-${item.idx}">${item.a}</div>
        </div>
      `;
            container.appendChild(card);
        });
    });
}

// ─────────────────────────────────────────────
//  Toggle helpers
// ─────────────────────────────────────────────
function toggleCard(i) {
    document.getElementById(`card-${i}`).classList.toggle('open');
}

function toggleAll(open) {
    qa.forEach((_, i) => {
        const c = document.getElementById(`card-${i}`);
        if (c && !c.classList.contains('hidden'))
            open ? c.classList.add('open') : c.classList.remove('open');
    });
}

// ─────────────────────────────────────────────
//  Category filter
// ─────────────────────────────────────────────
function filterCat(cat) {
    currentCat = cat;
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active-tab', t.dataset.cat === cat));

    qa.forEach((item, i) => {
        const card = document.getElementById(`card-${i}`);
        if (!card) return;
        card.classList.toggle('hidden', cat !== 'all' && item.cat !== cat);
    });

    document.querySelectorAll('.section-label').forEach(sl => {
        sl.style.display = (cat === 'all' || sl.dataset.cat === cat) ? '' : 'none';
    });
}

// ─────────────────────────────────────────────
//  Speech helpers
// ─────────────────────────────────────────────
function getRate() { return parseFloat(document.getElementById('speedSelect').value); }

function stopSpeech() {
    window.speechSynthesis && window.speechSynthesis.cancel();
}

function setCardState(i, state) {
    // state: null | 'active-q' | 'active-a'
    const card = document.getElementById(`card-${i}`);
    const btn = document.getElementById(`spkbtn-${i}`);
    const atxt = document.getElementById(`atext-${i}`);
    if (!card) return;

    card.classList.remove('active-q', 'active-a');
    if (btn) { btn.classList.remove('speaking'); btn.innerHTML = '&#9654;'; }
    // Remove wave from answer
    if (atxt) { const w = atxt.querySelector('.wave'); if (w) w.remove(); }

    if (state === 'active-q') {
        card.classList.add('active-q');
        if (btn) { btn.classList.add('speaking'); btn.innerHTML = '&#9646;&#9646;'; }
    } else if (state === 'active-a') {
        card.classList.add('active-a');
        if (btn) { btn.classList.add('speaking'); btn.innerHTML = '&#9646;&#9646;'; }
        if (atxt) {
            const w = document.createElement('span');
            w.className = 'wave';
            w.innerHTML = '<span></span><span></span><span></span>';
            atxt.appendChild(w);
        }
    }
}

function clearCard(i) { setCardState(i, null); }

// ─────────────────────────────────────────────
//  Per-card speak button
// ─────────────────────────────────────────────
function speakCard(i) {
    if (!('speechSynthesis' in window)) {
        document.getElementById('noTts').style.display = 'block'; return;
    }

    // If this card is already speaking — stop
    if (speakingIndex === i && !isReadingAll) {
        stopSpeech();
        clearCard(i);
        speakingIndex = -1;
        return;
    }

    // Stop whatever was going on
    stopAll(false);

    speakingIndex = i;
    const card = document.getElementById(`card-${i}`);
    card.classList.add('open');
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setCardState(i, 'active-q');

    const u1 = new SpeechSynthesisUtterance(`Question ${i + 1}: ${qa[i].q}`);
    u1.rate = getRate();
    u1.onend = () => {
        if (speakingIndex !== i) return;
        setCardState(i, 'active-a');
        const u2 = new SpeechSynthesisUtterance(qa[i].a);
        u2.rate = getRate();
        u2.onend = () => {
            if (speakingIndex !== i) return;
            clearCard(i);
            speakingIndex = -1;
        };
        u2.onerror = () => { clearCard(i); speakingIndex = -1; };
        window.speechSynthesis.speak(u2);
    };
    u1.onerror = () => { clearCard(i); speakingIndex = -1; };
    window.speechSynthesis.speak(u1);
}

// ─────────────────────────────────────────────
//  Read-all
// ─────────────────────────────────────────────
function readAll() {
    if (!('speechSynthesis' in window)) {
        document.getElementById('noTts').style.display = 'block'; return;
    }
    stopAll(false);
    isReadingAll = true;
    document.getElementById('btnReadAll').style.display = 'none';
    document.getElementById('btnStop').style.display = 'inline-flex';
    document.getElementById('progressWrap').style.display = 'block';

    // Determine visible cards
    const visible = qa.map((item, i) => ({ ...item, idx: i }))
        .filter(item => currentCat === 'all' || item.cat === currentCat);

    readSequence(visible, 0);
}

function readSequence(visible, pos) {
    if (!isReadingAll || pos >= visible.length) { finishReadAll(visible.length); return; }

    const item = visible[pos];
    const i = item.idx;
    speakingIndex = i;

    // Progress
    const pct = Math.round((pos / visible.length) * 100);
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('progressLabel').textContent = `Question ${pos + 1} of ${visible.length}`;
    document.getElementById('progressPct').textContent = pct + '%';

    const card = document.getElementById(`card-${i}`);
    card.classList.add('open');
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setCardState(i, 'active-q');

    const u1 = new SpeechSynthesisUtterance(`Question ${pos + 1}: ${item.q}`);
    u1.rate = getRate();
    u1.onend = () => {
        if (!isReadingAll) return;
        setCardState(i, 'active-a');
        const u2 = new SpeechSynthesisUtterance(item.a);
        u2.rate = getRate();
        u2.onend = () => {
            clearCard(i);
            speakingIndex = -1;
            readSequence(visible, pos + 1);
        };
        u2.onerror = () => { clearCard(i); speakingIndex = -1; readSequence(visible, pos + 1); };
        window.speechSynthesis.speak(u2);
    };
    u1.onerror = () => { clearCard(i); speakingIndex = -1; readSequence(visible, pos + 1); };
    window.speechSynthesis.speak(u1);
}

function finishReadAll(total) {
    isReadingAll = false;
    speakingIndex = -1;
    document.getElementById('btnReadAll').style.display = 'inline-flex';
    document.getElementById('btnStop').style.display = 'none';
    document.getElementById('progressFill').style.width = '100%';
    document.getElementById('progressLabel').textContent = 'Complete!';
    document.getElementById('progressPct').textContent = '100%';
}

function stopAll(resetProgress) {
    isReadingAll = false;
    stopSpeech();
    if (speakingIndex >= 0) { clearCard(speakingIndex); speakingIndex = -1; }
    document.getElementById('btnReadAll').style.display = 'inline-flex';
    document.getElementById('btnStop').style.display = 'none';
}

function stopReading() { stopAll(true); }

// ─────────────────────────────────────────────
//  Init
// ─────────────────────────────────────────────
buildCards();
