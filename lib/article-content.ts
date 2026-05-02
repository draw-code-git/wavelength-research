export type ArticleBlock =
  | {
      type: "paragraph" | "quote" | "callout";
      content: string;
    }
  | {
      type: "unordered-list" | "ordered-list";
      items: string[];
    };

export type ArticleSection = {
  id: string;
  title: string;
  subtitle?: string;
  blocks: ArticleBlock[];
};

export type ArticleDocument = {
  title: string;
  subtitle: string;
  author: string;
  date: string;
  sections: ArticleSection[];
};

export const article: ArticleDocument = {
  title: "Hey Wavelength",
  subtitle: "Market research and growth ideas for Wavelength in Delhi.",
  author: "Anonymous note",
  date: "Undated",
  sections: [
    {
      id: "opening-note",
      title: "Opening Note",
      blocks: [
        {
          type: "quote",
          content:
            "The first time I came across wavelength was when I was fresh into college. I had an idea for a dating app like this and wanted to see who’s building in this space. Since then I’ve been following wavelength on and off (and a lot more since you announced the app launch).I really love what you people are building at wavelength and have a few ideas",
        },
        
      ],
    },
    {
      id: "market-research",
      title: "Market Research",
      blocks: [
        {
          type: "paragraph",
          content:
            "Dating apps work iff there’s a big enough female user base. As long as there’s females on it there will be dudes on it.",
        },
        {
          type: "paragraph",
          content:
            "So I picked up my phone and called around 15 girls, including college friends and girls that I went out with, and actually got some really good insights.",
        },
      ],
    },
    {
      id: "findings",
      title: "What I Found",
      blocks: [
        {
          type: "paragraph",
          content: "There’s two types of girls in Delhi:",
        },
        {
          type: "ordered-list",
          items: [
            "The ones who’ve used dating apps, or used to use them.",
            "The ones who haven’t used dating apps.",
          ],
        },
        {
          type: "paragraph",
          content:
            "Both categories mostly agree on the fact that they’d prefer wavelength over swipe-based superficial apps.",
        },
        {
          type: "paragraph",
          content:
            "The first category is mostly open to trying out wavelength. The second category is mostly against dating apps in general, and wavelength to them at the end of the day is just another dating app.",
        },
      ],
    },
    {
      id: "problem",
      title: "The Problem",
      blocks: [
        {
          type: "callout",
          content: "Most girls are anti-dating apps ideologically.",
        },
        {
          type: "paragraph",
          content: "It’s not about the “good app” and the “bad app” for them.",
        },
        {
          type: "paragraph",
          content:
            "The words “dating app” are a strong no-no for many college girls that want to date seriously.",
        },
      ],
    },
    {
      id: "suggestions",
      title: "Some Suggestions",
      blocks: [
        {
          type: "paragraph",
          content: "Lighter formats preferred over 1v1:",
        },
        {
          type: "unordered-list",
          items: [
            "Group meet-ups of 10 people based on vibe/interest → “feels lighter and safer”.",
          ],
        },
        {
          type: "paragraph",
          content: "Shorter/no-call option:",
        },
        {
          type: "unordered-list",
          items: [
            "Pull context from ChatGPT history (if user consents) → 5-min call max or skip call entirely.",
          ],
        },
        {
          type: "paragraph",
          content: "Post-match transparency:",
        },
        {
          type: "unordered-list",
          items: [
            "“Some bot I can speak to about my match” before deciding to talk.",
            "Some also wanna know how many girls the guy is talking to lol (IDK if we’ll be able to answer that accurately)",
          ],
        },
        {
          type: "paragraph",
          content: "Continuous updating:",
        },
        {
          type: "unordered-list",
          items: [
            "App should auto-adjust for mood swings (“I agree today, change mind tomorrow”).",
          ],
        },
      ],
    },
    {
      id: "bold-idea",
      title: "The Bold Idea",
      blocks: [
        {
          type: "quote",
          content:
            "If we need to target the second category, we need to stop calling it a “dating app” and market it as “vibe meetups” or “interest-based group connections”.",
        },
        {
          type: "paragraph",
          content:
            "The word “dating” triggers instant rejection in this demographic, and this demographic is very huge.",
        },
      ],
    },
    {
      id: "delhi",
      title: "How Wavelength Can Come to Delhi",
      blocks: [
        {
          type: "paragraph",
          content:
            "DU is a goldmine. We have high female density, and there’s more females than males in DU.",
        },
        {
          type: "unordered-list",
          items: [
            "Sponsor college events. One-on-one dates are a lot of pressure for some, but every college student loves a good time.",
            "Work with college influencers. The popular students in each college can help spread the word, especially those with a good Instagram following.",
            "Focus on female influencers who talk a lot on camera, especially the ones who give out opinions and people listen.",
            "Make viral content. Go to Connaught Place and shoot content around matching people based on something specific, like their favorite street food, and record the interaction.",
          ],
        },
      ],
    },
    {
      id: "closing",
      title: "Closing Thought",
      blocks: [
        {
          type: "paragraph",
          content:
            "I’ve also followed everything you’ve done in Bangalore to market, from putting up QR codes to your collab with Swish.",
        },
        {
          type: "paragraph",
          content:
            "Since you have the data for those experiments now, we can repeat whatever worked there in Delhi as well.",
        },
      ],
    },
  ],
};
