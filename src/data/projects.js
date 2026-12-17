/*
  HOW TO ADD REAL WORK
  1. Put the image or video in /public/projects, e.g. /public/projects/fest-poster.jpg
  2. Fill in `image` (or `video`) below. The placeholder disappears by itself.
  3. To add another project, copy one block and change its `id`.

  id          unique name
  title       project title
  description short description
  tags        category tags
  format      placeholder drawing: post | poster | event | reel | video | campaign
  size        size printed on the placeholder
  image       'projects/file.jpg'
  video       'projects/file.mp4' (if set with `image`, the image is the cover)
  alt         describes the image for people using screen readers
  link        full URL of the live post, reel or page (optional)
  linkLabel   text for that link (optional)
*/
export const projects = [
  {
    id: 'social-posts',
    title: 'Social Media Post Designs',
    description: 'Feed posts and carousels that make club news quick to read and easy to share.',
    tags: ['Instagram', 'Post design', 'Canva'],
    format: 'post',
    size: '1080 × 1350',
    image: '',
    video: '',
    alt: '',
    link: '',
  },
  {
    id: 'promo-posters',
    title: 'Promotional Posters',
    description: 'Posters with one clear message, built to be understood at a glance.',
    tags: ['Poster', 'Promotion', 'Layout'],
    format: 'poster',
    size: 'A3 portrait',
    image: '',
    video: '',
    alt: '',
    link: '',
  },
  {
    id: 'event-creatives',
    title: 'Event Creatives',
    description: 'Announcement, reminder and event-day visuals that share one look.',
    tags: ['Events', 'Student clubs', 'Creative'],
    format: 'event',
    size: '1080 × 1080',
    image: '',
    video: '',
    alt: '',
    link: '',
  },
  {
    id: 'reels',
    title: 'Instagram Reels',
    description: 'Short vertical edits paced for the feed, from event moments to announcements.',
    tags: ['Reels', 'Short-form', 'CapCut'],
    format: 'reel',
    size: '1080 × 1920',
    image: '',
    video: '',
    alt: '',
    link: '',
  },
  {
    id: 'video-editing',
    title: 'Video Editing Projects',
    description: 'Cuts, captions, music and transitions brought together into one story.',
    tags: ['Video', 'Editing', 'VN Video Editor'],
    format: 'video',
    size: '1920 × 1080',
    image: '',
    video: '',
    alt: '',
    link: '',
  },
  {
    id: 'campaign-creatives',
    title: 'Campaign Creatives',
    description: 'One idea carried across a story, a post and a banner.',
    tags: ['Campaign', 'Brand communication', 'Multi-format'],
    format: 'campaign',
    size: 'Story, post and banner',
    image: '',
    video: '',
    alt: '',
    link: '',
  },
];
