// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-",
    title: "",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "Two lines of work, one question — what a brain is doing when there is something it is like to be it.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-news",
          title: "news",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-demos",
          title: "demos",
          description: "Talks I have given and experiments I have written, both of which run in a browser.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/demos/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-completed-the-oxford-prospects-winter-visit-jan-feb-2026-in-psychology-receiving-the-best-presentation-award-and-best-film-award",
          title: 'Completed the Oxford Prospects Winter Visit (Jan–Feb 2026) in Psychology, receiving the Best...',
          description: "",
          section: "News",},{id: "news-admitted-to-the-registered-visiting-student-programme-at-pembroke-college-oxford-for-the-2026-27-academic-year",
          title: 'Admitted to the Registered Visiting Student Programme at Pembroke College, Oxford for the...',
          description: "",
          section: "News",},{id: "news-won-the-excellent-poster-award-at-the-psychology-qiushi-honor-s-program-research-exhibition-zhejiang-university",
          title: 'Won the Excellent Poster Award at the Psychology (Qiushi Honor’s Program) Research Exhibition,...',
          description: "",
          section: "News",},{id: "news-gave-a-psychology-outreach-talk-at-hangzhou-no-2-high-school-on-how-psychology-and-brain-science-are-actually-done",
          title: 'Gave a psychology outreach talk at Hangzhou No. 2 High School on how...',
          description: "",
          section: "News",},{id: "news-organized-the-psychology-outreach-series-at-the-2050-2026-global-youth-gathering-2050-coverage",
          title: 'Organized the Psychology Outreach Series at the 2050@2026 Global Youth Gathering. 2050 coverage....',
          description: "",
          section: "News",},{id: "news-launched-consciousness-observers-co-lab-an-interdisciplinary-platform-for-consciousness-research-based-at-zhejiang-university",
          title: 'Launched Consciousness Observers (CO-LAB), an interdisciplinary platform for consciousness research based at Zhejiang...',
          description: "",
          section: "News",},{id: "news-invited-by-westlake-university-and-the-joint-academy-on-future-humanity-to-participate-in-the-future-civilization-sandbox-as-a-theme-advocate-leading-the-discussion-on-decoding-social-interaction-what-ai-can-and-cannot-replace",
          title: 'Invited by Westlake University and the Joint Academy on Future Humanity to participate...',
          description: "",
          section: "News",},{id: "news-after-nearly-six-months-of-effort-appeals-on-many-fronts-and-every-route-i-could-think-of-i-was-unable-to-secure-funding-for-the-oxford-visiting-year-and-wrote-to-the-college-to-formally-withdraw-from-the-visiting-student-programme",
          title: 'After nearly six months of effort, appeals on many fronts, and every route...',
          description: "",
          section: "News",},{id: "news-won-first-prize-at-the-mind-science-and-intelligent-future-international-summer-school-for-top-students-in-psychology-faculty-of-psychology-beijing-normal-university",
          title: 'Won First Prize at the “Mind Science and Intelligent Future” International Summer School...',
          description: "",
          section: "News",},{id: "news-volunteered-at-the-sino-european-international-conference-on-human-cognition-and-artificial-intelligence-aug-31-sep-4-2026",
          title: 'Volunteered at the Sino-European International Conference on Human Cognition and Artificial Intelligence (Aug...',
          description: "",
          section: "News",},{id: "news-gave-connecting-the-dots-an-interactive-talk-to-the-incoming-cohort-of-the-department-of-psychology-and-behavioral-sciences-at-zhejiang-university-it-covers-interdisciplinary-science-the-2050-gathering-studying-abroad-and-consciousness-research-the-date-was-also-my-20th-birthday",
          title: 'Gave Connecting the Dots, an interactive talk, to the incoming cohort of the...',
          description: "",
          section: "News",},{id: "news-gave-a-psychology-outreach-talk-at-yuqian-high-school-lin-an-hangzhou-on-mind-and-brain-science-built-an-interactive-demo-for-it-is-seeing-believing-fourteen-scenes-that-close-on-a-question-i-cannot-answer-does-a-tree-feel-pain",
          title: 'Gave a psychology outreach talk at Yuqian High School (Lin’an, Hangzhou) on mind...',
          description: "",
          section: "News",},{id: "news-selected-as-a-peer-mentor-for-the-2026-cohort-of-the-talented-youth-initiative-school-of-psychological-and-cognitive-sciences-peking-university",
          title: 'Selected as a Peer Mentor for the 2026 cohort of the Talented Youth...',
          description: "",
          section: "News",},{id: "news-gave-a-talk-at-the-2050-roundtable-the-form-and-substance-of-future-perception-hangzhou-18-september-2026-presenting-the-mind-s-eye-perception-as-construction-imagination-as-the-same-machinery-running-without-input-2050-coverage",
          title: 'Gave a talk at the 2050 roundtable The Form and Substance of Future...',
          description: "",
          section: "News",},{id: "news-admitted-to-the-college-of-arts-and-sciences-exchange-program-at-cornell-university-for-the-spring-2027-term-first-in-the-interview-ranking-and-the-first-sophomore-and-the-first-psychology-student-selected-in-the-past-three-years-during-which-the-programme-has-become-zhejiang-university-s-most-competitive-exchange",
          title: 'Admitted to the College of Arts and Sciences Exchange Program at Cornell University...',
          description: "",
          section: "News",},{id: "news-awarded-outstanding-student-academic-excellence-pacesetter-and-international-exchange-pacesetter-by-zhejiang-university",
          title: 'Awarded Outstanding Student, Academic Excellence Pacesetter, and International Exchange Pacesetter by Zhejiang University....',
          description: "",
          section: "News",},{id: "news-ran-the-5000-m-at-the-zhejiang-university-2026-sports-meet-and-finished-eighth-among-undergraduate-men",
          title: 'Ran the 5000 m at the Zhejiang University 2026 Sports Meet and finished...',
          description: "",
          section: "News",},{id: "news-launched-the-imaging-amp-amp-imagery-lab-website-it-is-the-lab-i-direct-within-the-hlab-at-zhejiang-university",
          title: 'Launched the Imaging &amp;amp;amp; Imagery Lab website. It is the lab I direct...',
          description: "",
          section: "News",},{id: "news-won-the-best-presentation-award-at-the-psychology-qiushi-honor-s-program-research-exhibition-2026-2027-autumn-winter-semester-the-award-used-to-be-given-for-a-poster-this-year-it-went-to-the-presentation",
          title: 'Won the Best Presentation Award at the Psychology (Qiushi Honor’s Program) Research Exhibition,...',
          description: "",
          section: "News",},{id: "news-presented-a-poster-at-the-2026-annual-meeting-of-the-consciousness-science-branch-chinese-society-for-cognitive-science-25-26-november-does-imagination-change-reality-judgements-a-random-three-alternative-paradigm-with-signal-detection-analysis",
          title: 'Presented a poster at the 2026 Annual Meeting of the Consciousness Science Branch,...',
          description: "",
          section: "News",},{id: "news-won-a-first-class-scholarship-in-the-top-notch-student-training-program-in-basic-disciplines-awarded-by-chu-kochen-honors-college-zhejiang-university",
          title: 'Won a First-Class Scholarship in the Top-Notch Student Training Program in Basic Disciplines,...',
          description: "",
          section: "News",},{id: "news-hosted-the-inaugural-forum-of-co-lab-the-group-i-coordinate-the-first-zhejiang-university-student-forum-on-the-science-of-consciousness-where-professor-georg-northoff-university-of-ottawa-spoke-on-consciousness-an-interdisciplinary-puzzle",
          title: 'Hosted the inaugural forum of CO-LAB, the group I coordinate: the first Zhejiang...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_WangZihao_ZJU.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%70%73%79%63%68%77%61%6E%67%7A%69%68%61%6F@%7A%6A%75.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/psychwangzihao", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
