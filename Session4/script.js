/**
 * ==============================================================================
 * JavaScript For React - Session 04: Asynchronous JS, Promises & APIs
 * ==============================================================================
 * Instructor Resource & Student Guide
 * 
 * Topics Covered:
 *   1. Synchronous vs. Asynchronous JS & The Event Loop
 *   2. The Evolution: Callbacks & The "Callback Hell" Problem
 *   3. Modern Promises (States, Creation, Chaining, .then / .catch / .finally)
 *   4. Async / Await Syntax & Robust Error Handling (try / catch / finally)
 *   5. Concurrent Operations with Promise.all()
 *   6. JSON Serialization (JSON.stringify & JSON.parse)
 *   7. Fetch API (GET, PATCH/POST, and handling HTTP errors via response.ok)
 *   8. The React Data-Fetching State Pattern (Loading, Error, Data)
 *   9. Student Practice Challenges
 * ==============================================================================
 */

// Helper utility to pause execution for educational demonstrations:
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ==============================================================================
// 1. SYNCHRONOUS VS. ASYNCHRONOUS JAVASCRIPT & THE EVENT LOOP
// ==============================================================================
console.group("1. Synchronous vs Asynchronous Execution");

/**
 * JavaScript is single-threaded (one call stack).
 * Asynchronous operations (timers, network requests, DOM events) are offloaded to
 * Web APIs / Node runtime, then placed into the Task/Microtask Queue until the Call Stack is clear.
 */

console.log("Step 1: Synchronous start");

setTimeout(() => {
  console.log("Step 3: Asynchronous callback finished (after 0ms timer!)");
}, 0);

console.log("Step 2: Synchronous end");
// Step 3 executes AFTER Step 2 because the call stack must clear first!

console.groupEnd();


// ==============================================================================
// 2. CALLBACKS & THE "CALLBACK HELL" PYRAMID
// ==============================================================================
/**
 * Early JavaScript relied on nested callback functions.
 * Notice how hard this is to read and manage error handling across levels:
 */
function demonstrateCallbackHell(onComplete) {
  console.group("2. Callbacks & Callback Hell");
  console.log("Fetching User with callbacks...");

  setTimeout(() => {
    const user = { id: 1, name: "Abel" };
    console.log("-> 1. User Received:", user);

    setTimeout(() => {
      const posts = [{ id: 101, title: "React Fundamentals" }];
      console.log("  -> 2. Posts Received:", posts);

      setTimeout(() => {
        const comments = ["Great tutorial!"];
        console.log("    -> 3. Comments Received:", comments);
        console.groupEnd();
        if (onComplete) onComplete();
      }, 50);
    }, 50);
  }, 50);
}


// ==============================================================================
// 3. PROMISES: CREATION, STATES & CHAINING
// ==============================================================================
/**
 * A Promise is an object representing the eventual completion or failure
 * of an asynchronous operation.
 * 
 * 3 States:
 *   - Pending: Initial state, neither fulfilled nor rejected.
 *   - Fulfilled: The operation completed successfully (`resolve(data)`).
 *   - Rejected: The operation failed (`reject(error)`).
 */

function fetchUserPromise(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, name: "Sara", role: "Developer" });
      } else {
        reject(new Error("Invalid User ID: ID must be greater than 0."));
      }
    }, 50);
  });
}

function fetchUserPostsPromise(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 201, userId, title: "Mastering React Hooks" },
        { id: 202, userId, title: "Understanding the Event Loop" },
      ]);
    }, 50);
  });
}

function demonstratePromiseChain() {
  console.group("3. Promises & Promise Chaining");

  fetchUserPromise(1)
    .then((user) => {
      console.log("Promise Success - User:", user);
      return fetchUserPostsPromise(user.id); // Return next promise
    })
    .then((posts) => {
      console.log("Promise Success - Posts:", posts);
    })
    .catch((error) => {
      console.error("Promise Rejected:", error.message);
    })
    .finally(() => {
      console.log("Promise Chain: Operation finished (always runs cleanup).");
      console.groupEnd();
    });
}


// ==============================================================================
// 4. ASYNC / AWAIT & ROBUST ERROR HANDLING
// ==============================================================================
/**
 * `async / await` is syntactic sugar over Promises.
 * It allows asynchronous code to be written in a clean, synchronous-like structure.
 * 
 * Rules:
 *   1. `await` can only be used inside functions marked with `async` (or top-level ES modules).
 *   2. An `async` function ALWAYS returns a Promise.
 *   3. Use `try ... catch ... finally` for error management.
 */

async function loadUserData(userId) {
  console.group("4. Async / Await & Error Handling");
  try {
    console.log(`Loading data for user ${userId}...`);
    const user = await fetchUserPromise(userId);
    console.log("User Loaded:", user);

    const posts = await fetchUserPostsPromise(user.id);
    console.log("User Posts Loaded:", posts);
    return { user, posts };
  } catch (error) {
    console.error("Failed to load user data:", error.message);
    return null;
  } finally {
    console.log("Data fetching attempt completed.");
    console.groupEnd();
  }
}


// ==============================================================================
// 5. CONCURRENT OPERATIONS WITH Promise.all()
// ==============================================================================
/**
 * When operations are independent, running them sequentially with `await`
 * wastes time. Use `Promise.all()` to run them in parallel!
 */
async function fetchDashboardData() {
  console.group("5. Concurrent Operations (Promise.all)");
  const startTime = Date.now();

  // Run both asynchronous operations concurrently:
  const [user, posts] = await Promise.all([
    fetchUserPromise(2),
    fetchUserPostsPromise(2),
  ]);

  console.log("Parallel Fetched User:", user);
  console.log("Parallel Fetched Posts:", posts);
  console.log(`Total Parallel Duration: ~${Date.now() - startTime}ms`);
  console.groupEnd();
}


// ==============================================================================
// 6. JSON SERIALIZATION (stringify & parse)
// ==============================================================================
console.group("6. JSON Serialization (JSON.stringify & JSON.parse)");

const clientData = {
  id: 1,
  name: "Elias",
  skills: ["React", "JavaScript"],
  isActive: true,
};

// Convert JS Object to JSON String (e.g. before sending in HTTP body):
const jsonString = JSON.stringify(clientData, null, 2);
console.log("JSON.stringify output:\n", jsonString);

// Convert JSON String back to JS Object (e.g. after receiving response):
const parsedObject = JSON.parse(jsonString);
console.log("JSON.parse output:", parsedObject);
console.log("Parsed property check:", parsedObject.name);

console.groupEnd();


// ==============================================================================
// 7. FETCH API: GET & PATCH/POST REQUESTS
// ==============================================================================
/**
 * The Fetch API is the standard browser/Node interface for HTTP requests.
 * 
 * ⚠️ CRITICAL GOTCHA:
 * `fetch()` only rejects if there is a network failure (e.g. offline).
 * HTTP 404 (Not Found) or 500 (Server Error) will NOT trigger the `catch` block!
 * You MUST check `response.ok` (status in the range 200-299).
 */

async function fetchPostsFromAPI() {
  console.group("7. Fetch API: GET & PATCH");
  try {
    // A. GET Request:
    console.log("Sending GET request to JSONPlaceholder...");
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status} (${response.statusText})`);
    }

    const post = await response.json();
    console.log("GET Response Post:", post);

    // B. PATCH Request (Updating a resource):
    console.log("Sending PATCH request to update user...");
    const updateResponse = await fetch("https://jsonplaceholder.typicode.com/users/1", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "Elias Derbew",
        email: "elias@example.com",
      }),
    });

    if (!updateResponse.ok) {
      throw new Error(`PATCH failed with status ${updateResponse.status}`);
    }

    const updatedData = await updateResponse.json();
    console.log("PATCH Response Data:", updatedData);
  } catch (error) {
    console.error("API Request Error:", error.message);
  } finally {
    console.groupEnd();
  }
}


// ==============================================================================
// 8. THE REACT DATA-FETCHING PATTERN (SIMULATION)
// ==============================================================================
/**
 * 💡 React Mental Model:
 * In React `useEffect`, asynchronous data fetching follows a 3-state state machine:
 *   1. `isLoading = true`, `error = null`, `data = null`
 *   2. On success: `isLoading = false`, `data = result`
 *   3. On failure: `isLoading = false`, `error = err.message`
 */

async function simulateReactUseEffectFetch(shouldFail = false) {
  console.group("8. React Data-Fetching Lifecycle Pattern");

  // Initial State:
  let state = { data: null, isLoading: true, error: null };
  console.log("Initial UI State (Loading Spinner ON):", state);

  try {
    await sleep(50); // Simulate network latency

    if (shouldFail) {
      throw new Error("Network connection timed out.");
    }

    // Success State:
    state = {
      data: [{ id: 1, title: "Learn React" }, { id: 2, title: "Master State" }],
      isLoading: false,
      error: null,
    };
    console.log("Success UI State (Render Data List):", state);
  } catch (err) {
    // Error State:
    state = {
      data: null,
      isLoading: false,
      error: err.message,
    };
    console.log("Error UI State (Show Error Banner):", state);
  } finally {
    console.groupEnd();
  }
}


// ==============================================================================
// 9. STUDENT PRACTICE CHALLENGES
// ==============================================================================
async function runStudentChallenges() {
  console.group("9. Student Practice Challenges");

  /**
   * Challenge 1:
   * Create an async function `getUserAvatar(userId)` that returns a mock avatar URL
   * "https://api.dicebear.com/7.x/bottts/svg?seed=" + userId after a 30ms delay.
   */
  const getUserAvatar = async (userId) => {
    await sleep(30);
    return `https://api.dicebear.com/7.x/bottts/svg?seed=${userId}`;
  };

  const avatar = await getUserAvatar("student42");
  console.log("Challenge 1 Result (Avatar URL):", avatar);

  /**
   * Challenge 2:
   * Wrap a fetch call in a function `safeFetch(url)` that catches any errors
   * and returns { data: null, error: err.message } instead of throwing.
   */
  const safeFetch = async (url) => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      return { data, error: null };
    } catch (err) {
      return { data: null, error: err.message };
    }
  };

  const result = await safeFetch("https://jsonplaceholder.typicode.com/todos/1");
  console.log("Challenge 2 Result (Safe Fetch):", result);

  console.groupEnd();
}


// ==============================================================================
// MASTER ORCHESTRATOR FOR CLEAN ASYNC LOGGING
// ==============================================================================
async function runAllSession4Modules() {
  await sleep(100); // Give Section 1 timer time to log
  await new Promise((resolve) => demonstrateCallbackHell(resolve));
  demonstratePromiseChain();
  await sleep(150);
  await loadUserData(1);
  await loadUserData(-1); // Test error handling branch
  await fetchDashboardData();
  await fetchPostsFromAPI();
  await simulateReactUseEffectFetch(false);
  await simulateReactUseEffectFetch(true);
  await runStudentChallenges();
}

// Execute all demonstrations:
runAllSession4Modules();
