#!/bin/bash
# GPN Digital GenZ Image Organization Script
# This script organizes authentic program photos into categories

SOURCE="/home/owenoz123/Desktop/imgs"
TARGET="/home/owenoz123/Desktop/GPN /website/public/images"

# Clear existing organized folders (keep originals in gallery)
rm -rf "$TARGET"/{outreach,programs,team,events,activism}
mkdir -p "$TARGET"/{outreach,programs,team,events,activism,hero}

cd "$SOURCE"

# Based on the images shown, organizing by timestamp patterns:
# Earlier timestamps (17.30.xx) = Sanyu Babies Home outreach
# Middle timestamps (17.31.17) = Holiday programs (baking, crafts, sports, dance)
# Middle timestamps (17.31.18) = Computer training, team photos
# Later timestamps (17.31.3x) = Community distribution, crafts showcase
# Latest timestamps (17.33.4x) = Activism posters, Christmas outreach

echo "=== Organizing GPN Digital GenZ Photos ==="
echo ""

# OUTREACH - Sanyu Babies Home & Community Partnerships
echo "📍 OUTREACH PARTNERS"
cp "WhatsApp Image 2026-12-07 at 17.30.39 (2).jpeg" "$TARGET/outreach/sanyu-babies-home-visit-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.30.40 (1).jpeg" "$TARGET/outreach/sanyu-babies-home-visit-2.jpg"
cp "WhatsApp Image 2026-12-07 at 17.30.40.jpeg" "$TARGET/outreach/sanyu-babies-home-visit-3.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.40.jpeg" "$TARGET/outreach/christmas-outreach-ssebulo.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.40 (1).jpeg" "$TARGET/outreach/community-giveback-1.jpg"
echo "   ✓ Sanyu Babies Home partnership photos"
echo "   ✓ Ssebulo Foundation collaboration"

# PROGRAMS - Holiday Programs, Sports, Training
echo ""
echo "💻 PROGRAMS IN ACTION"
cp "WhatsApp Image 2026-12-07 at 17.31.18.jpeg" "$TARGET/programs/computer-training-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.18 (1).jpeg" "$TARGET/programs/computer-training-2.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (1).jpeg" "$TARGET/programs/holiday-baking-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (2).jpeg" "$TARGET/programs/holiday-baking-2.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (3).jpeg" "$TARGET/programs/holiday-bottle-crafts-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (4).jpeg" "$TARGET/programs/holiday-bottle-crafts-2.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (5).jpeg" "$TARGET/programs/netball-team-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (6).jpeg" "$TARGET/programs/netball-team-2.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (7).jpeg" "$TARGET/programs/dance-performance-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (8).jpeg" "$TARGET/programs/dance-performance-2.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (9).jpeg" "$TARGET/programs/holiday-group-photo.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.42.jpeg" "$TARGET/programs/handmade-beaded-crafts.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.42 (1).jpeg" "$TARGET/programs/handmade-sandals.jpg"
echo "   ✓ Computer training sessions"
echo "   ✓ Holiday program activities"
echo "   ✓ Sports (Netball team)"
echo "   ✓ Arts & crafts workshops"

# TEAM & FOUNDER
echo ""
echo "👥 TEAM & FOUNDER"
cp "WhatsApp Image 2026-12-07 at 17.31.18 (2).jpeg" "$TARGET/team/founder-madam-cissy.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.18 (3).jpeg" "$TARGET/team/team-member-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.18 (4).jpeg" "$TARGET/team/team-gpn-shirts-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.18 (5).jpeg" "$TARGET/team/team-gpn-shirts-2.jpg"
echo "   ✓ Founder portrait"
echo "   ✓ Team photos"

# EVENTS - Community Distribution
echo ""
echo "🎉 EVENTS & COMMUNITY OUTREACH"
cp "WhatsApp Image 2026-12-07 at 17.33.41.jpeg" "$TARGET/events/community-distribution-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.41 (1).jpeg" "$TARGET/events/community-distribution-2.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.41 (2).jpeg" "$TARGET/events/community-distribution-3.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.42 (2).jpeg" "$TARGET/events/community-children-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.42 (3).jpeg" "$TARGET/events/community-children-2.jpg"
echo "   ✓ Community giveback events"

# ACTIVISM - Gender Violence Campaign
echo ""
echo "✊ ACTIVISM & ADVOCACY"
cp "WhatsApp Image 2026-12-07 at 17.33.42 (4).jpeg" "$TARGET/activism/16-days-activism-poster-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.42 (5).jpeg" "$TARGET/activism/16-days-activism-poster-2.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.42 (6).jpeg" "$TARGET/activism/activism-campaign-materials.jpg"
echo "   ✓ 16 Days of Activism Against Gender Violence"

# HERO - Best hero image candidates
echo ""
echo "🌟 HERO IMAGES"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (10).jpeg" "$TARGET/hero/girls-coding-night.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (11).jpeg" "$TARGET/hero/group-workshop-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.17 (12).jpeg" "$TARGET/hero/group-workshop-2.jpg"
echo "   ✓ Potential hero section images"

# Keep remaining images in gallery
echo ""
echo "📸 GALLERY"
cp "WhatsApp Image 2026-12-07 at 17.31.17.jpeg" "$TARGET/gallery/holiday-program-group.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.35.jpeg" "$TARGET/gallery/program-activity-1.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.36.jpeg" "$TARGET/gallery/program-activity-2.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.36 (1).jpeg" "$TARGET/gallery/program-activity-3.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.43.jpeg" "$TARGET/gallery/program-materials.jpg"
cp "WhatsApp Image 2026-12-07 at 17.33.43 (1).jpeg" "$TARGET/gallery/outreach-moment.jpg"
cp "WhatsApp Image 2026-12-07 at 17.31.18 (6).jpeg" "$TARGET/gallery/team-moment.jpg"
echo "   ✓ Additional gallery images"

echo ""
echo "✅ Image organization complete!"
echo ""
echo "Summary:"
echo "  Outreach: $(ls -1 "$TARGET/outreach/"*.jpg 2>/dev/null | wc -l) photos"
echo "  Programs: $(ls -1 "$TARGET/programs/"*.jpg 2>/dev/null | wc -l) photos"
echo "  Team: $(ls -1 "$TARGET/team/"*.jpg 2>/dev/null | wc -l) photos"
echo "  Events: $(ls -1 "$TARGET/events/"*.jpg 2>/dev/null | wc -l) photos"
echo "  Activism: $(ls -1 "$TARGET/activism/"*.jpg 2>/dev/null | wc -l) photos"
echo "  Hero: $(ls -1 "$TARGET/hero/"*.jpg 2>/dev/null | wc -l) photos"
echo "  Gallery: $(ls -1 "$TARGET/gallery/"*.jpg 2>/dev/null | wc -l) photos"
