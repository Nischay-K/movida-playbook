// Movida Summer Launch Playbook JS Controller

// ==========================================================================
// 1. DATA MODELS
// ==========================================================================

// Slide Data
const slides = [
  {
    type: 'title',
    html: `
      <div class="slide-title-layout">
        <span class="title-tagline">MOVIDA FOOTWEAR</span>
        <h1>SUMMER '26 COLLECTION LAUNCH PLAYBOOK</h1>
        <p class="title-subtext">A 1-Month Digital Growth & Influencer Campaign Targeting College Students & Young Professionals</p>
        <div style="margin-top: 2.5rem; display: flex; gap: 1.5rem; font-family: var(--font-header); font-weight: 600; font-size: 0.9rem; color: var(--primary-coral);">
          <span><i data-lucide="calendar" style="width: 14px; height: 14px; vertical-align: middle; margin-right: 4px;"></i> 1-Month Timeline</span>
          <span>•</span>
          <span><i data-lucide="users" style="width: 14px; height: 14px; vertical-align: middle; margin-right: 4px;"></i> Gen-Z & Millennial Focus</span>
          <span>•</span>
          <span><i data-lucide="zap" style="width: 14px; height: 14px; vertical-align: middle; margin-right: 4px;"></i> Transition-Led Branding</span>
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: 'Executive Summary & Campaign Goals',
    html: `
      <div class="two-col-grid">
        <div>
          <h3 style="color: var(--primary-coral); margin-bottom: 1rem; font-family: var(--font-header);">Campaign Objectives</h3>
          <p style="margin-bottom: 1.25rem;">Movida's Summer Collection represents the intersection of digital-first aesthetics and everyday comfort. Our 1-month campaign aims to ignite visual desire and cultural affinity among young people.</p>
          <ul class="bullet-list">
            <li><strong>Brand Visibility</strong>: Drive large-scale awareness through micro-influencer cascades.</li>
            <li><strong>Active Engagement</strong>: Spark audience participation via the #StepIntoMovida challenge.</li>
            <li><strong>Direct Sales</strong>: Funnel high-intent social traffic to direct-to-consumer checkouts.</li>
          </ul>
        </div>
        <div class="highlight-card" style="display: flex; flex-direction: column; justify-content: center;">
          <h3 style="margin-bottom: 0.75rem;">Key Performance Indicators (KPIs)</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div style="border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">
              <span style="font-size: 0.8rem; text-transform: uppercase; color: var(--text-muted);">Impressions</span>
              <h4 style="font-size: 1.5rem; color: var(--text-main);">1.2 Million</h4>
            </div>
            <div style="border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">
              <span style="font-size: 0.8rem; text-transform: uppercase; color: var(--text-muted);">Engagement Rate</span>
              <h4 style="font-size: 1.5rem; color: var(--accent-gold);">5.4%</h4>
            </div>
            <div style="padding-top: 0.5rem;">
              <span style="font-size: 0.8rem; text-transform: uppercase; color: var(--text-muted);">UGC Videos</span>
              <h4 style="font-size: 1.5rem; color: var(--primary-coral);">1,200+</h4>
            </div>
            <div style="padding-top: 0.5rem;">
              <span style="font-size: 0.8rem; text-transform: uppercase; color: var(--text-muted);">Est. Conversion</span>
              <h4 style="font-size: 1.5rem; color: #4CAF50;">2.1% CTR</h4>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: 'Target Audience Segmentation',
    html: `
      <div class="audience-cards">
        <div class="aud-card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <h3 style="margin: 0;">1. The Campus Trendsetter</h3>
            <span style="font-size: 0.75rem; background-color: rgba(255, 209, 102, 0.15); color: var(--accent-gold); padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: bold;">COLLEGE STUDENTS</span>
          </div>
          <p style="font-size: 0.9rem; margin-bottom: 0.75rem;">Ages 18-22. Highly social, fashion-conscious, value-driven. Spends time on Instagram Reels and TikTok.</p>
          <h4>Pain Points:</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">Needs shoes that transition easily from study sessions to outdoor concerts without sacrificing styling aesthetics or comfort.</p>
          <h4>Marketing Hook:</h4>
          <p style="font-size: 0.85rem; color: var(--text-main); font-style: italic;">"From the library desk to the lawn party in one step."</p>
        </div>
        
        <div class="aud-card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <h3 style="margin: 0; color: var(--primary-coral);">2. The Urban Explorer</h3>
            <span style="font-size: 0.75rem; background-color: rgba(255, 122, 89, 0.15); color: var(--primary-coral); padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: bold;">YOUNG PROFESSIONALS</span>
          </div>
          <p style="font-size: 0.9rem; margin-bottom: 0.75rem;">Ages 23-28. Busy career starters, weekend hobbyists. Spends time on YouTube Shorts and Instagram.</p>
          <h4>Pain Points:</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">Wants premium, breathable office-appropriate footwear that easily fits their active evening social lives and weekend travels.</p>
          <h4>Marketing Hook:</h4>
          <p style="font-size: 0.85rem; color: var(--text-main); font-style: italic;">"Office-ready structure, weekend-ready freedom."</p>
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: 'Core Content Pillars',
    html: `
      <div class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-icon-box" style="background-color: rgba(255, 209, 102, 0.1); color: var(--accent-gold);">
            <i data-lucide="palette"></i>
          </div>
          <h3>1. Aesthetic Styling</h3>
          <p>Highlighting shoe combinations with trending summer wardrobe pieces. Outfits of the day (OOTD) styling rules.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon-box" style="background-color: rgba(255, 122, 89, 0.1); color: var(--primary-coral);">
            <i data-lucide="repeat"></i>
          </div>
          <h3>2. Motion & Transitions</h3>
          <p>Leveraging high-tempo, loop-worthy foot transition challenges to show comfort in kinetic environments.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon-box" style="background-color: rgba(66, 153, 225, 0.1); color: #4299E1;">
            <i data-lucide="smile"></i>
          </div>
          <h3>3. Relatable Lifestyle</h3>
          <p>Integrating student life comedy, "Day in the Life" routines, and authentic campus-based social commentary.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon-box" style="background-color: rgba(76, 175, 80, 0.1); color: #4CAF50;">
            <i data-lucide="cpu"></i>
          </div>
          <h3>4. Behind the Design</h3>
          <p>Showcasing footwear engineering: breathable fabrics, cushioned footbeds, and sustainable sourcing details.</p>
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: 'Viral Campaign Concept: #StepIntoMovida',
    html: `
      <div class="two-col-grid">
        <div>
          <h3 style="color: var(--primary-coral); margin-bottom: 0.75rem; font-family: var(--font-header);">The Challenge Concept</h3>
          <p style="margin-bottom: 1rem;">Users begin in their desk/stressed environment, dressed in plain socks or house slippers. They perform a heavy <strong>"foot stomp"</strong> transition. When the foot hits, they transition to a vibrant summer outdoors wearing their Movida shoes.</p>
          
          <h3 style="color: var(--accent-gold); margin-bottom: 0.5rem; font-family: var(--font-header);">Why It Works:</h3>
          <ul class="bullet-list" style="font-size: 0.95rem;">
            <li><strong>Low Friction</strong>: Foot tap transition is easy to copy.</li>
            <li><strong>Aesthetic contrast</strong>: Messy office/study vs gorgeous beach/rooftop colors.</li>
            <li><strong>Sound Hook</strong>: Uses a custom, sharp transition sound.</li>
          </ul>
        </div>
        
        <div class="highlight-card" style="display: flex; flex-direction: column; justify-content: center; background-color: rgba(30, 77, 74, 0.2); border-color: rgba(30, 77, 74, 0.4);">
          <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">Campaign Activation Mechanics</h3>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.9rem;">
            <li style="display: flex; gap: 0.5rem;">
              <span style="color: var(--primary-coral); font-weight: bold;">●</span>
              <span><strong>AR Filter</strong>: Custom summer color grader triggered by foot-tap.</span>
            </li>
            <li style="display: flex; gap: 0.5rem;">
              <span style="color: var(--primary-coral); font-weight: bold;">●</span>
              <span><strong>Giveaway Bounty</strong>: Best 10 transition videos win the entire Summer Collection line.</span>
            </li>
            <li style="display: flex; gap: 0.5rem;">
              <span style="color: var(--primary-coral); font-weight: bold;">●</span>
              <span><strong>Campus Ambassadorship</strong>: QR boards placed in high student traffic zones.</span>
            </li>
          </ul>
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: 'Influencer Roster Strategy',
    html: `
      <div class="two-col-grid">
        <div>
          <h3 style="color: var(--primary-coral); margin-bottom: 0.75rem; font-family: var(--font-header);">Micro-Influencer Power</h3>
          <p style="margin-bottom: 1rem;">We target creators under 100k followers. These creators maintain close relationships with their audience, resulting in engagement rates up to 3x higher than macro-creators.</p>
          <ul class="bullet-list" style="font-size: 0.95rem;">
            <li><strong>Audience Trust</strong>: Product recommendations feel peer-to-peer.</li>
            <li><strong>Budget Efficient</strong>: Cost-effective collaboration model.</li>
            <li><strong>Diverse Niches</strong>: Covers fashion, college vlogs, career hacks, dance, and travel.</li>
          </ul>
        </div>
        
        <div style="background-color: rgba(255, 255, 255, 0.02); border: 1px solid var(--glass-border); padding: 1.5rem; border-radius: 12px;">
          <h3 style="color: var(--accent-gold); margin-bottom: 0.75rem; font-size: 1.1rem;">Roster Archetypes</h3>
          <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.85rem;">
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.25rem;">
              <span>👗 <strong>Maya Lin (Fashion Styling)</strong></span>
              <span style="color: var(--text-muted);">45K Followers // 4.5% ER</span>
            </div>
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.25rem;">
              <span>✈️ <strong>Ethan Brooks (Travel & Motion)</strong></span>
              <span style="color: var(--text-muted);">62K Followers // 5.2% ER</span>
            </div>
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.25rem;">
              <span>🎓 <strong>Sarah Jenkins (College Life)</strong></span>
              <span style="color: var(--text-muted);">28K Followers // 6.5% ER</span>
            </div>
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.25rem;">
              <span>💃 <strong>Leo Vance (Dance & Movement)</strong></span>
              <span style="color: var(--text-muted);">78K Followers // 4.8% ER</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>💼 <strong>Priya Patel (9-to-5 Hybrid)</strong></span>
              <span style="color: var(--text-muted);">35K Followers // 5.0% ER</span>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: 'Weekly Content Strategy',
    html: `
      <div class="pillars-grid" style="grid-template-columns: repeat(4, 1fr); gap: 1rem; width: 100%;">
        <div class="pillar-card" style="text-align: left; background-color: rgba(30, 77, 74, 0.1); border-color: rgba(30, 77, 74, 0.3);">
          <span style="font-family: var(--font-header); font-weight: 800; color: var(--primary-coral); font-size: 0.8rem; display: block; margin-bottom: 0.5rem;">WEEK 1</span>
          <h3 style="font-size: 0.95rem; margin-bottom: 0.5rem;">Tease & Hype</h3>
          <p style="font-size: 0.8rem;">Seed shoes to creators. Reveal colorways via micro-details. Release behind-the-design clips to build material interest.</p>
        </div>
        <div class="pillar-card" style="text-align: left;">
          <span style="font-family: var(--font-header); font-weight: 800; color: var(--primary-coral); font-size: 0.8rem; display: block; margin-bottom: 0.5rem;">WEEK 2</span>
          <h3 style="font-size: 0.95rem; margin-bottom: 0.5rem;">Official Launch</h3>
          <p style="font-size: 0.8rem;">Drop collection. Announce the #StepIntoMovida challenge with primary influencer transition videos. Initiate campus placements.</p>
        </div>
        <div class="pillar-card" style="text-align: left;">
          <span style="font-family: var(--font-header); font-weight: 800; color: var(--primary-coral); font-size: 0.8rem; display: block; margin-bottom: 0.5rem;">WEEK 3</span>
          <h3 style="font-size: 0.95rem; margin-bottom: 0.5rem;">UGC Cascade</h3>
          <p style="font-size: 0.8rem;">Saturate feeds with customer transitions. Spotlight on-campus activations and dance challenges. Fuel the trending transition audio.</p>
        </div>
        <div class="pillar-card" style="text-align: left;">
          <span style="font-family: var(--font-header); font-weight: 800; color: var(--primary-coral); font-size: 0.8rem; display: block; margin-bottom: 0.5rem;">WEEK 4</span>
          <h3 style="font-size: 0.95rem; margin-bottom: 0.5rem;">FOMO & Sales</h3>
          <p style="font-size: 0.8rem;">Promote limited-edition packaging. Run interactive polls to match shoes to styles. Direct audience to shopify with coupon triggers.</p>
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: 'On-Campus & Experiential Activations',
    html: `
      <div class="two-col-grid">
        <div>
          <h3 style="color: var(--primary-coral); margin-bottom: 1rem; font-family: var(--font-header);">Guerrilla Installations</h3>
          <p style="margin-bottom: 1.25rem;">To connect with students where they congregate, we will place interactive installations on major university campuses during final-week lawn events.</p>
          <ul class="bullet-list" style="font-size: 0.95rem;">
            <li><strong>Movida Transition Steps</strong>: Branded platforms styled as beaches or rooftops where students can capture their transition videos on site.</li>
            <li><strong>The "Movida Box" Vending Machine</strong>: Dispenses limited summer merch or shoes when students input a styling quiz or execute a dance challenge.</li>
          </ul>
        </div>
        <div class="highlight-card" style="display: flex; flex-direction: column; justify-content: center;">
          <h3 style="color: var(--accent-gold); margin-bottom: 0.5rem;">On-Campus Co-Promotion</h3>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.75rem;">Partnering with student associations and Greek councils during summer orientations.</p>
          <div style="background-color: rgba(255,255,255,0.02); border: 1px solid var(--glass-border); padding: 0.75rem; border-radius: 6px; font-size: 0.85rem;">
            <strong>Result Forecast:</strong> 250,000+ localized impressions, high-quality physical UGC, direct peer referral loops.
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: 'Strategic Recommendations for Growth',
    html: `
      <div class="two-col-grid">
        <div>
          <h3 style="color: var(--primary-coral); margin-bottom: 0.75rem; font-family: var(--font-header);">Maximizing Engagement & Reach</h3>
          <ul class="bullet-list" style="font-size: 0.95rem;">
            <li><strong>Audio Soundscaping</strong>: Partner with an up-and-coming indie artist to release a signature 15s transition track.</li>
            <li><strong>Rapid Response Community Team</strong>: Dedicating community managers to react to user submissions within 30 minutes, driving high comment engagement.</li>
            <li><strong>Looping Storytelling</strong>: Design reels to end exactly where they start, securing repeated loop watch-times.</li>
          </ul>
        </div>
        <div>
          <h3 style="color: var(--accent-gold); margin-bottom: 0.75rem; font-family: var(--font-header);">Paid Booster Strategy</h3>
          <p style="font-size: 0.95rem; margin-bottom: 1rem;">Allocate 20% of the budget ($3,000) to amplify top-performing organic user transition reels on Instagram and TikTok targeting college towns.</p>
          <div class="highlight-card" style="background-color: rgba(76, 175, 80, 0.1); border-color: rgba(76, 175, 80, 0.3);">
            <strong style="color: #4CAF50; display: block; margin-bottom: 0.25rem;">Estimated Lift:</strong>
            <span style="font-size: 0.85rem; color: var(--text-muted);">A 45% increase in video views and 2.5x higher conversions from high-intent local lookalikes.</span>
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'content',
    title: 'Interactive Dashboard Guide',
    html: `
      <div class="slide-title-layout" style="padding: 2rem; justify-content: center;">
        <span class="title-tagline" style="margin-bottom: 0.5rem;">READY TO EXPLORE?</span>
        <h2 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 1rem; color: var(--text-main);">Dive Into the Campaign Assets</h2>
        <p class="title-subtext" style="font-size: 1.05rem; margin-bottom: 2rem;">Toggle to the "Interactive Dashboard" mode in the top menu to access the visual style guides, click through the content calendar, view creator details, and step-through our high-engagement storyboards.</p>
        <button id="btn-slide-launch-dash" class="action-btn-primary" style="margin: 0 auto;">
          <i data-lucide="layout-dashboard"></i>
          <span>Launch Interactive Dashboard</span>
        </button>
      </div>
    `
  }
];

// Influencer Shortlist Data
const influencers = [
  {
    name: 'Maya Lin',
    handle: '@mayalinstyles',
    niche: 'Fashion Styling',
    nicheClass: 'badge-niche-fashion',
    avatar: 'ML',
    followers: '45K',
    engagement: '4.5%',
    audience: 'Gen Z fashion students (18-24)',
    rationale: 'Maya specializes in streetwear styling reels, combining sneaker drops with thrift-store finds. Her clean aesthetic matches the visual language of the Movida Summer Collection.',
    role: 'Produce 2 Styling Reels ("OOTD: Styling Summer Sandals 3 Ways") and participate in the launch transition challenge. Host a collection giveaway on her page.',
    concept: 'A transition clip showing a sequence of summer looks (linen outfits, denim shorts) coordinated around the Movida Sandal, ending with styling notes.'
  },
  {
    name: 'Ethan Brooks',
    handle: '@ethanmoves',
    niche: 'Travel & Motion',
    nicheClass: 'badge-niche-travel',
    avatar: 'EB',
    followers: '62K',
    engagement: '5.2%',
    audience: 'College backpackers & outdoor lovers (18-26)',
    rationale: 'Ethan creates fast-paced, high-concept transitions showing outdoor adventures. He emphasizes action and movement, perfect for showcasing Movida comfort.',
    role: 'Produce 1 dynamic transition Reel using the #StepIntoMovida concept, traveling from his dorm room to a nature trail. Embed shoe flexibility feedback.',
    concept: 'Starts in a campus study hall, taps his foot, and transitions in sync with the beat to a scenic lake dock at sunset, focusing on the knit shoes.'
  },
  {
    name: 'Sarah Jenkins',
    handle: '@sarahj_vlogs',
    niche: 'College Life',
    nicheClass: 'badge-niche-lifestyle',
    avatar: 'SJ',
    followers: '28K',
    engagement: '6.5%',
    audience: 'University students & college applicants (17-22)',
    rationale: 'Sarah shares relatable content about campus routines, exam stress, and social activities. Her audience matches our primary student demographic.',
    role: 'Create 2 "Day in the Life" vlogs incorporating Movida shoes as part of her summer finals routine. Host student discount codes in her bio.',
    concept: 'A "Realistic Study Day" vlog featuring her walking across campus, grabbing coffee, and relaxing on the grass, wearing Movida slides.'
  },
  {
    name: 'Leo Vance',
    handle: '@leodances',
    niche: 'Dance & Movement',
    nicheClass: 'badge-niche-dance',
    avatar: 'LV',
    followers: '78K',
    engagement: '4.8%',
    audience: 'Gen Z dance community & active youths (16-24)',
    rationale: 'Leo has a highly visual, energetic street dancing channel. His videos are loopable and draw massive shares. He highlights footwear flexibility and support.',
    role: 'Choreograph a simple, catch-on 15s transition dance routine matching our custom campaign beat. Pin the video and invite followers to copy.',
    concept: 'A high-energy shuffle routine showcasing foot flexibility and comfort, finishing with a quick shoe swap transition.'
  },
  {
    name: 'Priya Patel',
    handle: '@priyaplans',
    niche: '9-to-5 Lifestyle',
    nicheClass: 'badge-niche-career',
    avatar: 'PP',
    followers: '35K',
    engagement: '5.0%',
    audience: 'Corporate starters & young professionals (22-28)',
    rationale: 'Priya creates office styling and career-advice content for recent grads. She helps us capture the young professional market looking for hybrid lifestyle styles.',
    role: 'Deliver 1 "Desk to Dinner" styling reel showing how Movida lightweight hybrid shoes match corporate casual and weekend looks.',
    concept: 'A split-screen or transition showing how her office outfit effortlessly shifts to a sunset drinks look, focusing on comfortable loafers/slides.'
  }
];

// Content Calendar Events (28 Days)
const calendarEvents = [
  // WEEK 1
  { day: 1, platform: 'instagram', format: 'Reel', pillar: 'Product', title: 'Summer Collection Teaser', brief: 'A macro shot highlighting the shoe textures, breathing knit mesh, and vibrant summer color threads.', caption: 'A storm is brewing, and it feels like summer. ☀️ Keep your eyes peeled for the new wave. \n\n#MovidaFootwear #SummerKicks #Teaser', hashtags: '#SneakerAddicts #StreetwearGenZ #FashionDaily', visual: 'Macro detail video of the shoes emerging from orange sand.' },
  { day: 2, platform: 'youtube', format: 'Short', pillar: 'Aesthetic', title: 'Summer Colorway Reveal', brief: 'Fast cut preview showing the Sunset Orange, Coastal Teal, and Warm Sand colorways.', caption: 'Which summer shade represents you? 🎨 Sunset Orange, Coastal Teal, or Warm Sand? Dropping soon. \n\n#MovidaSummer #YTShorts #Colors', hashtags: '#Sneakers #AestheticOutfits #Streetstyle', visual: 'Three models spin-holding the shoe styles against a color-gradient backdrop.' },
  { day: 3, platform: 'instagram', format: 'Story', pillar: 'Lifestyle', title: 'Interactive Color Vote', brief: 'Instagram Story poll asking users to vote on their favorite colorway.', caption: 'Vote below! Which colorway matches your summer outfit intentions? 🧡 vs 🩵', hashtags: '#Polls #Interactive #SummerVibes', visual: 'Split layout displaying Sunset Orange and Coastal Teal with poll overlays.' },
  { day: 4, platform: 'instagram', format: 'Reel', pillar: 'Movement', title: 'Flex & Cushion Showcase', brief: 'Close up testing showing the shoes bending and twisting to emphasize memory foam support.', caption: 'Bends with your moves, cushions your steps. Engineered for the all-day wanderers. 🏃‍♂️ \n\n#ComfortStyle #MovidaMotion #Reels', hashtags: '#FootwearDesign #ErgonomicStyle #Streetwear', visual: 'Hands bending a shoe, showing sole flexibility, cut with walking shots.' },
  { day: 5, platform: 'youtube', format: 'Short', pillar: 'Product', title: 'Sustainable Knit Focus', brief: 'Explaining how the knit upper is made of recycled plastic threads.', caption: 'Good for your steps, better for the planet. ♻️ Lightweight knits from ocean plastic. \n\n#EcoFriendly #SustainableFashion #Shorts', hashtags: '#GreenBrands #RecycledMaterials #KnitShoes', visual: 'Graphic elements overlaid on a thread-weaving process, leading to the finished shoe.' },
  { day: 6, platform: 'instagram', format: 'Carousel', pillar: 'Aesthetic', title: 'Flatlay Wardrobe Matching', brief: 'Carousel showing 3 summer outfit ideas built around the sandals and sneakers.', caption: 'Outfits sorted. Slide to see how we pair the Summer Collection with casual shorts and linens. 👕🩳 \n\n#OOTDStyle #MovidaSummer #Outfits', hashtags: '#SummerWardrobe #Linens #SneakerStyling', visual: 'High-angle layout shots of clothing sets with matching Movida footwear.' },
  { day: 7, platform: 'instagram', format: 'Story', pillar: 'Lifestyle', title: 'Dorm Room vs Beach Vibe', brief: 'A slide-bar slider story rating "How ready are you for summer break?".', caption: 'Drag the slider! 📚 ➡️ 🏖️ Finals stress or beach breeze?', hashtags: '#Vibes #InteractiveStory #SummerIsHere', visual: 'Meme style image contrasting pile of study books and a sunny beach lounge.' },

  // WEEK 2
  { day: 8, platform: 'instagram', format: 'Reel', pillar: 'Movement', title: 'Challenge Reveal: #StepIntoMovida', brief: 'Official launch of the transition challenge, featuring our top-tier creators stomp transitions.', caption: 'Official Launch Day! 🚀 Stomp into summer with the #StepIntoMovida transition challenge. Copy this sound, show your transition, and win the full collection. Details in bio! \n\n#StepIntoMovida #Giveaway #Challenge', hashtags: '#Transitions #VideoTrends #SummerLaunch', visual: 'A fast-paced montage of stomping feet transitioning into stunning outdoor summer locations.' },
  { day: 9, platform: 'youtube', format: 'Short', pillar: 'Product', title: 'Launch Drop Announcement', brief: 'Exciting announcement that the collection is live on the store, showing model walks.', caption: 'The Summer Collection is officially LIVE. 🛍️ Free shipping for college students. Link in bio! \n\n#LiveNow #FootwearLaunch #Shorts', hashtags: '#ShoppingAddict #SummerCollection #Discount', visual: 'Model struts on a boardwalk, text showing "LIVE NOW" with coupon codes.' },
  { day: 10, platform: 'instagram', format: 'Reel', pillar: 'Aesthetic', title: 'Maya Lin Styling Collab', brief: 'Collab post with Maya Lin showing how to dress up the slides for day/night.', caption: 'Style is effortless. @mayalinstyles shows us how to wear the Movida Slide from beach walks to dinner dates. 🌅🥂 \n\n#StylingSecrets #MovidaSlides #Collab', hashtags: '#OutfitsInspo #GenZFashion #StylingReel', visual: 'Maya Lin changing outfits while wearing the same pair of slides, sliding transitions.' },
  { day: 11, platform: 'instagram', format: 'Story', pillar: 'Lifestyle', title: 'First Customer Deliveries', brief: 'Re-sharing early unboxing stories from customers showing excitement.', caption: 'Arrived just in time for the weekend. 😍 Tag us to get featured!', hashtags: '#Unboxing #CustomerReview #HappyVibes', visual: 'Reposts of customer story videos opening the colorful neon boxes.' },
  { day: 12, platform: 'youtube', format: 'Short', pillar: 'Movement', title: 'Ethan Brooks Travel Transition', brief: 'Ethan Brooks transition video from dorm library to mountain trail.', caption: 'From desk duties to mountain views. ⛰️ @ethanmoves took the challenge. Where are you stepping next? \n\n#StepIntoMovida #TravelTransition #Shorts', hashtags: '#ActiveLifestyle #OutdoorVibes #Transitions', visual: 'Ethan taps his foot at his study desk and transitions to standing on a cliff peak.' },
  { day: 13, platform: 'instagram', format: 'Carousel', pillar: 'Product', title: 'The Technology of Comfort', brief: 'Explaining the 3 main layers: knit upper, cork footbed, lightweight EVA outsole.', caption: 'What makes Movida feel like walking on clouds? ☁️ Here is the science behind the step. \n\n#ShoeScience #ComfortTechnology #Footwear', hashtags: '#DesignDetails #ProductDesign #Engineered', visual: 'Exploded view graphic of the shoe layers with technical annotations.' },
  { day: 14, platform: 'instagram', format: 'Story', pillar: 'Lifestyle', title: 'Weekly Challenge Shoutout', brief: 'Showcasing the best 3 student transition videos from the hashtag pool.', caption: 'Week 1 transition standouts! 🔥 Keep them coming to win. #StepIntoMovida', hashtags: '#ChallengeReposts #UGC #Community', visual: 'Vertical screen split showing three user transition clips.' },

  // WEEK 3
  { day: 15, platform: 'instagram', format: 'Reel', pillar: 'Lifestyle', title: 'Sarah Jenkins: Campus Vlog', brief: 'Sarah Jenkins daily vlog wearing the sneakers to show off comfort on busy campus.', caption: 'A busy Tuesday vlog with @sarahj_vlogs. 🎓 Walking 12,000 steps on campus but keeping it light. \n\n#CampusVlog #DayInTheLife #Comfort', hashtags: '#CollegeLife #StudentEssentials #DailyRoutine', visual: 'Vlog style clips of Sarah walking on grass, study sessions, and outfit highlights.' },
  { day: 16, platform: 'youtube', format: 'Short', pillar: 'Movement', title: 'Leo Vance Dance Challenge', brief: 'Leo Vance dance routine challenge in a public plaza using the shoes.', caption: 'Putting the flex to the test. 🕺 @leodances shows us what the Movida Summer collection can do. Try the shuffle! \n\n#DanceChallenge #MovidaSteps #Shorts', hashtags: '#DanceTrend #StreetShuffle #ComfortTest', visual: 'Leo doing high-energy street dance steps focusing on shoe bending and grip.' },
  { day: 17, platform: 'instagram', format: 'Story', pillar: 'Lifestyle', title: 'Campus Pop-Up Reveal', brief: 'Announcing a surprise on-campus pop-up event at Boston University.', caption: 'BU Students! 🚨 Spot the Movida Box on the Quad today. Try the shoes, make a reel, win prizes!', hashtags: '#CampusEvent #BU #PopUpShop', visual: 'A neon-colored vending machine sitting on a sunny college campus quad.' },
  { day: 18, platform: 'instagram', format: 'Reel', pillar: 'Movement', title: 'Pop-Up Student Reacts', brief: 'A summary Reel of students trying the shoes and performing transitions at the pop-up.', caption: 'We brought the steps to campus. 🎓 Watch real reactions as students swap their library shoes for Movidas! \n\n#CampusPopUp #StudentReacts #Reels', hashtags: '#CampusLife #RealReviews #ComfortTest', visual: 'Students laughing, trying on shoes, and stomping on transition pads.' },
  { day: 19, platform: 'youtube', format: 'Short', pillar: 'Aesthetic', title: 'Linens & Loafers Styling', brief: 'Quick styling video showing hybrid loafers matching beach-party outfits.', caption: 'Casual linen shirts + lightweight knit loafers. The ultimate summer evening fit. 🌅 \n\n#SummerEvening #MenFashion #Shorts', hashtags: '#LoaferStyle #SummerDressing #Outfits', visual: 'Model walking on a seaside street at dusk, showcasing casual beach-casual styling.' },
  { day: 20, platform: 'instagram', format: 'Carousel', pillar: 'Product', title: 'Water Resistance Test', brief: 'Carousel showing the water-repelling mesh being splashed with water and drying instantly.', caption: 'Splashes happen. Keep your feet dry with our water-repelling hydrophobic mesh. 🌊 \n\n#WaterResistant #SummerActive #Details', hashtags: '#MaterialsScience #KnitSneakers #WeatherProof', visual: 'Sequence of water droplets sliding off the shoe knit surface.' },
  { day: 21, platform: 'instagram', format: 'Story', pillar: 'Lifestyle', title: 'Giveaway Countdown', brief: 'Counting down the remaining 3 days to participate in the #StepIntoMovida challenge.', caption: 'Only 3 days left to submit! ⏳ Post your transition and win the summer package.', hashtags: '#GiveawayCountdown #JoinChallenge #UGC', visual: 'Dynamic digital clock overlaying a collection of customer entries.' },

  // WEEK 4
  { day: 22, platform: 'instagram', format: 'Reel', pillar: 'Lifestyle', title: 'Priya Patel: Desk to Dinner', brief: 'Priya Patel styling reel showing transition from office desk to restaurant.', caption: '9-to-5 to 5-to-9 styling. 💼 ➡️ 🥂 @priyaplans styles the Movida Sandal for corporate chic and twilight drinks. \n\n#DeskToDinner #OfficeStyle #Reels', hashtags: '#CorporateFashion #WorkOutfit #Transitions', visual: 'Priya sitting at desk in blazer, transitioning to a sundress and sandals.' },
  { day: 23, platform: 'youtube', format: 'Short', pillar: 'Movement', title: 'Transition Challenge Finalists', brief: 'Compilation of the top 5 creative user transitions from the campaign.', caption: 'You guys crushed the challenge! 😍 Here are the top transitions. Winners announced Friday! \n\n#StepIntoMovida #Finalists #UGC', hashtags: '#VideoCreators #CommunityGrowth #Transitions', visual: 'Fast cuts of various creative customer stomps and scenic reveals.' },
  { day: 24, platform: 'instagram', format: 'Story', pillar: 'Lifestyle', title: 'Vote for the Winner', brief: 'Story poll asking followers to vote for the best transition finalist.', caption: 'Help us choose! Who had the best transition? Vote in our poll below! 👇', hashtags: '#CommunityVote #Interactive #Winners', visual: 'Dual videos running side by side with letter options for voting.' },
  { day: 25, platform: 'instagram', format: 'Reel', pillar: 'Aesthetic', title: 'Summer Styling Recap', brief: 'Stylist roundups of the best 10 looks featured in the campaign.', caption: '10 outfits, 1 summer. ☀️ A recap of the collection styling that dominated our feeds this month. Which was your favorite? \n\n#StyleRecap #FashionRoundup #Movida', hashtags: '#OutfitGoals #SummerOutfits #Trendsetters', visual: 'High-speed slide show of all creator styling pictures with upbeat background music.' },
  { day: 26, platform: 'youtube', format: 'Short', pillar: 'Product', title: 'Limited Packaging Teaser', brief: 'Showing the custom-made biodegradable packaging boxes with sunset designs.', caption: 'Unboxing is an experience. 📦 Sunset-themed biodegradable packaging. Get yours before it is gone. \n\n#PackagingDesign #EcoFriendly #Unboxing', hashtags: '#GraphicDesign #UnboxingExperience #Sustainable', visual: 'Hand opening the premium orange/cork textured box, revealing shoes wrapped in patterned paper.' },
  { day: 27, platform: 'instagram', format: 'Story', pillar: 'Product', title: 'Limited Stock Warning', brief: 'Hype reminder that summer colorways are selling out fast.', caption: 'Selling out fast! ⚠️ Coastal Teal is 85% gone. Secure yours today with student code SUMMER26.', hashtags: '#StockAlert #LimitedEdition #DTCShop', visual: 'Stylized stock warning bar over product imagery.' },
  { day: 28, platform: 'instagram', format: 'Reel', pillar: 'Lifestyle', title: 'Campaign Thank You & Wrap-up', brief: 'A warm montage thanking the community for 1,500+ UGC posts and announcing the giveaway winners.', caption: 'Thank you for stepping into summer with us! 🧡 Over 1,500 transitions and counting. Congrats to our winners! The adventure is just beginning. \n\n#StepIntoMovida #CampaignWrap #MovidaFamily', hashtags: '#ThankYou #CommunityFirst #SummerJourney', visual: 'A warm group photo of the project creators and staff, dissolving into a wall of customer transition clips.' }
];

// Storyboard Data (3 Reels Concepts)
const storyboards = [
  {
    conceptName: 'Ready, Set, Movida (Fast Transition)',
    frames: [
      {
        visual: 'Close up of a student in a dim library, feet in white socks resting under a study desk. The student looks tired, flipping a textbook page.',
        camera: 'Static low-angle shot, focusing on the feet. Soft, warm ambient desk lamp lighting.',
        audio: 'Lofi, slow-tempo study beats with faint library ambient noise (pages turning, soft whispers).',
        text: '"Finals week got me like..."'
      },
      {
        visual: 'The student lifts their right foot in the sock, bringing it directly toward the camera lens, fully blocking the view in a dark screen.',
        camera: 'Fast zoom-in directly on the foot as it rises, creating a dark wipe transition.',
        audio: 'The lo-fi music fades out rapidly, replaced by a sudden rising synthesizer whoosh.',
        text: '"Time to make a move."'
      },
      {
        visual: 'The camera cuts back as a foot in a bright Sunset Orange Movida Sneaker stomps down hard on a sunny, textured concrete path.',
        camera: 'High-speed drop cut. Stabilized low-angle shot. The stomp triggers a bright sun flare transition.',
        audio: 'A loud, high-tempo bass drop hits instantly, launching into a high-energy summer house track.',
        text: 'BOOM! (Transition effect)'
      },
      {
        visual: 'The camera pans up quickly. The student, now wearing a bright summer linen shirt and Movidas, walks confidently onto a sunny campus quad full of students. The video loops seamlessly back to Frame 1.',
        camera: 'Fast whip-pan upward, stabilizing on a tracking shot following the student walking away.',
        audio: 'The high-energy music reaches its main chorus, looping perfectly with a beat sync at the end.',
        text: '"Step into summer. Step into Movida."'
      }
    ]
  },
  {
    conceptName: 'Style 1 Pair, 3 Ways (Styling tips)',
    frames: [
      {
        visual: 'A fashion creator stands in front of a mirror holding a Coastal Teal Movida Sneaker. They are in plain loungewear, smiling.',
        camera: 'Medium shot in a bright, modern studio apartment. Screen is split into three panels.',
        audio: 'Upbeat chill-hop beat playing, creator voiceover begins: "Here is how I style one shoe for three vibes."',
        text: '"1 SHOE // 3 VIBES"'
      },
      {
        visual: 'The creator snaps their fingers. Instantly, Panel 1 fills up with a "Campus Casual" look: denim shorts, white tee, teal Movidas.',
        camera: 'Static camera with a snap-frame transition. Highlights shoe coordination with denim.',
        audio: 'Music beat hits on the snap. Voiceover: "Vibe 1: Campus casual. Clean, breezy, comfortable for walking class-to-class."',
        text: '"VIBE 1: CAMPUS CASUAL"'
      },
      {
        visual: 'The creator snaps again. Panel 2 fills with a "Desk to Dinner" look: tan trousers, lightweight linen blazer, teal Movidas.',
        camera: 'Static camera, snap transition. Highlights versatility with semi-formal pants.',
        audio: 'Second snap beat. Voiceover: "Vibe 2: Desk to dinner. Sharp enough for meetings, breathable enough for sunset drinks."',
        text: '"VIBE 2: DESK TO DINNER"'
      },
      {
        visual: 'A third snap. Panel 3 fills with a "Weekend Festival" look: colorful crochet shirt, linen pants, teal Movidas. Creator walks toward camera.',
        camera: 'Third snap beat. Pans down to highlight the shoe color contrast against summer pants.',
        audio: 'Third beat. Voiceover: "Vibe 3: Weekend festival. Bold, active, and keeps you standing all night. Which fit are you choosing?"',
        text: '"VIBE 3: WEEKEND FESTIVAL"'
      }
    ]
  },
  {
    conceptName: 'The Shoe Test (Campus Edition)',
    frames: [
      {
        visual: 'A host holding a Movida-branded microphone stands on a busy university campus quad. In front of them is a student wearing heavy boots.',
        camera: 'Medium street-style interview setup, hand-held camera movement for an authentic vlog feel.',
        audio: 'Upbeat acoustic guitar background music + campus ambient noise. Host: "Hey! Swap your heavy shoes for these Movidas for 60 seconds."',
        text: '"THE MOVIDA 60-SEC TEST"'
      },
      {
        visual: 'Close up of the student putting on the Movida summer sneakers. Their face changes to surprise as they take their first steps.',
        camera: 'Low-angle tracking shot of the feet, panning up quickly to capture the student\'s facial expression.',
        audio: 'Music swells slightly. Student: "Oh wow... they actually feel like cushions. Wait, are they this light?"',
        text: '"IT\'S LIKE WALKING ON CLOUDS"'
      },
      {
        visual: 'The host challenges the student to do a quick action: "Perform a jump or a dance spin". The student executes a high jump, laughing.',
        camera: 'Slow-motion shot of the student leaping, focusing on the shoe compression and flexible support as they land.',
        audio: 'A fun swoosh sound effect on the jump, landing in a solid beat kick. Student: "They bend completely with my foot!"',
        text: '"FLEXIBILITY CHECK: 10/10"'
      },
      {
        visual: 'The student refuses to give the shoes back, joking. The host points to a QR code on a card. Screen shows the student discount code.',
        camera: 'Medium shot of host and student laughing. Frame card transition showing discount codes and website.',
        audio: 'Music fades into the campaign outro sound. Host: "Get yours at movida.com. Use student discount code CAMPUS26 for 15% off!"',
        text: '"USE CODE: CAMPUS26 (15% OFF)"'
      }
    ]
  }
];


// ==========================================================================
// 2. STATE MANAGER
// ==========================================================================
let state = {
  activeMode: 'deck', // 'deck' or 'dashboard'
  currentSlideIndex: 0,
  currentTab: 'overview',
  activeStoryboardIndex: 0,
  activeFrameIndex: 0,
  filters: {
    platform: 'all',
    pillar: 'all'
  }
};


// ==========================================================================
// 3. UI INITIALIZER & RENDERING FUNCTIONS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  // Setup Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Bind Mode Toggle Events
  document.getElementById('btn-mode-deck').addEventListener('click', () => setMode('deck'));
  document.getElementById('btn-mode-dashboard').addEventListener('click', () => setMode('dashboard'));
  
  // Bind Slide Control Events
  document.getElementById('btn-prev-slide').addEventListener('click', prevSlide);
  document.getElementById('btn-next-slide').addEventListener('click', nextSlide);
  
  // Keyboard navigation for slides
  document.addEventListener('keydown', (e) => {
    if (state.activeMode === 'deck') {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    }
  });

  // Bind Dashboard Sidebar Tab Events
  const tabButtons = document.querySelectorAll('.nav-item');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.getAttribute('data-tab');
      setTab(tabName);
    });
  });

  // Render Slides Stage
  renderSlides();
  renderSlideIndicators();
  updateSlideView();

  // Populate Content Calendar
  renderCalendar();
  
  // Bind Calendar Filter Events
  document.getElementById('filter-platform').addEventListener('change', (e) => {
    state.filters.platform = e.target.value;
    renderCalendar();
  });
  document.getElementById('filter-pillar').addEventListener('change', (e) => {
    state.filters.pillar = e.target.value;
    renderCalendar();
  });

  // Render Influencer Shortlist
  renderInfluencerCards();

  // Render Storyboards Selectors & Initial Player Frame
  initStoryboards();

  // Bind Storyboard Player Controls
  document.getElementById('btn-sb-prev').addEventListener('click', prevStoryboardFrame);
  document.getElementById('btn-sb-next').addEventListener('click', nextStoryboardFrame);
  document.getElementById('btn-sb-play').addEventListener('click', toggleStoryboardPlay);

  // Bind Drawer/Modal Close Buttons
  document.getElementById('btn-close-drawer').addEventListener('click', closeDrawer);
  document.getElementById('btn-close-modal').addEventListener('click', closeModal);
  
  // Bind Download PDF Button
  document.getElementById('btn-download').addEventListener('click', handleDownload);

  // Bind Color Swatch Clicks (Style guide)
  initColorSwatches();
  
  // Initialize Interactive Calculator
  initCalculator();

  // Slide launch button binder
  document.getElementById('btn-slide-launch-dash').addEventListener('click', () => {
    setMode('dashboard');
    setTab('overview');
  });
}

// ==========================================================================
// 4. STRATEGY DECK CONTROLLER
// ==========================================================================

function renderSlides() {
  const stage = document.getElementById('slide-stage');
  stage.innerHTML = '';
  
  slides.forEach((slide, idx) => {
    const card = document.createElement('div');
    card.className = `slide-card ${idx === state.currentSlideIndex ? 'active' : ''}`;
    card.id = `slide-${idx}`;
    
    if (slide.type === 'title') {
      card.innerHTML = slide.html;
    } else {
      card.innerHTML = `
        <div class="slide-header">
          <h2>${slide.title}</h2>
          <span class="slide-number">${String(idx + 1).padStart(2, '0')}/${String(slides.length).padStart(2, '0')}</span>
        </div>
        <div class="slide-body">
          ${slide.html}
        </div>
        <div class="slide-footer">
          <span>MOVIDA SUMMER '26 STRATEGY</span>
        </div>
      `;
    }
    stage.appendChild(card);
  });
}

function renderSlideIndicators() {
  const container = document.getElementById('slide-indicators');
  container.innerHTML = '';
  
  slides.forEach((_, idx) => {
    const indicator = document.createElement('div');
    indicator.className = `indicator ${idx === state.currentSlideIndex ? 'active' : ''}`;
    indicator.addEventListener('click', () => goToSlide(idx));
    container.appendChild(indicator);
  });
}

function updateSlideView() {
  slides.forEach((_, idx) => {
    const card = document.getElementById(`slide-${idx}`);
    if (card) {
      card.classList.remove('active', 'prev-slide');
      if (idx === state.currentSlideIndex) {
        card.classList.add('active');
      } else if (idx < state.currentSlideIndex) {
        card.classList.add('prev-slide');
      }
    }
  });

  // Update indicators
  const indicators = document.querySelectorAll('.slide-indicators .indicator');
  indicators.forEach((ind, idx) => {
    ind.classList.toggle('active', idx === state.currentSlideIndex);
  });
  
  // Re-run Lucide Icons to generate icons inside slide content if any
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function goToSlide(index) {
  state.currentSlideIndex = index;
  updateSlideView();
}

function nextSlide() {
  if (state.currentSlideIndex < slides.length - 1) {
    state.currentSlideIndex++;
    updateSlideView();
  }
}

function prevSlide() {
  if (state.currentSlideIndex > 0) {
    state.currentSlideIndex--;
    updateSlideView();
  }
}

// ==========================================================================
// 5. VIEW & TAB NAVIGATION
// ==========================================================================

function setMode(mode) {
  state.activeMode = mode;
  
  // Update header buttons active state
  document.getElementById('btn-mode-deck').classList.toggle('active', mode === 'deck');
  document.getElementById('btn-mode-dashboard').classList.toggle('active', mode === 'dashboard');
  
  // Show correct section
  document.getElementById('section-deck').classList.toggle('active', mode === 'deck');
  document.getElementById('section-dashboard').classList.toggle('active', mode === 'dashboard');
  
  // Re-create icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function setTab(tabName) {
  state.currentTab = tabName;
  
  // Update nav buttons
  const buttons = document.querySelectorAll('.nav-item');
  buttons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });
  
  // Show active tab content
  const tabs = document.querySelectorAll('.tab-content');
  tabs.forEach(tab => {
    tab.classList.toggle('active', tab.id === `tab-${tabName}`);
  });
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ==========================================================================
// 6. CONTENT CALENDAR CONTROLLER
// ==========================================================================

function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  grid.innerHTML = '';
  
  // Filter events
  const filteredEvents = calendarEvents.filter(ev => {
    const platformMatch = state.filters.platform === 'all' || ev.platform === state.filters.platform;
    const pillarMatch = state.filters.pillar === 'all' || ev.pillar === state.filters.pillar;
    return platformMatch && pillarMatch;
  });
  
  // We represent 28 cells
  for (let d = 1; d <= 28; d++) {
    const cell = document.createElement('div');
    cell.className = 'calendar-cell';
    
    // Find event for this day
    const ev = calendarEvents.find(e => e.day === d);
    
    if (ev) {
      const isFilteredOut = !filteredEvents.includes(ev);
      
      if (isFilteredOut) {
        cell.style.opacity = '0.2';
      }
      
      const platformClass = ev.platform === 'instagram' ? 'platform-instagram' : 'platform-youtube';
      const pillarClass = `badge-${ev.pillar.toLowerCase()}`;
      
      cell.innerHTML = `
        <div class="cell-top">
          <span class="cell-day-num">Day ${d}</span>
          <span class="platform-indicator ${platformClass}" title="${ev.platform}"></span>
        </div>
        <div class="cell-title">${ev.title}</div>
        <div class="cell-bottom">
          <span class="pillar-badge ${pillarClass}">${ev.pillar}</span>
          <span class="cell-format">${ev.format}</span>
        </div>
      `;
      
      cell.addEventListener('click', () => openCalendarDrawer(ev));
    } else {
      cell.innerHTML = `
        <div class="cell-top">
          <span class="cell-day-num">Day ${d}</span>
        </div>
        <div style="font-size:0.75rem; color: var(--text-muted); font-style:italic;">Rest Day</div>
      `;
    }
    
    grid.appendChild(cell);
  }
}

function openCalendarDrawer(eventData) {
  const drawer = document.getElementById('calendar-drawer');
  
  document.getElementById('drawer-date-label').textContent = `Day ${eventData.day}`;
  document.getElementById('drawer-title').textContent = eventData.title;
  
  // Setup Platform Badge
  const platBadge = document.getElementById('drawer-platform');
  platBadge.textContent = eventData.platform.toUpperCase();
  platBadge.className = 'meta-value badge ' + (eventData.platform === 'instagram' ? 'platform-instagram' : 'platform-youtube');
  
  // Setup Pillar Badge
  const pillarBadge = document.getElementById('drawer-pillar');
  pillarBadge.textContent = eventData.pillar;
  pillarBadge.className = 'meta-value badge badge-' + eventData.pillar.toLowerCase();
  
  document.getElementById('drawer-format').textContent = eventData.format;
  document.getElementById('drawer-brief').textContent = eventData.brief;
  document.getElementById('drawer-caption').textContent = eventData.caption;
  document.getElementById('drawer-visual').textContent = eventData.visual;
  
  // Bind Copy Caption Button
  const copyBtn = document.getElementById('btn-copy-caption');
  copyBtn.innerHTML = '<i data-lucide="copy"></i> Copy';
  copyBtn.onclick = () => {
    navigator.clipboard.writeText(eventData.caption).then(() => {
      copyBtn.innerHTML = '<i data-lucide="check"></i> Copied!';
      if (window.lucide) window.lucide.createIcons();
      setTimeout(() => {
        copyBtn.innerHTML = '<i data-lucide="copy"></i> Copy';
        if (window.lucide) window.lucide.createIcons();
      }, 2000);
    });
  };

  drawer.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}

function closeDrawer() {
  document.getElementById('calendar-drawer').classList.remove('active');
}

// ==========================================================================
// 7. INFLUENCER DIRECTORY CONTROLLER
// ==========================================================================

function renderInfluencerCards() {
  const container = document.getElementById('influencer-cards');
  container.innerHTML = '';
  
  influencers.forEach((inf, idx) => {
    const card = document.createElement('div');
    card.className = 'influencer-card';
    card.innerHTML = `
      <div>
        <div class="card-top">
          <div class="avatar-placeholder" style="background: linear-gradient(135deg, var(--primary-teal) 0%, rgba(${10*idx + 30}, ${10*idx + 100}, ${10*idx + 90}, 0.8) 100%);">
            ${inf.avatar}
          </div>
          <div class="card-title-group">
            <h3>${inf.name}</h3>
            <p>${inf.handle}</p>
          </div>
        </div>
        
        <div class="card-niche">
          <span class="badge ${inf.nicheClass}">${inf.niche}</span>
        </div>
      </div>
      
      <div class="card-stats">
        <div class="stat-item">
          <span class="label">Followers</span>
          <span class="value">${inf.followers}</span>
        </div>
        <div class="stat-item">
          <span class="label">Eng. Rate</span>
          <span class="value">${inf.engagement}</span>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => openInfluencerModal(inf));
    container.appendChild(card);
  });
}

function openInfluencerModal(inf) {
  const modal = document.getElementById('influencer-modal');
  
  document.getElementById('modal-avatar').textContent = inf.avatar;
  document.getElementById('modal-inf-name').textContent = inf.name;
  document.getElementById('modal-inf-handle').textContent = inf.handle;
  
  const tagsContainer = document.getElementById('modal-inf-tags');
  tagsContainer.innerHTML = `<span class="badge ${inf.nicheClass}">${inf.niche}</span>`;
  
  document.getElementById('modal-stat-followers').textContent = inf.followers;
  document.getElementById('modal-stat-er').textContent = inf.engagement;
  document.getElementById('modal-stat-audience').textContent = inf.audience;
  
  document.getElementById('modal-rationale').textContent = inf.rationale;
  document.getElementById('modal-role').textContent = inf.role;
  document.getElementById('modal-concept').textContent = inf.concept;
  
  modal.classList.add('active');
}

function closeModal() {
  document.getElementById('influencer-modal').classList.remove('active');
}

// ==========================================================================
// 8. REELS STORYBOARD CONTROLLER
// ==========================================================================

function initStoryboards() {
  const selector = document.querySelector('.storyboard-selector');
  selector.innerHTML = '';
  
  storyboards.forEach((sb, idx) => {
    const btn = document.createElement('button');
    btn.className = `sb-select-btn ${idx === state.activeStoryboardIndex ? 'active' : ''}`;
    btn.setAttribute('data-sb', idx);
    btn.innerHTML = `
      <span class="sb-title">Concept ${idx + 1}: ${idx === 0 ? 'Transition Loop' : idx === 1 ? 'Styling Tips' : 'Street Test'}</span>
      <span class="sb-subtitle">"${sb.conceptName.split(' (')[0]}"</span>
    `;
    
    btn.addEventListener('click', () => {
      // Set active concept
      state.activeStoryboardIndex = idx;
      state.activeFrameIndex = 0;
      
      // Update buttons active class
      const btns = document.querySelectorAll('.sb-select-btn');
      btns.forEach((b, i) => b.classList.toggle('active', i === idx));
      
      renderStoryboardFrame();
    });
    
    selector.appendChild(btn);
  });
  
  renderStoryboardFrame();
}

function renderStoryboardFrame() {
  const sb = storyboards[state.activeStoryboardIndex];
  const frame = sb.frames[state.activeFrameIndex];
  
  // Update Frame number
  document.getElementById('sb-frame-num').textContent = state.activeFrameIndex + 1;
  
  // Render visual description in mockup simulator
  document.getElementById('sb-visual-desc').textContent = frame.visual;
  
  // Render details
  document.getElementById('sb-camera-action').textContent = frame.camera;
  document.getElementById('sb-audio-dir').textContent = frame.audio;
  document.getElementById('sb-text-overlay').textContent = frame.text;
  
  // Render dots
  const dotsContainer = document.getElementById('sb-indicator-dots');
  dotsContainer.innerHTML = '';
  sb.frames.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = `sb-dot ${i === state.activeFrameIndex ? 'active' : ''}`;
    dot.addEventListener('click', () => {
      state.activeFrameIndex = i;
      renderStoryboardFrame();
    });
    dotsContainer.appendChild(dot);
  });
  
  if (window.lucide) window.lucide.createIcons();
}

function nextStoryboardFrame() {
  const sb = storyboards[state.activeStoryboardIndex];
  if (state.activeFrameIndex < sb.frames.length - 1) {
    state.activeFrameIndex++;
    renderStoryboardFrame();
    resetTimelineProgress();
  } else {
    // If playing, loop back to frame 1
    if (state.storyboardPlaying) {
      state.activeFrameIndex = 0;
      renderStoryboardFrame();
      resetTimelineProgress();
    }
  }
}

function prevStoryboardFrame() {
  if (state.activeFrameIndex > 0) {
    state.activeFrameIndex--;
    renderStoryboardFrame();
    resetTimelineProgress();
  }
}

// Auto Play Logic for Storyboard
let storyboardTimer = null;
let timelineTimer = null;
let timelineProgressVal = 0;

function toggleStoryboardPlay() {
  const playBtn = document.getElementById('btn-sb-play');
  if (state.storyboardPlaying) {
    // Pause
    stopStoryboardPlay();
  } else {
    // Play
    state.storyboardPlaying = true;
    playBtn.innerHTML = '<i data-lucide="pause"></i> Pause';
    if (window.lucide) window.lucide.createIcons();
    playBtn.style.color = 'var(--text-main)';
    playBtn.style.backgroundColor = 'var(--primary-coral)';
    startStoryboardPlayCycle();
  }
}

function stopStoryboardPlay() {
  const playBtn = document.getElementById('btn-sb-play');
  state.storyboardPlaying = false;
  playBtn.innerHTML = '<i data-lucide="play"></i> Auto Play';
  if (window.lucide) window.lucide.createIcons();
  playBtn.style.color = 'var(--primary-coral)';
  playBtn.style.backgroundColor = 'rgba(255, 122, 89, 0.1)';
  
  clearInterval(storyboardTimer);
  clearInterval(timelineTimer);
  document.getElementById('sb-timeline-progress').style.width = '0%';
}

function startStoryboardPlayCycle() {
  clearInterval(storyboardTimer);
  clearInterval(timelineTimer);
  timelineProgressVal = 0;
  
  const totalDuration = 3000; // 3 seconds per frame
  const intervalStep = 100;
  const progressStep = (intervalStep / totalDuration) * 100;
  
  timelineTimer = setInterval(() => {
    timelineProgressVal += progressStep;
    if (timelineProgressVal > 100) timelineProgressVal = 100;
    document.getElementById('sb-timeline-progress').style.width = `${timelineProgressVal}%`;
  }, intervalStep);

  storyboardTimer = setInterval(() => {
    timelineProgressVal = 0;
    nextStoryboardFrame();
  }, totalDuration);
}

function resetTimelineProgress() {
  if (state.storyboardPlaying) {
    startStoryboardPlayCycle();
  } else {
    document.getElementById('sb-timeline-progress').style.width = '0%';
  }
}

// Interactive Budget & ROI Calculator Logic
function initCalculator() {
  const slInfluencer = document.getElementById('slider-influencer');
  const slPaid = document.getElementById('slider-paid');
  const slExperiential = document.getElementById('slider-experiential');
  
  if (!slInfluencer) return;
  
  const updateCalc = () => {
    const valInf = parseInt(slInfluencer.value);
    const valPaid = parseInt(slPaid.value);
    const valExp = parseInt(slExperiential.value);
    
    // Update labels
    document.getElementById('val-influencer-budget').textContent = `$${valInf.toLocaleString()}`;
    document.getElementById('val-paid-budget').textContent = `$${valPaid.toLocaleString()}`;
    document.getElementById('val-experiential-budget').textContent = `$${valExp.toLocaleString()}`;
    
    // Calculations
    const total = valInf + valPaid + valExp;
    const reach = ((valInf * 70) + (valPaid * 190) + (valExp * 38)) / 1000000;
    const conversions = (valInf * 0.5) + (valPaid * 3.1) + (valExp * 0.3);
    const roi = (conversions * 4) / total;
    
    // Update UI display
    document.getElementById('calc-total-budget').textContent = `$${total.toLocaleString()}`;
    document.getElementById('calc-reach').textContent = `${reach.toFixed(2)}M`;
    document.getElementById('calc-roi').textContent = `${roi.toFixed(1)}x`;
  };
  
  slInfluencer.addEventListener('input', updateCalc);
  slPaid.addEventListener('input', updateCalc);
  slExperiential.addEventListener('input', updateCalc);
  
  // Initial run
  updateCalc();
}

// ==========================================================================
// 9. AUXILIARY UTILITIES & DUMMY HANDLERS
// ==========================================================================

function initColorSwatches() {
  const swatches = document.querySelectorAll('.color-swatch');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      const hex = swatch.getAttribute('data-hex');
      navigator.clipboard.writeText(hex).then(() => {
        swatch.classList.add('copied');
        setTimeout(() => {
          swatch.classList.remove('copied');
        }, 1500);
      });
    });
  });
}

function handleDownload() {
  alert('Preparing presentation PDF for export... \nThis will compile the Strategy Deck slides into a clean print-ready format. Please use the browser print dialog (Ctrl+P) and select "Save as PDF" for the local copy.');
  window.print();
}
