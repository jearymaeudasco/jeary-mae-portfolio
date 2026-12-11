/* ==========================================================================
   SITE SETTINGS — edit this file to update details used on EVERY page
   (header, mobile menu and footer).
   --------------------------------------------------------------------------
   - Leave a value as "" (empty) to keep showing its placeholder.
   - To rename a page in the menu, change its "label".
   - To reorder the menu, move the lines up or down.
   ========================================================================== */

window.SITE = {
  name: "Jeary Mae Udasco",
  monogram: "J",
  program: "BSBA Marketing Management",
  school: "Opol Community College",

  // Placeholder: one short line about you, shown in the footer
  footerBlurb: "",

  // Placeholder: your contact details
  email: "",
  location: "",

  // Placeholder: add the full link for each profile (e.g. "https://www.linkedin.com/in/your-name")
  // Delete any line you don't need, or add new ones in the same format.
  socials: [
    { label: "LinkedIn", url: "" },
    { label: "Facebook", url: "" },
    { label: "Instagram", url: "" }
  ],

  // The nine pages in the navigation (order follows the portfolio requirements)
  nav: [
    { label: "Home", href: "index.html", id: "home" },
    { label: "About Me", href: "about.html", id: "about" },
    { label: "Education", href: "education.html", id: "education" },
    { label: "My Skills", href: "skills.html", id: "skills" },
    { label: "My Experiences", href: "experiences.html", id: "experiences" },
    { label: "My Achievements", href: "achievements.html", id: "achievements" },
    { label: "My Hobbies", href: "hobbies.html", id: "hobbies" },
    { label: "My Goals", href: "goals.html", id: "goals" },
    { label: "Community Engagement", href: "community.html", id: "community" }
  ]
};
