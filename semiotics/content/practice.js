/* Extra practice: three question types from the sample paper, each 20 marks.
   Markup: [[termKey|text]] links a concept to its exhibit; **bold** for emphasis.
   Block types: {h}, {p}, {pts:[...]} (numbered, the count carries on through a case), {box:'exam'|'eg'|'note', t?, p}, {table:{head,rows}} */
window.SEM_PRACTICE = {
  /* ------------------------------------------------------------------ */
  guide: {
    title: 'How to score 20 on each question',
    blocks: [
      { p: 'Each analysis question is worth 20 marks, so treat it like a short essay with a skeleton. With three of them, budget about 35 to 40 minutes each and keep 10 minutes for the MCQs. Here is what examiners look for, and the order to write it in.' },
      { h: 'Question type 1: decode an image with Barthes' },
      { table: { head: ['Part', 'What to write', 'Rough share'], rows: [
        ['Frame (2–3 lines)', 'What the image is, when and where it comes from, and which tool you will use: Barthes’ three messages, then myth. If there are two images, say whether you will read them synchronically or diachronically.', '1 mark'],
        ['Non-coded iconic message', 'Six to eight plain observations: who, what, where, pose, colour, objects, composition. No meanings yet.', '3–4 marks'],
        ['Linguistic message', 'Every word on the image, its typeface and its job: anchorage or relay. If there are no words, say so and explain what that does.', '3 marks'],
        ['Coded iconic message', 'Eight to ten signs, each with the code that lets you read it: religious, national, gender, class, colonial, commercial. Classify two or three with Peirce.', '5–6 marks'],
        ['Myths', 'Two or three myths in bold, each with what it makes feel natural and who it leaves out. Answer exactly the myths the question names.', '4 marks'],
        ['Audience and conclusion', 'Two or three readers who would read it differently (Hall), then one sentence that holds the whole argument.', '2–3 marks']
      ] } },
      { box: 'exam', p: 'Aim for **at least 20 numbered pointers** spread across the three messages before you reach the myths. Number them in the paper too: it shows the examiner your coverage at a glance.' },
      { h: 'Question type 2: a Lawes macrotrend and two brands' },
      { ol: [
        'Define the macrotrend in your own words and say where it comes from (Lawes; for Death of the Author, Barthes 1967). Two or three lines.',
        'Say what a sign on this branch looks like, so the examiner knows what you are hunting for.',
        'Brand 1: name it, describe the specific signs (product, pack, words, visuals, behaviour), decode them, then name the old code and the new code.',
        'Brand 2: pick one from a different category or touchpoint (one product, one communication) to show range. Same structure.',
        'Other twigs: four to six quick examples, then cluster them into one sentence that names the branch.',
        'Code status: what is lapsing, what is emergent, what is close to dominant, with evidence.',
        'Future shape: two or three directions, one tension or counter-trend, and what evidence would confirm or weaken it.',
        'One-line conclusion.'
      ] },
      { h: 'Question type 3: semiotic analysis of an ad with the checklist' },
      { p: 'Use the ten lenses from the sample paper as bold paragraph openers, in order, so the examiner can tick them off. Then add the tools that make an answer stand out: Barthes’ three messages, Peirce, studium and punctum for stills, diegetic sound and editing for films, a semiotic square for positioning, and the myth. End with audiences and a verdict.' },
      { box: 'note', t: 'Words that earn marks', p: 'signifier, signified, denotes, connotes, code, anchorage, relay, polysemic, index, icon, symbol, binary opposition, syntagm, paradigm, naturalised, myth, preferred reading, dominant, emergent, lapsing, diachronic, synchronic. Use each one only where it actually fits.' }
    ]
  },

  /* ------------------------------------------------------------------ */
  images: [
    {
      id: 'lakshmi', title: 'Lakshmi, Ravi Varma Press (1894)',
      img: 'https://iiif.wellcomecollection.org/image/V0045127/full/800%2C/0/default.jpg',
      credit: 'Lakshmi on her lotus in the water with elephant. Chromolithograph after Raja Ravi Varma. Wellcome Collection, public domain.',
      link: 'https://wellcomecollection.org/works/bfv49xdn',
      q: 'This chromolithograph of the goddess Lakshmi was printed by the Ravi Varma Press from 1894 and hung in lakhs of Indian homes. Do a semiotic analysis using Barthes’ three messages. What myths of femininity, prosperity and Indian identity does it produce and naturalise?',
      blocks: [
        { h: 'Frame' },
        { p: 'This is not a painting in a palace; it is a mass-printed picture made for ordinary homes. That fact matters, because a goddess who could once be seen only in a temple now hangs beside the family calendar. I read it with Barthes’ [[three-messages|three messages]], then move from [[connotation|connotation]] to [[myth|myth]]. Ravi Varma painted the original in oils and his press turned it into a cheap chromolithograph, so I also keep the moment in mind: the 1890s, when Indian printing was building a shared, national way of seeing gods.' },
        { h: 'Non-coded iconic message: what anyone can see' },
        { pts: [
          'A young woman stands upright, facing us, on a large pink lotus that floats on water.',
          'She has four arms: the upper two hold lotus flowers, the lower two are held open towards the viewer.',
          'Her lower right hand is raised, palm out; her lower left hand points down, palm open.',
          'She wears a pink sari with a gold border, draped over one shoulder, and a tight blouse.',
          'She is covered in gold jewellery: crown, necklaces, armlets, bangles, waistband, anklets.',
          'Her skin is fair, her face calm and slightly smiling; her eyes look straight out at us.',
          'A white elephant in the water lifts a garland towards her with its trunk.',
          'Swans and cygnets float in the water around the lotus.',
          'Behind her is a soft, wooded landscape with hills, painted in a European, naturalistic style with depth and light.',
          'She is centred, larger than everything else, and lit from the front, so she fills the frame.'
        ] },
        { h: 'Linguistic message: what the words do' },
        { pts: [
          'The print carries her name as lettering, including in Devanagari script. The name [[anchorage|anchors]] the image: without it, a viewer could read a queen or a beautiful woman; with it, she is the goddess of wealth.',
          'The press name and registration number appear on the print. These words do a commercial job: they mark it as a branded, registered product that can be bought again.',
          'Using Devanagari as well as roman letters speaks to two audiences at once: devotees who read Indian scripts and an English-educated urban buyer. The language itself places the image between tradition and modern print capitalism.',
          'The words are small and kept to the edges. The image is expected to speak for itself, which tells us the iconography was already widely known: the code was shared before the text arrived.'
        ] },
        { h: 'Coded iconic message: what the signs connote' },
        { pts: [
          'The lotus connotes purity and beauty rising untouched from muddy water. Standing on it, she is shown above worldly dirt.',
          'The four arms follow the code of Hindu iconography: extra arms signal divine power. This is a [[symbol|symbol]]; you need the religious code to read it.',
          'The lower hands make the abhaya (fear not) and varada (boon-giving) gestures. To a believer, they say: “You are protected, and I give.” The goddess is defined by giving.',
          'The white elephant with a garland borrows the Gajalakshmi tradition and connotes royalty, rain and abundance: an elephant is a king’s animal and a sign of fertile land.',
          'Swans and cygnets connote grace and fertility. The little family of birds quietly links prosperity with motherhood and children.',
          'Gold jewellery is an [[index|index]] of wealth (it is wealth itself) and a symbol of auspiciousness and married status in many Indian communities.',
          'The pink sari with a single pallu over the shoulder connotes modest, respectable womanhood. Art historians note that this drape became the standard way to wear a sari partly because of prints like this one, so the image did not just reflect dress, it shaped it.',
          'Fair skin and soft, idealised features follow a beauty code that links fairness with refinement and divinity.',
          'The naturalistic European-style background and lighting connote modernity and “realism”. A goddess painted with academic perspective looks like a real woman in a real place, which makes the divine feel close and believable.',
          'The direct gaze and frontal pose borrow from darshan, the act of seeing and being seen by the deity. The print invites worship at home, not just admiration.',
          'In Peirce’s terms, the figure is an [[icon|icon]] (it looks like a woman), but almost everything she holds or wears works as a [[symbol|symbol]], read through learned religious and cultural codes.'
        ] },
        { h: 'Myths that are produced and naturalised' },
        { p: '**Myth 1: prosperity is a gift, and it arrives through devotion.** Wealth appears as something a goddess hands down to those who worship her properly, not as something produced by labour, land or trade. Once this feels natural, being rich can look like a sign of virtue, and being poor like a lack of devotion.' },
        { p: '**Myth 2: the ideal woman gives.** Lakshmi is graceful, adorned, fair, modest and generous. Repeated in lakhs of homes, this becomes the template for the good woman: the bringer of fortune into the household. Popular sayings that call a bride or a daughter “ghar ki Lakshmi” show how naturally this image travels from goddess to real women. The myth honours women while tying their value to beauty, chastity and what they bring to the family.' },
        { p: '**Myth 3: there is one Indian way to look and dress.** A single, pan-Indian style of goddess, sari and beauty, printed and sold across regions, made one upper-caste, Hindu, north-and-west-Indian aesthetic feel like simply “Indian”. Regional, caste and religious differences fade from view. This visual standardisation fed directly into the later image of the nation as a goddess, Bharat Mata.' },
        { p: '**Myth 4: faith and the market fit naturally together.** The image is sacred and also a branded commodity with a registration number. The print makes it feel normal that devotion can be bought, framed and mass-produced, a link that later calendar art, packaging and festival advertising rely on.' },
        { h: 'Who would read it differently' },
        { p: 'A devout buyer in 1894 sees a deity to worship at home. A nationalist sees proof that Indian artists can match European painting. A Dalit or Muslim viewer might see a vision of India that does not include them. A feminist reader today might see how adoration and control go together. Following Hall’s [[active-audience|active audience]], the print offers a preferred reading of devotion, but its meaning is completed by who is looking.' },
        { h: 'Conclusion' },
        { p: 'Through its three messages, the print turns a religious figure into a household image and a template for Indian womanhood. Its myths make prosperity, feminine virtue and a single “Indian” look seem natural, which is exactly why it was so commercially and politically powerful.' }
      ]
    },
    {
      id: 'wecandoit', title: '“We Can Do It!”, J. Howard Miller (1943)',
      img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/We_Can_Do_It%21_NARA_535413_-_Restoration_2.jpg/640px-We_Can_Do_It%21_NARA_535413_-_Restoration_2.jpg',
      credit: '“We Can Do It!”, J. Howard Miller for Westinghouse, 1943. US National Archives, public domain.',
      link: 'https://www.archives.gov/research/still-pictures/highlights/we-can-do-it',
      q: 'This poster was made in 1943 for a US factory during the Second World War and became a feminist icon in the 1980s. Analyse it using Barthes’ three messages. What myths of the nation and of femininity does it produce, and how has its meaning changed over time?',
      blocks: [
        { h: 'Frame' },
        { p: 'Today, this poster is printed on mugs and T-shirts as a symbol of women’s empowerment. In 1943, it hung inside Westinghouse factories for about two weeks to keep workers productive. That gap is the heart of the analysis: the same signifiers, read through different codes, produce different signifieds. I use Barthes’ [[three-messages|three messages]] and then read it [[diachronic|diachronically]].' },
        { h: 'Non-coded iconic message' },
        { pts: [
          'A young woman is shown from the waist up, turned slightly to the side, facing the viewer.',
          'She raises her right arm and bends it at the elbow to flex her bicep, fist clenched.',
          'With her left hand, she grips or rolls up the sleeve of her right arm.',
          'She wears a blue collared work shirt buttoned to the neck.',
          'Her hair is tied up under a red bandana with white polka dots.',
          'She wears lipstick, defined eyebrows, mascara and nail polish.',
          'A small badge is pinned on her collar.',
          'The background is a flat, bright yellow; above her head is a blue speech-bubble shape with white text.',
          'Her expression is steady and determined, eyes meeting the viewer.',
          'The style is flat, bold commercial illustration with clean outlines and no background detail.'
        ] },
        { h: 'Linguistic message' },
        { pts: [
          '“We Can Do It!” sits in a speech bubble, so the words are hers. The bubble borrows from comics, which makes the message feel spoken, informal and popular.',
          'The pronoun “We” is the key word. In 1943, “we” meant the company’s workforce, management and workers together. Later readers heard “we women”. The word is [[polysemy|polysemic]], and that openness is why the poster could be re-coded.',
          '“It” is never named. The text does not say what can be done: build planes, win the war, or break gender barriers. Leaving the object empty lets every era fill it in.',
          'The exclamation mark adds urgency and enthusiasm.',
          'The small print (the War Production Co-ordinating Committee and posting dates) [[anchorage|anchors]] the poster in its original setting: an internal morale notice inside a factory, not a public feminist statement.',
          'The words and image work by [[relay|relay]]: the flexed arm shows strength, the words claim capability, and only together do they make a full message.'
        ] },
        { h: 'Coded iconic message' },
        { pts: [
          'The flexed bicep is a code borrowed from masculine imagery of strength and labour. Placing it on a woman’s body is the poster’s most striking move.',
          'The rolled-up sleeve connotes readiness for hard, physical work.',
          'The blue work shirt connotes the factory floor and the working class (blue-collar).',
          'The bandana is practical (it keeps hair out of machines) but its red polka dots add a feminine, decorative touch.',
          'Lipstick, mascara and groomed eyebrows reassure viewers that she stays feminine while doing “men’s work”. Strength is allowed, as long as glamour remains.',
          'The badge is an [[index|index]] of employment: she belongs to a company, so her effort is organised and loyal, not independent.',
          'Red, white and blue on the figure echo the US flag, quietly coding her labour as patriotism.',
          'The yellow background connotes optimism and energy and makes the figure pop, as in commercial advertising.',
          'Her direct gaze and side-on pose read as confidence, but the cropping cuts off the factory, the machines and the other workers. We see an individual, not a workforce.',
          'In Peirce’s terms, she is an [[icon|icon]] of a woman worker; the flexed arm has become a [[symbol|symbol]] of female empowerment, through decades of reuse.'
        ] },
        { h: 'Myths of the nation' },
        { p: '**Myth 1: in a crisis, everyone pulls together, and the factory is a front line.** The poster makes industrial labour feel like national duty. Questions about wages, unions or conditions disappear behind patriotism. Historians note the poster was meant to keep production up, not to recruit women, which fits a company that wanted loyal, productive workers.' },
        { p: '**Myth 2: national strength is individual grit.** One confident figure stands for millions of workers. The nation looks like a determined individual who can do anything with effort.' },
        { h: 'Myths of femininity' },
        { p: '**Myth 3: a woman can be strong, but she must still look feminine.** The make-up and polka dots naturalise the idea that women’s work in “male” jobs is acceptable only if femininity is visibly kept intact.' },
        { p: '**Myth 4: women’s place in industry is temporary.** In 1943, the image belonged to the war; when men returned, many women were pushed out of factory jobs. The poster’s strength was presented as an emergency measure, not a permanent right.' },
        { h: 'How the meaning changed (diachronic reading)' },
        { p: 'The poster was little seen during the war. It was rediscovered in the early 1980s and re-read through feminist codes. The same signifiers (the arm, the gaze, “We Can Do It!”) now signify women’s collective power and equality. This is Hall’s point that meaning is not fixed in the image: like “Black is Beautiful”, the sign was re-coded by a new movement. It is also a case of [[death-author|the death of the author]]: Westinghouse’s intention no longer controls what the poster means.' },
        { h: 'Who reads it how' },
        { p: 'A 1943 factory worker might read a reminder from management to keep working. A 1980s feminist reads a call to equality. A brand using it today might read it as ready-made “empowerment” imagery, which critics see as commodifying feminism. A woman who worked in those factories might feel her real labour has been reduced to a pin-up.' },
        { h: 'Conclusion' },
        { p: 'The poster works because its signs are open: an unnamed “it”, a flexible “we” and a gesture of strength. In 1943, those signs naturalised patriotic, temporary and glamorous female labour; today, the same signs carry a myth of timeless female empowerment. The image shows clearly that meaning is made by codes and audiences, not by the picture alone.' }
      ]
    },
    {
      id: 'pears', title: 'Pears’ Soap, “The White Man’s Burden” (1899)',
      img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/1890sc_Pears_Soap_Ad.jpg/640px-1890sc_Pears_Soap_Ad.jpg',
      credit: 'Pears’ Soap advertisement, 1899. Public domain, via Wikimedia Commons.',
      link: 'https://www.wisconsinhistory.org/Records/Image/IM32305',
      q: 'This 1899 advertisement for Pears’ Soap appeared in American magazines. Do a semiotic analysis starting with Barthes’ three messages. What myths of empire, race and civilisation does it produce and naturalise?',
      blocks: [
        { box: 'note', p: 'This ad is openly racist. It is a standard case in semiotics and colonial studies precisely because it shows, very plainly, how a myth makes domination look like kindness. In the exam, analyse it critically and name the racism directly.' },
        { h: 'Frame' },
        { p: 'Barthes’ own famous example of myth was a magazine cover in which a Black soldier salutes the French flag, making empire look loyal and natural. This ad does the same work for soap. I read it through the [[three-messages|three messages]] and then name the myths.' },
        { h: 'Non-coded iconic message' },
        { pts: [
          'In the centre, an elderly white man in a naval officer’s uniform washes his hands at a washbasin.',
          'The setting is a ship’s cabin: he is at sea, far from home.',
          'He looks down at his hands and the bar of soap, calm and absorbed.',
          'Smaller scenes frame the central picture, like the border of a commemorative print.',
          'In one corner, a white man hands a bar of soap to a kneeling Black man who wears only a loincloth.',
          'A large block of text runs below the image, framed like an official notice.',
          'The drawing is a detailed black-and-white engraving, the style of serious magazine illustration of the time.'
        ] },
        { h: 'Linguistic message' },
        { p: 'The text reads: “The first step towards lightening The White Man’s Burden is through teaching the virtues of cleanliness. Pears’ Soap is a potent factor in brightening the dark corners of the earth as civilization advances, while amongst the cultured of all nations it holds the highest place – it is the ideal toilet soap.”' },
        { pts: [
          '“The White Man’s Burden” is borrowed directly from Rudyard Kipling’s poem of the same year, which urged the United States to colonise the Philippines. The ad [[anchorage|anchors]] soap to a live political argument for empire.',
          '“Lightening” is a deliberate pun: it means making the burden lighter and making skin lighter. The word links cleanliness with whiteness.',
          '“Brightening the dark corners of the earth” repeats the light/dark code: the colonised world is dark and dirty; Europe brings light.',
          '“Teaching the virtues of cleanliness” casts colonised people as children who must be taught, and colonisers as teachers.',
          '“As civilization advances” treats empire as natural progress, like the weather, rather than as conquest.',
          '“Amongst the cultured of all nations it holds the highest place” switches to the buyer: by using Pears, you join the cultured class. The product sits at the top of a hierarchy of nations and people.',
          'The text and image work by [[relay|relay]]: the image shows a civilised man washing and a “native” receiving soap; the words explain this as a moral mission.'
        ] },
        { h: 'Coded iconic message' },
        { pts: [
          'The naval uniform connotes the British and American navies, the main instrument of empire. Authority and conquest are presented in a calm, domestic moment.',
          'The elderly officer connotes wisdom and respectability, like a kindly father.',
          'Washing his hands connotes moral purity: a clean man with clean hands. It also hides violence; no weapons appear.',
          'The kneeling Black man is coded as grateful, childlike and submissive. Kneeling is a sign of worship or supplication.',
          'His near-nakedness is set against the officer’s full uniform. In this binary, clothing means civilisation and the body means savagery.',
          'The ship setting connotes reach and trade: soap travels the same sea routes as empire.',
          'White and black, light and dark, clean and dirty are lined up as one chain of [[binary|binary oppositions]], each pair reinforcing the others.',
          'The engraving style connotes journalism and truth, making a racist fantasy look like a factual report.',
          'In Peirce’s terms, the soap is an [[index|index]] of cleanliness, but here it is pushed into being a [[symbol|symbol]] of civilisation itself.'
        ] },
        { h: 'Myths produced and naturalised' },
        { p: '**Myth 1: empire is a moral duty, not conquest.** By calling colonial rule a “burden”, the ad makes domination feel like self-sacrifice. The violence, extraction and profit of empire vanish.' },
        { p: '**Myth 2: whiteness equals cleanliness, light and civilisation.** The chain white–clean–light–civilised versus black–dirty–dark–savage is presented as common sense. This is racism naturalised through an everyday product.' },
        { p: '**Myth 3: consumption is civilisation.** Buying the right soap becomes proof of culture, and exporting it becomes progress. Commerce is made to look like charity.' },
        { p: 'Who benefits? The empire, which gets a friendly face, and Pears, which sells soap to readers who want to feel cultured. Who is erased? The colonised people, who appear only as silent receivers.' },
        { h: 'Audience and today' },
        { p: 'An 1899 middle-class reader would likely take the preferred reading: a respectable product with a noble mission. A colonised reader would read humiliation. Today, almost every reader takes an oppositional reading, which shows Hall’s point that codes change. Yet the myth still survives in skin-lightening advertising, where “fair” is still coded as clean, successful and desirable. That link makes a strong final point in an Indian exam.' },
        { h: 'Conclusion' },
        { p: 'The ad turns soap into a symbol of empire and empire into an act of kindness. Its words, images and binary oppositions make racial hierarchy look as natural and harmless as washing your hands. That is Barthes’ myth at its clearest.' }
      ]
    }
  ],

  /* ------------------------------------------------------------------ */
  trends: [
    {
      id: 'visual', name: 'Visual and accelerating culture', key: 'visual-culture',
      what: 'Communication is moving from words to images, and everything is getting faster: delivery, content, news, attention. A sign on this branch replaces explanation with a picture, an icon or a number, and promises speed.',
      spot: ['timers and countdowns', 'emojis and memes in place of copy', 'vertical short video', 'one-tap ordering', 'brands that talk in screenshots'],
      brands: [
        { name: 'Blinkit and Zepto: 10-minute delivery', decode: 'The core sign is a number on a timer: “10 minutes”. It denotes a delivery time and connotes that waiting is a failure. The app’s design is almost all images: product tiles, banners and an animated rider on a map. The old code of grocery shopping (a trip, a list, bargaining) is lapsing; the new code treats a need as something to be met instantly. Speed itself has become the brand promise.' },
        { name: 'Zomato push notifications and billboards', decode: 'Zomato writes in tiny, meme-ready lines that read like a friend texting you, often playing on a cricket match or a festival. Each message is built to be screenshotted and shared. The sign is the joke-sized text: brand voice compressed to fit a lock screen and travel at the speed of a group chat.' },
        { name: 'Domino’s emoji ordering', decode: 'In 2015, Domino’s in the US let registered customers order their usual pizza by tweeting a single pizza emoji. A picture-sign replaced a whole conversation. It is a pure example of the trend: the icon becomes the order, and the transaction takes one second.' },
        { name: 'Duolingo’s owl on TikTok', decode: 'Duolingo’s social accounts turned its green owl mascot into a chaotic meme character reacting to trends within hours. The brand speaks in short vertical video, borrows trending sounds and expects viewers to know the meme. The visual code is fast, ironic and disposable, and the speed of reacting is the point.' }
      ]
    },
    {
      id: 'individual', name: 'Individualism and relativism', key: 'individualism',
      what: 'The self becomes the centre of choice, and there is less belief in one correct way to live, look or love. Signs on this branch personalise, customise and say “your way”.',
      spot: ['your name on the product', 'customisation tools', '“made for you” algorithms', 'many body types, families and lifestyles shown as equally valid'],
      brands: [
        { name: 'Nike By You', decode: 'Customers design their own shoe: colours, materials, even text on the tongue. The sign is the blank shoe waiting to be filled. The old code (Nike designs, you choose a size) is lapsing; the new code says the product is an expression of you. Each pair is literally one of a kind.' },
        { name: 'Spotify: “Made for you” playlists', decode: 'Discover Weekly and Daily Mixes are built for one listener. The linguistic sign “made for you” and your name on the playlist tell you that taste is personal, not ranked by a chart. Relativism shows in the absence of judgement: no genre is better, only more “you”.' },
        { name: 'Starbucks: your name on the cup', decode: 'The barista writes your name and your exact customised order on the cup. A mass-produced drink becomes a personal object, a sign of “my drink, my way”. Even misspelt names became shareable content, which shows how strongly the self is attached to the cup.' },
        { name: 'Bumble: “make the first move”', decode: 'In heterosexual matches, the app lets only women send the first message. It challenges an old code of courtship and says there is no fixed script for how relationships should start. The relativist sign is the rule-change itself: choose your own way to meet people.' }
      ]
    },
    {
      id: 'postmodern', name: 'Postmodernism', key: 'postmodernism',
      what: 'Mixing, remixing, irony and borrowing from other styles and eras. High and low culture blur, ads joke about being ads, and brands copy and parody themselves and others.',
      spot: ['parody of an old ad genre', 'a serious person playing against type', 'luxury borrowing cheap or everyday objects', 'brands quoting memes', 'retro packaging with a wink'],
      brands: [
        { name: 'Old Spice: “The Man Your Man Could Smell Like” (2010)', decode: 'A single shot slides impossibly from a bathroom to a boat to a horse. It parodies the macho codes of men’s grooming ads while still using them. The irony lets the brand sell masculinity and laugh at it at the same time, a textbook postmodern move.' },
        { name: 'CRED: Rahul Dravid as “Indiranagar ka gunda” (2021)', decode: 'India’s calmest cricketer screams at traffic and smashes car mirrors. The ad works by commutation: swap in the least likely person for an angry outburst and the surprise becomes the message. It borrows Bollywood action codes and plays them against Dravid’s public image, a pastiche built on what the audience already knows.' },
        { name: 'Gucci: #TFWGucci (2017)', decode: 'Gucci commissioned artists to make memes around its watches. A luxury house adopted the lowest, fastest internet format. Mixing high fashion with meme culture blurs the line between elite and popular taste, which is a defining postmodern sign.' },
        { name: 'Balenciaga’s Arena tote and IKEA’s reply (2017)', decode: 'Balenciaga sold an expensive leather bag that looked like IKEA’s cheap blue Frakta shopping bag. IKEA answered with an ad on how to identify a genuine Frakta. Luxury copied the everyday, and the everyday brand parodied luxury back: meaning came from the knowing reference, not the object.' }
      ]
    },
    {
      id: 'real', name: 'The “return of the real”', key: 'return-real',
      what: 'A reaction against the polished and the fake. People look for what feels authentic, honest, imperfect, handmade or unfiltered. Signs on this branch show real people, real flaws, real origins and plain talk.',
      spot: ['unretouched bodies', 'handwritten or crafted packaging', 'brands admitting a downside', 'no-filter photos', 'origin and maker stories'],
      brands: [
        { name: 'Dove: Campaign for Real Beauty (2004 onwards)', decode: 'Dove replaced models with women of different ages, sizes and skin tones. The sign is the unretouched body. The old code (beauty means a narrow, perfected ideal) is challenged by a new one: real is beautiful. Critics point out that Dove’s parent company sold other products built on the old ideal, which is a useful tension to mention.' },
        { name: 'Patagonia: “Don’t Buy This Jacket” (2011)', decode: 'On Black Friday, Patagonia ran a newspaper ad telling people not to buy its jacket and listing its environmental cost. The linguistic sign is a brand arguing against its own sale. Honesty about harm becomes the proof of authenticity, and the brand gains trust by refusing the usual sales code.' },
        { name: 'Paper Boat (Hector Beverages)', decode: 'Drinks like aam panna and kokum come in pouches with illustrations and short nostalgic stories, under the line “Drinks and Memories”. The signs are childhood flavours and a hand-drawn look. They code the product as homemade and rooted, against the glossy, global look of colas.' },
        { name: 'BeReal (popular from 2022)', decode: 'The app asks everyone to post at the same random moment, with no filters, using both cameras at once. Its whole design is a sign against curation: a messy desk is the point. It shows the branch most clearly: realness itself became a product feature.' }
      ]
    },
    {
      id: 'author', name: 'Death of the author', key: 'death-author',
      what: 'From Barthes’ 1967 essay: meaning is made by readers, not fixed by writers. As a macrotrend, authority moves from brands and experts to users, who design, review, remix and spread meaning. Signs on this branch hand the pen to the audience.',
      spot: ['user-designed products', 'campaigns built from customers’ content', 'votes and reviews deciding outcomes', 'audiences choosing the story', 'remix and fan culture'],
      brands: [
        { name: 'Lay’s: “Do Us a Flavor”', decode: 'Lay’s invited customers to invent new chip flavours, put finalists on shelves and let the public vote, with a large cash prize for the winner. The sign is the customer’s name and idea on the pack. The old code (the company’s food scientists decide) gives way to the crowd as creator and judge.' },
        { name: 'Starbucks: White Cup Contest (2014)', decode: 'Customers drew on Starbucks’ plain white cups, and the winning design became a limited-edition reusable cup. The blank cup is the perfect sign of the trend: the brand supplies an empty surface, and the audience writes the meaning.' },
        { name: 'Netflix: Black Mirror: Bandersnatch (2018)', decode: 'An interactive film where viewers choose what the character does, leading to different endings. The author literally gives up control of the story, and every viewer makes a different text. It shows the trend reaching storytelling itself.' },
        { name: 'Apple: “Shot on iPhone”', decode: 'Billboards display photos taken by ordinary users, credited by name. The brand’s best ad is made by its customers, so the audience becomes the author of the advertising. It links straight to the Apple billboards in your sample paper.' }
      ]
    }
  ],
  trendTemplate: [
    { h: 'A model answer frame you can reuse for any trend' },
    { p: '**Opening (define the trend):** “Rachel Lawes identifies [trend] as one of the macrotrends reshaping consumer culture. In simple terms, it means … A brand on this branch shows it through signs such as …”' },
    { p: '**Brand 1 (product or packaging):** name the brand, describe two or three concrete signs, then decode them: “The [sign] denotes …, but connotes … It replaces the old code of … with a new code of …”' },
    { p: '**Brand 2 (communication or experience):** same structure, from a different category, so you show range.' },
    { p: '**Other twigs:** list four to six quick examples, then cluster them: “Together, these twigs point to one branch: …” This is Lawes’ [[twig-branch|twig-to-branch]] method.' },
    { p: '**Code status:** “The [old code] is lapsing, the [new code] is emergent, and in categories like … it is already close to dominant.”' },
    { p: '**Future shape:** give two or three directions and one counter-trend, then the evidence to watch. “If …, the branch will grow towards …; if …, we may instead see …”' },
    { p: '**Close:** one line linking both brands to the branch and its likely future.' },
    { box: 'exam', p: 'Most students forget the counter-trend. Always add one: trends grow against resistance. Death of the author meets a hunger for trusted curators; visual and accelerating culture meets slow living and digital detox; individualism meets community and belonging; the return of the real meets AI-generated perfection; postmodern irony meets a new sincerity (Lawes’ second edition discusses “metamodernism”, a swing back towards sincerity).' }
  ],

  /* ------------------------------------------------------------------ */
  ads: [
    {
      id: 'cadbury', title: 'Cadbury Dairy Milk, “Cricket” (2021, #GoodLuckGirls)',
      watch: 'Search YouTube for “Cadbury Dairy Milk Cricket 2021 GoodLuckGirls” and the 1993 original.',
      facts: 'Ogilvy India reimagined its famous 1993 Cadbury Cricket film, in which a young woman in the stands dances onto the pitch when her boyfriend reaches his century. In the 2021 version, released in September 2021, the roles are reversed: a woman batter reaches the milestone and the young man in the stands runs onto the field to dance. It keeps the original’s format and tune and ends with #GoodLuckGirls.',
      blocks: [
        { h: 'Frame' },
        { p: 'This ad is almost a ready-made [[commutation|commutation test]]. The format, music and story are the same as the 1993 film; only the genders are swapped. Because one element changes and everything else stays, we can see exactly what gender contributes to the meaning. I work through Lawes’ [[checklist|checklist]], then add Barthes, sound, editing and myth.' },
        { h: 'The checklist' },
        { p: '**Visual signs.** A cricket ground, a women’s match in progress, a batter in whites, a crowd, a young man in the stands eating Dairy Milk. The purple Cadbury colour and the bar appear in his hands. The celebratory dance happens on the hallowed pitch itself.' },
        { p: '**Linguistic signs.** Very little dialogue. The closing hashtag #GoodLuckGirls anchors the meaning: this is about cheering women. “Kuch achha ho jaaye, kuch meetha ho jaaye” (let something good happen, let’s have something sweet), Cadbury’s long-running line, links celebration with eating chocolate.' },
        { p: '**Aural signs.** The original jingle returns. For anyone who saw the 1990s film, the tune is an [[index|index]] of memory: it instantly triggers nostalgia. Crowd noise and the sound of bat on ball are [[diegetic|diegetic]]; the jingle is [[extradiegetic|extra-diegetic]] and tells us how to feel.' },
        { p: '**Implied communication situation.** Cadbury speaks as a warm, family brand cheering from the stands alongside us. The viewer is placed in the crowd, invited to celebrate a woman’s success as ordinary and joyful.' },
        { p: '**Textual structure.** Tension (will she make it?), release (the shot), celebration (the dance), resolution (hashtag). It mirrors the 1993 structure beat for beat, which is what makes the reversal visible.' },
        { p: '**Information structure.** Viewers who know the original expect a woman to dance. The surprise comes when the man runs on. The key information is held back and delivered as a twist.' },
        { p: '**Visual emphasis.** The camera lingers on his uninhibited, slightly awkward dance and her amused, confident reaction. The product appears in his hand at the emotional peak.' },
        { p: '**Genre.** A sports film, a romantic moment and a remake all at once. Borrowing the brand’s own classic is a [[postmodernism|postmodern]] self-quotation.' },
        { p: '**Binary oppositions.** Performer and spectator, active and supportive, male and female, 1993 and 2021, field and stands. The ad keeps the oppositions but swaps who stands on which side.' },
        { p: '**Communication codes.** You need cricket codes (a century is a milestone; running onto the pitch breaks the rules out of joy), Indian codes of romance and family, and the memory of the original ad. Without the 1993 film, the twist loses half its power.' },
        { h: 'Going deeper' },
        { pts: [
          'Barthes’ [[linguistic-message|linguistic message]]: the hashtag works as anchorage, fixing a polysemic scene (a couple celebrating) into a statement about women.',
          '[[coded-iconic|Coded iconic]]: a man dancing for a woman’s success connotes a new, supportive masculinity, celebrated rather than mocked.',
          'Peirce: the chocolate bar is an [[icon|icon]] of the product and a [[symbol|symbol]] of sweetness and celebration in Indian culture (“kuch meetha ho jaaye”).',
          '[[paradigmatic|Paradigmatic]] choice: the brand could have shown a women’s team celebrating together, but chose a boyfriend, keeping romance at the centre and making the reversal legible.',
          '[[diachronic|Diachronic]] reading: in 1993, a woman dancing on a pitch was itself bold for Indian advertising; in 2021, a woman holding the bat is the new normal the brand wants to celebrate.',
          'Code status: women as spectators of men’s sport is a [[lapsing|lapsing]] code; women as sporting heroes is [[emergent|emergent]], boosted by the rise of women’s cricket in India.'
        ] },
        { h: 'Myth and critique' },
        { p: '**Myth:** gender equality is joyful, already here and easily celebrated, and a bar of chocolate belongs in that celebration. The ad makes progress feel like a happy flip, which hides how unequal women’s sport still is in pay, viewership and facilities. A sharper critic could say that the man still takes the spotlight at the end, which is worth one line in your answer.' },
        { h: 'Audience readings and conclusion' },
        { p: 'Viewers over 40 read nostalgia plus progress. Younger viewers may read it as simply fair. Some may see it as tokenism or “femvertising”. Overall, the ad shows how a brand can keep its own iconic code and shift one sign to stay culturally current.' }
      ]
    },
    {
      id: 'reunion', title: 'Google Search, “Reunion” (2013)',
      watch: 'Search YouTube for “Google Search Reunion”. It runs about three and a half minutes.',
      facts: 'Made by Ogilvy India and released in November 2013, the film runs about 3½ minutes in Hindi-Urdu and English. In Delhi, the elderly Baldev tells his granddaughter Suman about his childhood friend Yusuf in Lahore, from whom he was separated at Partition in 1947. Using Google Search, Suman traces Yusuf; with the help of Yusuf’s grandson, Yusuf arrives in Delhi to surprise Baldev on his birthday.',
      blocks: [
        { h: 'Frame' },
        { p: 'On the surface, this is an ad for a search engine; underneath, it is a story about Partition. That gap is what makes it rich for analysis: a technical product is wrapped in one of South Asia’s deepest emotional codes. I go through the [[checklist|checklist]], then sound, editing, a semiotic square and the myth.' },
        { h: 'The checklist' },
        { p: '**Visual signs.** Two old men in two cities, Delhi and Lahore. An old black-and-white photo of two boys. Domestic interiors, a sweet shop, a park gate, laptops and phones. Warm, soft lighting and a restrained colour palette. The Google search box appears on screen repeatedly.' },
        { p: '**Linguistic signs.** The search queries typed on screen are the main written text: the old park, the family sweet shop and, later, the details of the journey. Each query is a small step in the plot. The dialogue moves between Hindi-Urdu and English, and the two families share a language even across a border.' },
        { p: '**Aural signs.** Quiet dialogue, the sounds of ordinary homes, and a gentle background score that rises at the reunion. The lack of loud music is itself a sign of restraint and sincerity.' },
        { p: '**Implied communication situation.** Google speaks almost silently. The brand never makes a claim; it lets the search results do the talking. The viewer is positioned as a family member watching the story unfold.' },
        { p: '**Textual structure.** Memory → search → connection → journey → reunion. Each act is unlocked by a search, so the product is built into the story’s spine.' },
        { p: '**Information structure.** We know the reunion is coming but not how, so the searches create small reveals. The final reveal is Yusuf at Baldev’s door on his birthday.' },
        { p: '**Visual emphasis.** Close-ups of faces and of hands holding the old photograph. The emotional climax is two old men embracing.' },
        { p: '**Genre.** A short family drama rather than an ad. It borrows cinema’s grammar of slow scenes and close-ups and asks for a viewer’s time, three and a half minutes, in a format usually measured in seconds.' },
        { p: '**Binary oppositions.** India and Pakistan, Hindu and Muslim, past and present, separation and reunion, border and friendship, old age and youth, memory and technology.' },
        { p: '**Communication codes.** The film depends on knowing Partition: the trains, the overnight departures, the families split forever. Sweets, kite-flying and Lahore as a shared city are cultural codes that Indian and Pakistani audiences both read instantly.' },
        { h: 'Going deeper' },
        { pts: [
          'The old photograph is both an [[icon|icon]] (it looks like the boys) and an [[index|index]] (it was physically made by light from them in 1947). It is proof that the past was real.',
          'The search box is a [[symbol|symbol]] that the film quietly turns into an index of connection: every query leads to a person.',
          'Barthes: the on-screen queries are [[relay|relay]], since they move the story forward with the images rather than simply labelling them.',
          'Sound: the household sounds are [[diegetic|diegetic]] and keep it realistic; the score is [[extradiegetic|extra-diegetic]] and signals when to feel.',
          'Editing alternates between Delhi and Lahore, an example of [[montage|cross-cutting]] that creates meaning through juxtaposition: two lives, one story, which Eisenstein’s ideas about meaning made by the cut help explain.',
          'Studium and punctum: the studium is the familiar story of Partition; a punctum might be a single detail, such as the boys’ hands in the photograph, that unexpectedly moves one viewer who had a grandparent from across the border.',
          'Generations: the grandchildren, fluent with technology, repair the wound their grandparents carry. Youth plus technology heals history.'
        ] },
        { h: 'A semiotic square for positioning' },
        { table: { head: ['', ''], rows: [
          ['**Connected** (search that brings people together): Google in this ad', '**Separated** (borders, history, distance)'],
          ['**Not separated** (no barrier, but no bond either): everyday utility search', '**Not connected** (isolated, forgotten memories)']
        ] } },
        { p: 'Google places itself firmly in “connected”, against the other brands’ “utility search”, turning a tool into an emotional bridge.' },
        { h: 'Myth and critique' },
        { p: '**Myth:** technology can dissolve borders and heal history; information equals connection. The ad makes it feel natural that a search engine can undo what politics did. Critics at the time, including Ogilvy’s own team lead, noted that real India–Pakistan visas are very hard to get, so the ease of Yusuf’s journey is part of the myth. Mentioning this in the exam shows you can read against the grain.' },
        { h: 'Audience readings and conclusion' },
        { p: 'Families of Partition survivors may read deep personal recognition. Younger viewers may read a warm story and a clever ad. A sceptic may read emotional manipulation for market share in a country where Google wanted to grow. The film succeeds because the product is never the hero; the relationship is, and Google becomes the invisible bridge.' }
      ]
    },
    {
      id: 'nike', title: 'Nike, “Dream Crazy” (2018)',
      watch: 'Search for the Nike “Dream Crazy” film (about 2 minutes) and the black-and-white print ad of Colin Kaepernick.',
      facts: 'Released in September 2018 for the 30th anniversary of “Just Do It”, the campaign starred Colin Kaepernick, the American footballer who had knelt during the national anthem in 2016 to protest racial injustice and police violence. The print ad is a black-and-white close-up of his face with the line: “Believe in something. Even if it means sacrificing everything.” In the two-minute film, Kaepernick narrates over athletes with stories of struggle, including Alphonso Davies (who arrived in Canada as a refugee), Shaquem Griffin (who plays with one hand), Serena Williams and LeBron James. It ends: “Don’t ask if your dreams are crazy. Ask if they’re crazy enough.” The ad drew both strong support and calls for a boycott.',
      blocks: [
        { h: 'Frame' },
        { p: 'Nike rarely sells shoes in its ads; it sells a belief. Here, it chose a sign that already carried a fierce public argument: Kaepernick himself. I analyse mainly the print ad, which is the kind of single image an exam can show you, and draw on the film where it adds meaning.' },
        { h: 'The checklist' },
        { p: '**Visual signs.** A tight black-and-white close-up of Kaepernick’s face, eyes looking straight at us, with a calm, serious expression. White text sits across the image. The small Nike swoosh and “Just Do It” appear at the bottom. No product is shown.' },
        { p: '**Linguistic signs.** “Believe in something. Even if it means sacrificing everything.” Two short sentences, imperative mood, like a commandment. “Sacrificing everything” is [[anchorage|anchored]] by the face: viewers who know his story read it as his lost career.' },
        { p: '**Aural signs (the film).** Kaepernick’s calm voice-over is [[extradiegetic|extra-diegetic]]. A slow build of music rises to a climax. In the print ad, the silence and black-and-white seriousness work like a pause before a statement.' },
        { p: '**Implied communication situation.** A person speaks directly to you, eye to eye, like a mentor. Nike stands behind him, almost hidden: the brand lets him speak for it.' },
        { p: '**Textual structure.** Face, then statement, then signature. The image tells you who is speaking, the words tell you what he believes, and the swoosh tells you who stands with him.' },
        { p: '**Information structure.** The ad withholds context: it never mentions kneeling, the anthem or race. It trusts the viewer to supply the story, which makes the message stronger and lets Nike stay technically neutral.' },
        { p: '**Visual emphasis.** The eyes. Everything else is stripped away: no stadium, no jersey, no product.' },
        { p: '**Genre.** It borrows the codes of the political poster and the portrait photograph, not the sports ad. That genre shift tells you this is a statement.' },
        { p: '**Binary oppositions.** Belief and comfort, sacrifice and safety, the individual and the institution, conviction and conformity, and, in the film, “crazy” and “sensible”.' },
        { p: '**Communication codes.** You need to know the 2016 protest, the debate it sparked and Nike’s history of rebel-athlete marketing. A viewer without that context sees an inspirational quote; a viewer with it sees a political stand.' },
        { h: 'Going deeper' },
        { pts: [
          'Barthes: the [[noncoded-iconic|non-coded message]] is just a man’s face; the [[coded-iconic|coded message]], for an American viewer in 2018, is an entire public controversy.',
          'Black-and-white connotes timelessness, seriousness and documentary truth, the code of civil-rights photography.',
          'Peirce: his face is an [[icon|icon]] of him and, through his story, an [[index|index]] of the protest; the swoosh is a pure [[symbol|symbol]] and also a Kemp-style [[iconic-image|iconic image]].',
          '[[polysemy|Polysemy]]: “Believe in something” is deliberately open. Supporters read courage; opponents read disrespect to the flag. The same line produces opposite readings, which made the ad spread.',
          'Film: Davies and Griffin turn sacrifice into an athletic struggle that anyone can share, which softens and widens the political message.',
          '[[studium|Studium]]: an inspirational portrait. A [[punctum|punctum]] for some viewers might be the stillness of his gaze after two years out of the league.',
          'Code status: the “silent, apolitical athlete-endorser” is [[lapsing|lapsing]]; the athlete-activist and the brand-with-a-stance are [[emergent|emergent]].'
        ] },
        { h: 'Myth and critique' },
        { p: '**Myth:** standing up for your beliefs and buying Nike belong to the same story; the brand is on the side of the brave. Critics from different directions question this. Some saw it as disrespect to the flag; others saw a corporation turning a protest into marketing while its own labour practices were questioned. A strong answer names both readings without taking a side, and notes that Nike benefited from the debate either way.' },
        { h: 'Audience readings and conclusion' },
        { p: 'Following Hall, three readings are clear: a preferred reading (courage is admirable, Nike shares it), an oppositional reading (it disrespects the nation; boycott) and a negotiated reading (I admire him, but I am cynical about the brand). The ad shows a brand deliberately choosing a polysemic sign so that every reading keeps the brand in conversation.' }
      ]
    }
  ]
};
