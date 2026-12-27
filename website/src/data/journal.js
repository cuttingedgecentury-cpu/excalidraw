// SAMPLE JOURNAL CONTENT — editable placeholder articles.

export const journalCategories = [
  "Architecture",
  "Interior Design",
  "Materials",
  "Trends",
  "Project Insights",
  "Design Inspiration",
];

export const journalPosts = [
  {
    slug: "designing-for-the-omani-light",
    title: "Designing for the Omani light",
    category: "Architecture",
    date: "2025-11-18",
    readingTime: "5 min read",
    image: "/images/detail-pool.jpg",
    imageAlt:
      "Villa terrace at dusk with soft interior light spilling onto a reflecting pool",
    excerpt:
      "In Muscat the sun is not a backdrop — it is a building material. A note on orientation, depth and the value of a good overhang.",
    body: [
      "Ask anyone who has lived through a Muscat August: light is not neutral here. It arrives at an angle that can make a west-facing room unusable by four o'clock, and it leaves a courtyard warm enough to sit in until midnight. Designing in this climate means treating that movement as a structural fact.",
      "The first decision on any project is orientation, and it is usually made before a single wall is drawn. Living spaces turn north or east. Service spaces take the west. Courtyards are placed where they will be shaded in the afternoon and warm in the evening. None of this is unusual — but it is remarkable how often it is decided after the plan has been fixed by a developer's template.",
      "The second decision is depth. A deep reveal does more for comfort than most mechanical systems: it shades the glass, frames the view and gives the facade a shadow line that changes through the day. We detail overhangs at 1.2 to 1.8 metres on north and west glazing, and we test the shadow angle for June and December before committing.",
      "The third is material. Pale stone and lime plaster bounce light without glare; dark timber absorbs it and makes a room feel smaller and calmer. A room finished entirely in one or the other is rarely comfortable. The interesting rooms are the ones where both are present and the boundary between them is deliberate.",
      "Light is also a way to make a building feel larger than it is. A corridor that ends in a bright slot of daylight reads as a room with a view. A stair that catches a shaft of sun at midday becomes a place to pause. These are inexpensive moves, and they are the ones visitors remember.",
    ],
  },
  {
    slug: "the-quiet-power-of-honest-materials",
    title: "The quiet power of honest materials",
    category: "Materials",
    date: "2025-10-02",
    readingTime: "4 min read",
    image: "/images/detail-stone.jpg",
    imageAlt:
      "Travertine countertop with hand-thrown ceramic bowls in afternoon light",
    excerpt:
      "Stone, timber, plaster and metal: why we let materials be themselves, and how that decision protects a project's value over time.",
    body: [
      "There is a moment in every project when a material has to be chosen for the tenth year rather than the opening photograph. A polished marble that shows every fingerprint. A matte paint that scuffs. A timber veneer that fades unevenly in direct sun. Each is beautiful on day one.",
      "Our default is honesty: stone that looks like stone, timber that looks like timber, plaster that carries the trowel marks of the person who applied it. It is a quieter approach, and it has a practical advantage — a material that reads as itself can be repaired, patched and re-oiled. A material that imitates something else usually cannot.",
      "Travertine is a good example. Its surface is full of holes and variation, which is exactly what makes it alive. Filled and polished, it becomes a pale imitation of marble. Honed and left slightly open, it ages into something warmer and more forgiving.",
      "Timber behaves the same way. Walnut will darken; oak will lighten slightly and then settle. If you plan for that, the room improves. If you fight it with a heavy lacquer, you get a surface that fails visibly the first time it is scratched.",
      "Honest materials also make a space easier to read. When there are only three or four of them in a room, the eye rests. When there are twelve, the room becomes a showroom. Restraint is not austerity — it is what allows the one exceptional element, a single slab or a hand-glazed vessel, to actually register.",
    ],
  },
  {
    slug: "inside-the-courtyard-house",
    title: "Inside the courtyard house",
    category: "Project Insights",
    date: "2025-08-21",
    readingTime: "6 min read",
    image: "/images/detail-wood.jpg",
    imageAlt:
      "Timber-lined living room opening onto a bright terrace",
    excerpt:
      "Why the courtyard remains the most useful idea in Gulf residential design — and how we adapt it for contemporary family life.",
    body: [
      "The courtyard is not nostalgia. It is a climate device that happens to be beautiful. A protected outdoor room brings light and air into the middle of a deep plan, gives the family a private place to be outside, and creates a stack effect that pulls hot air up and out.",
      "In our residential work the courtyard usually does three jobs at once. It is the entry sequence — you arrive through shade rather than straight into a hall. It is the family's outdoor room, used at night when the terrace is too exposed. And it is the light source for the rooms that would otherwise face a boundary wall.",
      "The adaptation for contemporary life is mostly about size and connection. A courtyard of 25 to 40 square metres works; much larger and it becomes a garden that nobody uses. We keep one side fully glazed so the living room reads through it, and we detail the paving to match the interior floor so the threshold disappears.",
      "The mistake we see most often is treating the courtyard as decoration — a planted lightwell with no door onto it. If you cannot walk out with a cup of tea, it is not a room. It is a hole in the plan.",
      "Done properly, the courtyard also solves the privacy problem that comes with dense plots. The house can open inward completely while presenting a calm, closed face to the street. That inversion — closed outside, open inside — is one of the most generous things a house can do for its occupants.",
    ],
  },
  {
    slug: "what-design-build-actually-changes",
    title: "What design-build actually changes",
    category: "Trends",
    date: "2025-06-09",
    readingTime: "5 min read",
    image: "/images/detail-marble.jpg",
    imageAlt:
      "Marble and walnut kitchen with a deep stone counter and open shelving",
    excerpt:
      "Design-build is often sold as a procurement shortcut. The real benefit is something else: the drawing survives contact with the site.",
    body: [
      "Most projects do not fail at concept stage. They fail in the gap between a beautiful set of drawings and the room that gets built — a substitution here, a simplified detail there, a lighting scheme value-engineered into flatness.",
      "Design-build closes that gap by making one team responsible for both the intent and the execution. It is not a guarantee of quality, but it removes the most common excuse for losing it.",
      "The practical difference shows up in three places. First, details are drawn with the trades who will build them in the room, so a junction is resolved on paper rather than improvised on site. Second, materials are selected with lead times and budgets known, which reduces late substitutions. Third, the designer is on site at the moments that matter — first-fix, stone setting-out, joinery installation — rather than visiting after the fact.",
      "There is a cost discipline to it as well. When the same team owns design and construction, value engineering happens early, in the design, where it can be absorbed without visible loss. In a traditional arrangement it tends to happen late, in the contract, where it usually shows.",
      "None of this replaces a good contractor or a rigorous consultant. It simply puts the design intent inside the delivery team instead of across a table from it.",
    ],
  },
];

export const getPost = (slug) => journalPosts.find((p) => p.slug === slug);

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
