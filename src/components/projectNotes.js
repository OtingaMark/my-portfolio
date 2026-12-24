export const notes = {
  "ChickenVillage-3D": {
    goal: "I wanted to tell a story in real time while keeping the camera and playback under the viewer’s control. The challenge was keeping the hatch, character growth and race synchronised with the shots.",
    decision:
      "The cinematic controller maps 150 seconds of playback onto a 60-second story clock using piecewise linear interpolation. That lets the camera hold longer on a scene without rewriting every animation. Interpolated camera keyframes follow the action while procedural poses drive the characters.",
    limit:
      "The application starts automatically. Space pauses, R restarts and F switches to a manual camera with WASD, mouse look and scroll zoom. The sequence runs in OpenGL. There is no exported MP4, video encoder, general-purpose physics engine, skeletal rig or shadow mapping.",
  },
  "ConnectU-Full": {
    goal: "Finding a classmate with the same interests is hard when the only place to ask is a busy group chat. I wanted students to start with a shortlist of people they have something in common with.",
    decision:
      "The matching controller scores course overlap and shared interests. That makes the ranking easy to inspect, but two students describing the same interest in different words can still miss each other.",
    limit:
      "The Laravel project includes study groups, invitations, membership requests and group messages. Faith communities, mentorship and opportunities belong to the broader vision. I haven’t verified dedicated workflows for them.",
  },
  skillx: {
    goal: "I wanted someone who could teach one skill to be able to learn another, even when the same two people couldn’t swap lessons directly.",
    decision:
      "I separated shared Kotlin code from server concerns so screens and the backend could evolve independently. A lesson balance needs reliable updates on both sides of an exchange.",
    limit:
      "The Shipaton project is complete. The development2 branch contains onboarding, lesson screens and Firebase integration. The points transfer use case is a stub, so the points economy describes the design.",
  },
  SemProject_MLEngine: {
    goal: "I wanted to see which groups a classifier struggles to distinguish, especially when prediabetes overlaps with other classes.",
    decision:
      "I reviewed predictions by class on a held-out split. An aggregate score can hide cases where a model systematically misses a group.",
    limit:
      "The notebooks cover data exploration, model evaluation and CatBoost feature importance. These results are for learning about screening, with no clinical deployment.",
  },
  "my-portfolio": {
    goal: "I wanted someone reading about a project to be able to check the implementation without searching my GitHub profile.",
    decision:
      "Shared data drives the catalogue and detail routes. Updating one description carries it through to both views.",
    limit:
      "The enquiry form prepares a draft for the visitor to send. It has no message database.",
  },
  Kifuko: {
    goal: "A single balance makes it hard to tell what is already set aside. I wanted each financial goal to have a name and its own balance.",
    decision:
      "Each Pocket owns its decimal balance. Deposits and withdrawals reject nonpositive amounts. Withdrawals also reject an overdraft. PocketManager checks both pockets, available funds and destination capacity before withdrawing and depositing.",
    limit:
      "The current .NET implementation holds pockets in a case-insensitive dictionary in memory. It returns PocketOperationResult values for failures. Balances disappear when the program exits. This is a development project with no banking or payment services.",
  },
  "CommBank-Web": {
    goal: "The simulation asked me to change an existing goal tracker while keeping the client and server in agreement.",
    decision:
      "The Redux goal state and the .NET API have to agree on optional fields. I followed the request from the client to the controller and used tests to check the changes.",
    limit:
      "Forage simulation work using supplied repositories. The links show the client and server separately.",
  },
  CampusExplorer: {
    goal: "I used this teaching app to connect Android screens to changing data and device events.",
    decision:
      "A saved place has to appear consistently in a list and on a map. Firestore provides the collection, while the map handles coordinates.",
    limit:
      "Coursework covering places, map markers, weather requests and broadcast receivers.",
  },
  KnowledgeEngineering: {
    goal: "Our group explored how a trailer agent could reason about changing road conditions.",
    decision:
      "A road can be entered in either direction. The notebook normalises town pairs before updating road and traffic information.",
    limit: "A knowledge engineering exercise using a notebook model of roads.",
  },
  AndroidMenus: {
    goal: "I practised deciding which commands belong to a screen and which need a selected item.",
    decision:
      "An activity-level menu and a contextual menu receive different callbacks. Keeping their handlers separate preserves the selection context.",
    limit: "A focused Android interaction exercise.",
  },
  ComposeTutorial: {
    goal: "I used a familiar chat layout to practise composing a screen from smaller Kotlin functions.",
    decision:
      "Message data and bubble rendering are separate, so the same component can render different messages.",
    limit: "A UI exercise with no claim of a live messaging service.",
  },
  classwork: {
    goal: "I compared how different search problems change the data structures an algorithm needs.",
    decision:
      "Binary search narrows an ordered range. Dijkstra’s algorithm uses a priority queue to choose the next candidate by distance.",
    limit: "Python coursework collected as individual scripts.",
  },
  "os-lab4": {
    goal: "I explored how to make the behaviour of a systems simulation easier to inspect.",
    decision:
      "Separating simulation from plotting lets me inspect intermediate CSV data before interpreting the graphs.",
    limit: "Lab exercises in Zig and Python.",
  },
  "Python-DSA": {
    goal: "I worked through short numerical problems to revisit input handling and arithmetic.",
    decision:
      "Explicit conversion factors make it easier to find a unit error when converting days into seconds.",
    limit: "A practical refresher notebook.",
  },
  "school-finder": {
    goal: "I explored how a visitor could start with a place name and see the surrounding area on a map.",
    decision:
      "A text query needs coordinates before Leaflet can position the map. A separate search component handles location lookup.",
    limit:
      "A map and search experiment. School data coverage has not been verified.",
  },
  drinksproject: {
    goal: "I explored how branch-level stock information could sit alongside drink orders in a desktop app.",
    decision:
      "Sales queries group quantities by branch and drink so a total across all branches doesn’t hide local differences.",
    limit:
      "A Java desktop experiment with a Swing administrator view and database queries.",
  },
};
