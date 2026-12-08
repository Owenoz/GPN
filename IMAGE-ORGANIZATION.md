# GPN Digital GenZ - Authentic Image Organization

This document describes the organization and categorization of authentic program photos integrated into the website.

## Image Directory Structure

```
public/images/
├── outreach/          # Community partnership photos (5 images)
├── programs/          # Program activities (13 images)
├── team/              # Team and founder photos (4 images)
├── events/            # Community events (5 images)
├── activism/          # Advocacy campaigns (3 images)
├── hero/              # Hero section candidates (3 images)
└── gallery/           # Additional gallery images (7 images)
```

## Detailed Image Catalog

### 📍 Outreach Partners (5 photos)

**Sanyu Babies' Home Partnership**
- `sanyu-babies-home-visit-1.webp` - Team visit to Sanyu Babies' Home
- `sanyu-babies-home-visit-2.webp` - Outreach activities with children
- `sanyu-babies-home-visit-3.webp` - Educational session at the home

**Ssebulo Foundation Bulando**
- `christmas-outreach-ssebulo.webp` - Christmas outreach program poster/event

**Community Giveback**
- `community-giveback-1.webp` - Distribution event in community

### 💻 Programs in Action (13 photos)

**Computer Training**
- `computer-training-1.webp` - Digital skills training session
- `computer-training-2.webp` - Participants learning computer skills

**Holiday Program Activities**
- `holiday-baking-1.webp` - Baking workshop session
- `holiday-baking-2.webp` - Participants in baking class
- `holiday-bottle-crafts-1.webp` - Creative bottle crafts workshop
- `holiday-bottle-crafts-2.webp` - Finished bottle craft projects
- `holiday-group-photo.webp` - Group photo from holiday program

**Sports & Wellness**
- `netball-team-1.webp` - GPN netball team members
- `netball-team-2.webp` - Netball practice/game

**Performing Arts**
- `dance-performance-1.webp` - Dance showcase
- `dance-performance-2.webp` - Performance moment

**Handmade Crafts**
- `handmade-beaded-crafts.webp` - Beaded jewelry and crafts
- `handmade-sandals.webp` - Handmade sandals by participants

### 👥 Team & Founder (4 photos)

- `founder-madam-cissy.webp` - Portrait of Madam Cissy, founder
- `team-member-1.webp` - Team member portrait
- `team-gpn-shirts-1.webp` - Team members in official GPN shirts
- `team-gpn-shirts-2.webp` - Additional team photo in GPN shirts

### 🎉 Events & Community Outreach (5 photos)

**Community Distribution Events**
- `community-distribution-1.webp` - Supplies distribution to community
- `community-distribution-2.webp` - Community members receiving support
- `community-distribution-3.webp` - Distribution event moment
- `community-children-1.webp` - Children at community event
- `community-children-2.webp` - Community youth engagement

### ✊ Activism & Advocacy (3 photos)

**16 Days of Activism Against Gender Violence Campaign**
- `16-days-activism-poster-1.webp` - Campaign poster/materials
- `16-days-activism-poster-2.webp` - Advocacy materials
- `activism-campaign-materials.webp` - Additional campaign content

### 🌟 Hero Section Candidates (3 photos)

- `girls-coding-night.webp` - **Currently used as main hero image**
- `group-workshop-1.webp` - Group training session
- `group-workshop-2.webp` - Workshop participants

## Website Integration

### Sections Using Authentic Images

1. **Hero Section** (`src/components/sections/Hero.jsx`)
   - Uses: `hero/girls-coding-night.webp`

2. **About Section** (`src/components/sections/About.jsx`)
   - Uses: Computer training photos

3. **Founder Section** (`src/components/sections/Founder.jsx`)
   - Uses: `team/founder-madam-cissy.webp`

4. **Girl Power/Initiatives Section** (`src/components/sections/GirlPower.jsx`)
   - Uses: Holiday programs, netball, crafts, team photos

5. **Outreach Section** (`src/components/sections/Outreach.jsx`) - **NEW**
   - Showcases Sanyu Babies' Home partnership
   - Ssebulo Foundation collaboration
   - Community distribution programs
   - 16 Days of Activism campaign

6. **Gallery Section** (`src/components/sections/Gallery.jsx`)
   - 12 carefully curated images from all categories
   - Organized by tags: Kampala, Outreach, Sports, Holiday Program, Arts, Community, Crafts, Advocacy, Workshop, Team, Partnership, Bootcamp

## Outreach Partnerships Documentation

### Sanyu Babies' Home
- **Type:** Regular community outreach
- **Activities:** Technology training, digital literacy, mentorship sessions
- **Impact:** Bringing digital education to children and caregivers

### Ssebulo Foundation Bulando
- **Type:** Holiday programs and seasonal outreach
- **Activities:** Christmas programs, educational supplies, community support
- **Impact:** Reaching rural communities with education and resources

### Community Distribution Programs
- **Type:** Direct community support
- **Activities:** Educational materials, technology resources, essential supplies
- **Impact:** Supporting families and children across Uganda

### 16 Days of Activism Against Gender Violence
- **Type:** Annual advocacy campaign
- **Activities:** Awareness raising, education, community mobilization
- **Impact:** Reaching communities across Uganda with critical education on preventing gender-based violence

## Programs Documented in Photos

1. **Computer Training** - Digital literacy and skills development
2. **Holiday Bootcamps** - Comprehensive multi-week programs
3. **Baking Workshops** - Life skills and entrepreneurship
4. **Bottle Crafts** - Creative recycling and arts
5. **Netball Team** - Sports and wellness activities
6. **Dance & Performing Arts** - Cultural expression and confidence building
7. **Handmade Crafts** - Beadwork, sandal making, entrepreneurship
8. **Community Outreach** - Distribution and support events
9. **Gender Violence Activism** - Advocacy and awareness campaigns

## Image Specifications

- **Source Format:** JPEG from WhatsApp transfer
- **Web Format:** WebP (created copies with .webp extension)
- **Optimization:** Original quality preserved for web use
- **Naming Convention:** Descriptive names indicating content and category
- **Alt Text:** Added to all images for accessibility

## Content Updates Made

### src/data/site.js
- ✅ Updated `hero.photo` with authentic hero image
- ✅ Updated `about.photos` with computer training images
- ✅ Updated `founder.portrait` with Madam Cissy photo
- ✅ Updated `initiatives` array with authentic program photos
- ✅ Completely rewrote `gallery` array with 12 curated authentic images
- ✅ Added new `outreach` data object with partners and campaigns
- ✅ Updated `navLinks` to include Outreach
- ✅ Updated `footerColumns` to include Outreach
- ✅ Expanded `about.paragraphs` to mention partnerships

### New Component
- ✅ Created `src/components/sections/Outreach.jsx`
- ✅ Added styling in `src/styles/sections.css`
- ✅ Integrated into `src/App.jsx`

## Photo Credits

All photos are authentic images from GPN Digital GenZ programs showing:
- Real participants in GPN programs
- Actual outreach partnerships (Sanyu Babies' Home, Ssebulo Foundation)
- Genuine program activities (computer training, sports, crafts, dance)
- Real advocacy campaigns (16 Days of Activism)
- Actual team members and founder

**Source:** GPN Digital GenZ official program photos (2026)

## Next Steps

If you need to:
1. **Add more images:** Place them in appropriate category folders
2. **Update image references:** Edit `src/data/site.js`
3. **Optimize images further:** Use ImageMagick or cwebp for smaller file sizes
4. **Add new categories:** Create folder and update components

## Technical Notes

- Original files remain in `/home/owenoz123/Desktop/imgs/`
- Copies organized in `/home/owenoz123/Desktop/GPN /website/public/images/`
- WebP versions created for all categories (currently identical to JPEG, can be optimized)
- All image paths updated to use new organized structure
- Navigation and footer updated with Outreach section links
