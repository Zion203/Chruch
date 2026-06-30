// Bilingual UI string table + helpers. Content (posts) carries its own
// en/ta pair; this table is only for chrome/labels.

import type { ContentType, Lang } from "./types";

export const STRINGS = {
  app_name: { en: "CSI St. John's Church", ta: "சி.எஸ்.ஐ. செயின்ட் ஜான்ஸ் ஆலயம்" },
  app_locality: { en: "Perungalathur", ta: "பெருங்களத்தூர்" },
  welcome: {
    en: "All are warmly welcome.",
    ta: "அனைவரும் அன்புடன் வரவேற்கப்படுகிறீர்கள்.",
  },

  nav_feed: { en: "Feed", ta: "செய்திகள்" },
  nav_schedule: { en: "Schedule", ta: "நேர அட்டவணை" },
  nav_add: { en: "Post", ta: "இடுகை" },
  admin_link: { en: "Admin", ta: "நிர்வாகம்" },

  verse_of_day: { en: "Verse of the day", ta: "இன்றைய வசனம்" },

  filter_all: { en: "All", ta: "அனைத்தும்" },
  filter_group: { en: "Filter posts by category", ta: "வகை வாரியாக வடிகட்டு" },
  nav_primary: { en: "Primary", ta: "முதன்மை வழிசெலுத்தல்" },
  feed_heading: { en: "Parish noticeboard", ta: "ஆலய அறிவிப்புப் பலகை" },
  type_update: { en: "Update", ta: "பதிவு" },
  type_verse: { en: "Bible Verse", ta: "வேதவசனம்" },
  type_service: { en: "Service Schedule", ta: "ஆராதனை நேரம்" },
  type_event: { en: "Event", ta: "நிகழ்வு" },
  type_announcement: { en: "Announcement", ta: "அறிவிப்பு" },
  type_notification: { en: "Notification", ta: "அறிவித்தல்" },

  pinned_label: { en: "Pinned", ta: "முதன்மை" },
  urgent_label: { en: "Urgent", ta: "அவசரம்" },

  empty_feed_title: { en: "Nothing posted yet", ta: "இன்னும் எதுவும் இடப்படவில்லை" },
  empty_feed_body: {
    en: "New notices from the parish will appear here.",
    ta: "ஆலயத்தின் புதிய அறிவிப்புகள் இங்கே தோன்றும்.",
  },
  empty_filter: { en: "No posts in this category yet.", ta: "இந்தப் பிரிவில் இன்னும் இடுகைகள் இல்லை." },
  empty_schedule: { en: "No service times posted yet.", ta: "ஆராதனை நேரங்கள் இன்னும் இடப்படவில்லை." },

  back: { en: "Back", ta: "பின்செல்" },
  toggle_language: { en: "Switch language", ta: "மொழியை மாற்று" },
  lang_en: { en: "English", ta: "English" },
  lang_ta: { en: "தமிழ்", ta: "தமிழ்" },
  toggle_theme: { en: "Switch theme", ta: "தீம் மாற்று" },
  theme_light: { en: "Light", ta: "வெளிச்சம்" },
  theme_dark: { en: "Dark", ta: "இருள்" },
  theme_system: { en: "System", ta: "சாதனம்" },

  add_to_calendar: { en: "Add to calendar", ta: "நாட்காட்டியில் சேர்" },
  open_in_maps: { en: "Open in Maps", ta: "வரைபடத்தில் திற" },
  read_more: { en: "Read more", ta: "மேலும் படிக்க" },
  share: { en: "Share", ta: "பகிர்" },

  weekday_sun: { en: "Sunday", ta: "ஞாயிறு" },
  weekday_mon: { en: "Monday", ta: "திங்கள்" },
  weekday_tue: { en: "Tuesday", ta: "செவ்வாய்" },
  weekday_wed: { en: "Wednesday", ta: "புதன்" },
  weekday_thu: { en: "Thursday", ta: "வியாழன்" },
  weekday_fri: { en: "Friday", ta: "வெள்ளி" },
  weekday_sat: { en: "Saturday", ta: "சனி" },

  admin_title: { en: "Parish admin", ta: "ஆலய நிர்வாகம்" },
  admin_subtitle: {
    en: "Post and edit notices. No login — please be careful.",
    ta: "அறிவிப்புகளை இடவும் திருத்தவும். உள்நுழைவு இல்லை — கவனமாக இருக்கவும்.",
  },
  admin_new: { en: "New post", ta: "புதிய இடுகை" },
  admin_edit: { en: "Edit post", ta: "இடுகையைத் திருத்து" },
  admin_list_title: { en: "All posts", ta: "அனைத்து இடுகைகள்" },
  admin_empty: { en: "No posts yet. Create the first one.", ta: "இன்னும் இடுகைகள் இல்லை. முதலாவதை உருவாக்கவும்." },

  field_type: { en: "Post type", ta: "இடுகை வகை" },
  field_title_en: { en: "Title (English)", ta: "தலைப்பு (ஆங்கிலம்)" },
  field_title_ta: { en: "Title (Tamil)", ta: "தலைப்பு (தமிழ்)" },
  field_verse_en: { en: "Verse text (English)", ta: "வசனம் (ஆங்கிலம்)" },
  field_verse_ta: { en: "Verse text (Tamil)", ta: "வசனம் (தமிழ்)" },
  field_reference_en: { en: "Reference (English)", ta: "குறிப்பு (ஆங்கிலம்)" },
  field_reference_ta: { en: "Reference (Tamil)", ta: "குறிப்பு (தமிழ்)" },
  field_body_en: { en: "Body (English)", ta: "விவரம் (ஆங்கிலம்)" },
  field_body_ta: { en: "Body (Tamil)", ta: "விவரம் (தமிழ்)" },
  field_date: { en: "Date", ta: "தேதி" },
  field_end_date: { en: "End date", ta: "முடிவு தேதி" },
  field_time: { en: "Time", ta: "நேரம்" },
  field_end_time: { en: "End time", ta: "முடிவு நேரம்" },
  field_time_hint: { en: "For multiple services, separate with commas", ta: "பல ஆராதனைகளுக்கு கமாவால் பிரிக்கவும்" },
  field_weekday: { en: "Weekday", ta: "வாரநாள்" },
  field_location_en: { en: "Location (English)", ta: "இடம் (ஆங்கிலம்)" },
  field_location_ta: { en: "Location (Tamil)", ta: "இடம் (தமிழ்)" },
  field_mapurl: { en: "Map link", ta: "வரைபட இணைப்பு" },
  field_pinned: { en: "Pin to top", ta: "மேலே நிறுத்து" },
  field_notify: { en: "Mark as urgent", ta: "அவசரம் எனக் குறி" },
  field_image: { en: "Photo", ta: "புகைப்படம்" },
  field_image_add: { en: "Add a photo", ta: "புகைப்படம் சேர்" },
  field_image_change: { en: "Change photo", ta: "புகைப்படத்தை மாற்று" },
  field_image_remove: { en: "Remove photo", ta: "புகைப்படத்தை நீக்கு" },
  field_image_loading: { en: "Processing photo…", ta: "புகைப்படம் தயாராகிறது…" },

  btn_save: { en: "Save post", ta: "இடுகையைச் சேமி" },
  btn_cancel: { en: "Cancel", ta: "ரத்து செய்" },
  btn_delete: { en: "Delete", ta: "நீக்கு" },
  btn_preview: { en: "Preview", ta: "முன்னோட்டம்" },
  btn_edit: { en: "Edit", ta: "திருத்து" },
  btn_load_samples: { en: "Load sample posts", ta: "மாதிரி இடுகைகளை ஏற்று" },
  btn_export: { en: "Download posts.json", ta: "posts.json பதிவிறக்கு" },
  btn_discard_local: { en: "Discard local changes", ta: "உள்ளூர் மாற்றங்களை நீக்கு" },
  local_changes_note: {
    en: "You have unpublished changes on this device. Download posts.json, replace the file in your project, and push to publish to everyone.",
    ta: "இந்தச் சாதனத்தில் வெளியிடப்படாத மாற்றங்கள் உள்ளன. posts.json-ஐப் பதிவிறக்கி, உங்கள் திட்டத்தில் உள்ள கோப்பை மாற்றி, அனைவருக்கும் வெளியிட push செய்யவும்.",
  },
  no_local_changes_note: {
    en: "Showing the published posts. Edits here stay on this device until you download posts.json and push it.",
    ta: "வெளியிடப்பட்ட இடுகைகள் காண்பிக்கப்படுகின்றன. நீங்கள் posts.json-ஐப் பதிவிறக்கி push செய்யும் வரை, இங்குள்ள மாற்றங்கள் இந்தச் சாதனத்தில் மட்டுமே இருக்கும்.",
  },

  confirm_delete: { en: "Delete this post? This cannot be undone.", ta: "இந்த இடுகையை நீக்கவா? இதை மீட்க முடியாது." },
  confirm_discard: {
    en: "Discard your local changes and revert to the published posts?",
    ta: "உங்கள் உள்ளூர் மாற்றங்களை நீக்கி, வெளியிடப்பட்ட இடுகைகளுக்கு மீளவா?",
  },
  validation_missing: { en: "Please fill both Tamil and English before saving.", ta: "சேமிக்கும் முன் தமிழ் மற்றும் ஆங்கிலம் இரண்டையும் நிரப்பவும்." },
  validation_partial: { en: "This post is missing one language.", ta: "இந்த இடுகையில் ஒரு மொழி விடுபட்டுள்ளது." },
  toast_saved: { en: "Post saved", ta: "இடுகை சேமிக்கப்பட்டது" },
  toast_deleted: { en: "Post deleted", ta: "இடுகை நீக்கப்பட்டது" },
  toast_link_copied: { en: "Link copied", ta: "இணைப்பு நகலெடுக்கப்பட்டது" },
  select_placeholder: { en: "Choose…", ta: "தேர்ந்தெடுக்கவும்…" },

  admin_pin_label: { en: "Enter admin PIN", ta: "நிர்வாக கடவெண்ணை உள்ளிடவும்" },
  admin_pin_wrong: { en: "Incorrect PIN. Please try again.", ta: "தவறான கடவெண். மீண்டும் முயற்சிக்கவும்." },
  admin_unlock: { en: "Unlock", ta: "திற" },
  admin_lock: { en: "Lock admin", ta: "நிர்வாகத்தைப் பூட்டு" },
  admin_gate_note: {
    en: "This area is for parish administrators only.",
    ta: "இந்தப் பகுதி ஆலய நிர்வாகிகளுக்கு மட்டுமே.",
  },
  admin_email: { en: "Email", ta: "மின்னஞ்சல்" },
  admin_password: { en: "Password", ta: "கடவுச்சொல்" },
  admin_signin: { en: "Sign in", ta: "உள்நுழை" },
  admin_signout: { en: "Sign out", ta: "வெளியேறு" },
  admin_signin_wrong: { en: "Wrong email or password.", ta: "தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்." },
  saving: { en: "Saving…", ta: "சேமிக்கிறது…" },
  save_failed: { en: "Couldn't save — check your connection.", ta: "சேமிக்க முடியவில்லை — இணைப்பைச் சரிபார்க்கவும்." },
  live_note: {
    en: "Connected. Changes you make here are saved live for everyone.",
    ta: "இணைக்கப்பட்டது. நீங்கள் செய்யும் மாற்றங்கள் அனைவருக்கும் உடனடியாகப் பதியப்படும்.",
  },

  visit_us: { en: "Visit us", ta: "எங்களை சந்திக்க" },
  parish_address: {
    en: "Balaji St, Srinivasa Nagar, New Perungalathur, Tamil Nadu 600063",
    ta: "பாலாஜி தெரு, ஸ்ரீனிவாச நகர், புது பெருங்களத்தூர், தமிழ்நாடு 600063",
  },
} as const;

export type StringKey = keyof typeof STRINGS;

export function t(key: StringKey, lang: Lang): string {
  return STRINGS[key][lang];
}

const WEEKDAY_KEYS: StringKey[] = [
  "weekday_sun",
  "weekday_mon",
  "weekday_tue",
  "weekday_wed",
  "weekday_thu",
  "weekday_fri",
  "weekday_sat",
];

export function weekdayName(weekday: number, lang: Lang): string {
  return t(WEEKDAY_KEYS[((weekday % 7) + 7) % 7], lang);
}

export function typeLabel(type: ContentType, lang: Lang): string {
  const map: Record<ContentType, StringKey> = {
    update: "type_update",
    verse: "type_verse",
    service: "type_service",
    event: "type_event",
    announcement: "type_announcement",
    notification: "type_notification",
  };
  return t(map[type], lang);
}

/** Pick a bilingual value, falling back to the other language if blank. */
export function pick(value: { en: string; ta: string }, lang: Lang): string {
  const primary = value[lang]?.trim();
  if (primary) return primary;
  const other = lang === "en" ? value.ta : value.en;
  return other?.trim() ?? "";
}
