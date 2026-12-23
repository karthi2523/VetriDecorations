import type { GalleryCategory, GalleryItem } from '../types';

const assets = import.meta.glob<string>('../assets/images/client/*/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

function makeLook(path: string, category: GalleryItem['category'], title: string, description: string, widths: number[], height: number, palette: string[]): GalleryItem {
  const url = (width: number) => assets[`../assets/images/client/${path}-${width}.webp`];
  return {
    id: path.split('/')[1],
    category,
    title,
    description,
    alt: description,
    subtitle: category + ' decoration',
    palette,
    image: url(widths[widths.length - 1]),
    width: widths[widths.length - 1],
    height,
    srcSet: widths.map(width => `${url(width)} ${width}w`).join(', '),
  };
}

export const clientLooks = {
  'wedding-mandap': makeLook("wedding/wedding-mandap", "Wedding", "Gilded temple mandap", "Red and white garlands loop between carved gold pillars above a red patterned carpet.", [500, 900, 1600, 2400], 1187, ["#ac885f", "#a25b3c", "#5f3f29", "#cbb58a"]),
  'garden-stage': makeLook("reception/garden-stage", "Reception", "Sculpted white curves", "Sweeping white panels rise behind an ivory settee and banks of orange, violet and red flowers.", [500, 900, 1600, 2400], 1092, ["#766e4a", "#5d4531", "#302f24", "#c4bbac"]),
  'ivory-arches': makeLook("reception/ivory-arches", "Reception", "Ivory floral arches", "Three gold arches outlined in white flowers frame a white sofa against glowing pleated drapes.", [500, 900, 1600, 2400], 1092, ["#83925e", "#f3edd9", "#bcbc91", "#545f36"]),
  'waterside-flowers': makeLook("outdoor/waterside-flowers", "Outdoor", "Flowers by the water", "Yellow petal circles and brass vessels lead to a yellow and white flower wall beside the water.", [500, 900, 1600, 2400], 1092, ["#c8ccd5", "#a99a71", "#504b37", "#bdbfba"]),
  'courtyard-stage': makeLook("wedding/courtyard-stage", "Wedding", "Courtyard ceremony stage", "Carved pillars, banana plants and strands of flowers flank dark double doors and a wooden bench.", [500, 900, 1200], 675, ["#b59979", "#623729", "#87694d", "#d7c7ad"]),
  'flower-urns': makeLook("floral/flower-urns", "Floral", "Violet and white urns", "Clusters of violet and white flowers spill from fluted urns of different heights.", [500, 900, 1600], 728, ["#91877f", "#7c7369", "#635b52", "#b9bab8"]),
  'canopied-walkway': makeLook("entrance/canopied-walkway", "Entrance", "Canopied welcome walk", "White curtains, chandeliers and a leafy canopy frame a long red carpet.", [500, 900, 1600], 3516, ["#933526", "#6f5e3a", "#462b22", "#91a369"]),
  'gold-balloon-stage': makeLook("birthday/gold-balloon-stage", "Birthday", "Black and gold birthday stage", "A black, gold and white balloon garland surrounds a glowing birthday sign and tiered display stands.", [500, 900, 1284], 844, ["#9e7f41", "#bea156", "#d6c8a8", "#673324"]),
  'garden-wall': makeLook("reception/garden-wall", "Reception", "Chandeliers and greenery", "A green flower wall sits between mauve curtains, framed mirrors and hanging chandeliers.", [500, 900, 1600, 2400], 1214, ["#cecdcb", "#6d6655", "#4d453b", "#a0968b"]),
  'garlanded-doors': makeLook("floral/garlanded-doors", "Floral", "Garlanded wooden doors", "White garlands hang above dark wooden doors between banana leaves, purple flowers and brass lamps.", [500, 900, 1600], 3516, ["#5c6436", "#514937", "#3d3021", "#a9a06d"]),
  'petal-wall': makeLook("reception/petal-wall", "Reception", "Ivory petal wall", "An ivory flower wall and green panels frame a pale sofa under a canopy of red and white blooms.", [500, 900, 1600], 792, ["#726849", "#dbc6a7", "#3e3b1f", "#af986f"]),
  'lavender-stage': makeLook("reception/lavender-stage", "Reception", "Lavender floral frames", "Lavender rectangular frames surround a cream settee beneath a dense fringe of greenery.", [500, 900, 1600], 847, ["#979893", "#797971", "#c0c1c4", "#4c4839"]),
  'floral-passage': makeLook("entrance/floral-passage", "Entrance", "A passage of floral hoops", "A mirrored passage repeats rings of white and purple flowers along the walkway.", [500, 900, 1600], 3501, ["#554c44", "#b9b29f", "#322d2c", "#827461"]),
  'pendant-stage': makeLook("lighting/pendant-stage", "Lighting", "Pendant-lit stage", "Hanging bulbs illuminate greenery and stepped ivory fluting above a brown sofa.", [500, 900, 1600], 728, ["#201e1e", "#998867", "#c3b28f", "#5f5139"]),
  'rose-panels': makeLook("reception/rose-panels", "Reception", "Rose and gold panels", "Pink patterned panels flank gold doors above a grey sofa and bright flower stands.", [500, 900, 1600], 728, ["#ad9f85", "#9c8b73", "#cbc7ae", "#7b665d"]),
  'garland-arch': makeLook("entrance/garland-arch", "Entrance", "Garlanded gateway", "Red, white and yellow garlands wrap the posts and hang in loops above a sunlit entrance.", [500, 900, 1440], 3200, ["#747167", "#87aecf", "#544636", "#859195"]),
  'peacock-backdrop': makeLook("floral/peacock-backdrop", "Floral", "Peacocks and garlands", "Two green peacock motifs flank gold panels above a ceremonial seat and patterned carpet.", [500, 900, 1440], 3200, ["#523520", "#c1b6a4", "#947654", "#883f30"]),
  'white-floral-ring': makeLook("floral/white-floral-ring", "Floral", "White floral ring", "An open circle of white flowers and foliage frames two white chairs against a patterned backdrop.", [500, 900, 1080], 649, ["#d9d7d0", "#eeedea", "#74715d", "#bbb8a7"]),
  'floral-canopy': makeLook("reception/floral-canopy", "Reception", "Suspended floral canopy", "A circular canopy of white flowers hangs above a sofa between illuminated gold arches.", [500, 900, 1600], 728, ["#211f15", "#cfb68e", "#988262", "#5e4930"]),
  'violet-balloon-stage': makeLook("birthday/violet-balloon-stage", "Birthday", "Violet birthday balloons", "Violet and lilac balloons border fairy lights and a birthday sign above gold display stands.", [500, 900, 1116], 804, ["#9e7c57", "#d8c9b4", "#6d4148", "#bba184"]),
  'suspended-baskets': makeLook("floral/suspended-baskets", "Floral", "Suspended flower baskets", "Layered hanging flower baskets and strands of blossoms surround a dark wooden bench.", [500, 900, 1600], 728, ["#d1cbb8", "#2b241a", "#a7a28c", "#736c54"]),
  'gold-draped-stage': makeLook("reception/gold-draped-stage", "Reception", "Gold drapes and rose arches", "Overhead swags meet above a crimson settee, floral arches and a suspended canopy of greenery.", [500, 900, 1600], 728, ["#b1966e", "#867056", "#d9c096", "#4a3c2b"]),
  'bird-sculptures': makeLook("floral/bird-sculptures", "Floral", "Birds among the flowers", "White bird sculptures and orange deer figures rise above yellow flowers around a pink arched backdrop.", [500, 900, 1600], 728, ["#816444", "#bfa781", "#a48864", "#4f3420"]),
  'green-draped-hall': makeLook("lighting/green-draped-hall", "Lighting", "Green-lit passage", "Green uplighting washes across gathered fabric above a reflective indoor walkway.", [500, 900, 1600], 3516, ["#616e1d", "#bbe263", "#514712", "#829b33"]),
  'ivory-flower-frame': makeLook("reception/ivory-flower-frame", "Reception", "Ivory flower frame", "Trailing greenery and pale flowers border an ivory seating area above rounded white steps.", [500, 900, 1439], 1054, ["#bdb3b7", "#9f9897", "#d8cecd", "#52554f"]),
  'lavender-drapery': makeLook("reception/lavender-drapery", "Reception", "Lavender and brass", "A cream settee sits beneath a floral border between lavender drapes and tall brass lamps.", [500, 900, 1600], 842, ["#825441", "#c4b0a2", "#9a837b", "#3c3426"]),
  'violet-fan-stage': makeLook("reception/violet-fan-stage", "Reception", "Violet fan backdrop", "Illuminated violet panels spread behind an asymmetric chaise and a border of white flowers.", [500, 900, 1600], 1137, ["#796b5b", "#cdbb8c", "#444133", "#9f8e88"]),
  'stepped-lights': makeLook("lighting/stepped-lights", "Lighting", "Stepped bands of light", "Floral garlands trace stepped ivory panels on either side of a dark blue centrepiece.", [500, 900, 1600], 837, ["#524648", "#776e5e", "#d0c5ac", "#3d2d36"]),
  'blush-drapes': makeLook("reception/blush-drapes", "Reception", "Blush draped stage", "Soft blush curtains fall behind a cream sofa and two sweeping arrangements of pale flowers.", [500, 778], 559, ["#bf9b83", "#a78268", "#d9bda9", "#6a4e3a"]),
};

// Retain source mappings while client publication approval is pending.
const pendingApproval = new Set(['floral-passage', 'canopied-walkway', 'ivory-arches', 'floral-canopy', 'gold-draped-stage']);
export const galleryItems = Object.values(clientLooks).filter(item => !pendingApproval.has(item.id));
export const galleryCategories: GalleryCategory[] = ['All', ...new Set(galleryItems.map(item => item.category))];
export const heroSlides = [
  clientLooks['wedding-mandap'],
  clientLooks['garden-wall'],
  clientLooks['waterside-flowers'],
  clientLooks['ivory-flower-frame'],
];
