import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase as generatedClient } from "@/integrations/supabase/client";
import { tStatic } from "@/lib/i18n";
import type { Database as GeneratedDatabase } from "@/integrations/supabase/types";

/**
 * The generated Supabase types only describe the tables that existed when
 * `src/integrations/supabase/types.ts` was last generated. The admin tables
 * live in `db/admin-and-projects.sql`, so they are described here and the
 * generated client is narrowed once, instead of editing the generated file.
 */

export type UserRole = "admin" | "staff" | "student";
export type ContentStatus = "draft" | "published";
export type ModerationStatus = "visible" | "hidden";
export type EnquiryStatus = "new" | "handled";
export type RestrictionKind = "mute" | "ban";

/** An image stored in a public Storage bucket. `path` is the object path. */
export type ContentImage = { path: string; alt: string };
/** A bill-of-materials line for a project. */
export type ProjectComponent = { name: string; qty: number };

export type TableDef<Row> = {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
  Relationships: [];
};

export type ProfileRow = {
  id: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  email: string | null;
  is_active: boolean;
  deactivated_at: string | null;
  deactivated_by: string | null;
  created_at: string;
  updated_at: string;
};

export type UserRoleRow = {
  id: string;
  user_id: string;
  role: UserRole;
  created_at: string;
};

export type ContentRow = {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  description: string | null;
  category: string | null;
  level: string | null;
  duration: string | null;
  price: number | null;
  stock: number | null;
  status: ContentStatus;
  featured: boolean;
  cover_image: string | null;
  images: ContentImage[];
  sort_order: number;
  created_by: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
};

export type ProjectRow = Omit<ContentRow, "level" | "duration" | "price" | "stock"> & {
  difficulty: string | null;
  components: ProjectComponent[];
};

export type EnquiryRow = {
  id: string;
  name: string;
  email: string;
  message: string;
  status: EnquiryStatus;
  handled_at: string | null;
  handled_by: string | null;
  admin_notes: string | null;
  created_at: string;
};

export type DiscussionRow = {
  id: string;
  author_id: string;
  title: string;
  body: string | null;
  status: ModerationStatus;
  created_at: string;
  updated_at: string;
  updated_by: string | null;
};

export type CommentRow = {
  id: string;
  discussion_id: string;
  author_id: string;
  body: string;
  status: ModerationStatus;
  created_at: string;
  updated_at: string;
  updated_by: string | null;
};

export type RestrictionRow = {
  id: string;
  user_id: string;
  kind: RestrictionKind;
  reason: string | null;
  expires_at: string | null;
  created_by: string | null;
  created_at: string;
  revoked_at: string | null;
};

// Student Hub -----------------------------------------------------------------
export type HubSkillLevel = "mwanzo" | "kati" | "juu";
export type HubPostTag = "wazo" | "swali" | "tatizo" | "mradi";
export type HubProjectStatus = "wazo" | "inaendelea" | "imekamilika";
export type HubRequestStatus = "pending" | "approved" | "declined";
export type HubReportReason = "spam" | "matusi" | "udanganyifu" | "hatari" | "nyingine";
export type HubReportStatus = "open" | "reviewed" | "dismissed";
export type HubNotificationKind =
  "comment" | "reply" | "solution" | "team_request" | "team_response" | "project_update";
export type HubBoard = "community" | "tanzania";

export type HubInterestRow = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  icon: string | null;
  sort_order: number;
  created_at: string;
  /** Accepts new members. Missing (before the migration) means active. */
  is_active?: boolean;
};

/** A team is open unless an admin has switched it off. */
export const isTeamActive = (team: { is_active?: boolean | null }) => team.is_active !== false;

export type CommunityRow = {
  id: string;
  interest_id: string;
  name: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
};

export type ProfilesExtraRow = {
  user_id: string;
  bio: string | null;
  institution: string | null;
  year_of_study: string | null;
  skill_level: HubSkillLevel;
  onboarding_completed: boolean;
  primary_interest_id: string | null;
  created_at: string;
  updated_at: string;
};

export type StudentInterestRow = {
  user_id: string;
  interest_id: string;
  created_at: string;
};

export type CommunityMemberRow = {
  community_id: string;
  user_id: string;
  joined_at: string;
};

export type HubPostRow = {
  id: string;
  board: HubBoard;
  community_id: string | null;
  author_id: string;
  title: string;
  body: string;
  image_path: string | null;
  tag: HubPostTag;
  status: ModerationStatus;
  is_team_project: boolean;
  project_status: HubProjectStatus;
  created_at: string;
  updated_at: string;
  updated_by: string | null;
};

export type HubCommentRow = {
  id: string;
  post_id: string;
  author_id: string;
  parent_id: string | null;
  body: string;
  is_solution: boolean;
  status: ModerationStatus;
  created_at: string;
  updated_at: string;
  updated_by: string | null;
};

export type HubPostLikeRow = {
  post_id: string;
  user_id: string;
  created_at: string;
};

export type HubTeamRequestRow = {
  id: string;
  post_id: string;
  user_id: string;
  message: string | null;
  status: HubRequestStatus;
  created_at: string;
  responded_at: string | null;
  responded_by: string | null;
};

export type HubProjectUpdateRow = {
  id: string;
  post_id: string;
  author_id: string;
  body: string;
  status: HubProjectStatus | null;
  created_at: string;
};

export type HubReportRow = {
  id: string;
  reporter_id: string;
  post_id: string | null;
  comment_id: string | null;
  reason: HubReportReason;
  details: string | null;
  status: HubReportStatus;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
};

export type HubNotificationRow = {
  id: string;
  user_id: string;
  actor_id: string | null;
  kind: HubNotificationKind;
  post_id: string | null;
  comment_id: string | null;
  body: string;
  read_at: string | null;
  created_at: string;
};

/** Safe directory row from the definer view (never contains email or phone). */
export type HubMemberRow = {
  user_id: string;
  full_name: string;
  avatar_url: string | null;
  bio: string | null;
  institution: string | null;
  year_of_study: string | null;
  skill_level: HubSkillLevel;
  interests: string[];
  interest_slugs: string[];
  onboarding_completed: boolean;
  joined_at: string;
};

export type HubCommunityStatRow = {
  community_id: string;
  interest_id: string;
  name: string;
  description: string | null;
  is_active: boolean;
  interest_slug: string;
  interest_name: string;
  interest_icon: string | null;
  interest_description: string | null;
  sort_order: number;
  member_count: number;
  post_count: number;
};

export type HubPostFeedRow = {
  id: string;
  board: HubBoard;
  community_id: string | null;
  community_name: string | null;
  interest_slug: string | null;
  interest_name: string | null;
  author_id: string;
  author_name: string;
  author_avatar: string | null;
  title: string;
  body: string;
  image_path: string | null;
  tag: HubPostTag;
  status: ModerationStatus;
  is_team_project: boolean;
  project_status: HubProjectStatus;
  like_count: number;
  comment_count: number;
  created_at: string;
  updated_at: string;
};

export type HubCommentViewRow = {
  id: string;
  post_id: string;
  parent_id: string | null;
  author_id: string;
  author_name: string;
  author_avatar: string | null;
  body: string;
  is_solution: boolean;
  status: ModerationStatus;
  created_at: string;
  reply_count: number;
};

export type HubTeamRequestViewRow = {
  id: string;
  post_id: string;
  user_id: string;
  user_name: string;
  user_avatar: string | null;
  message: string | null;
  status: HubRequestStatus;
  created_at: string;
  responded_at: string | null;
};

export type HubProjectUpdateViewRow = {
  id: string;
  post_id: string;
  author_id: string;
  author_name: string;
  author_avatar: string | null;
  body: string;
  status: HubProjectStatus | null;
  created_at: string;
};

export type HubNotificationViewRow = {
  id: string;
  user_id: string;
  actor_id: string | null;
  actor_name: string;
  actor_avatar: string | null;
  kind: HubNotificationKind;
  post_id: string | null;
  comment_id: string | null;
  body: string;
  read_at: string | null;
  created_at: string;
};

// ---------------------------------------------------------------------------
// Academy + core services
// ---------------------------------------------------------------------------
export type CourseTrack = "everyday" | "technical";
export type CourseAvailability = "available" | "coming_soon" | "under_development";
export type ServiceAvailability = "available" | "by_consultation" | "coming_soon";
export type LessonKind = "video" | "reading" | "exercise" | "quiz";
export type MaterialKind = "pdf" | "slides" | "file" | "link";
export type EnrollmentStatus = "active" | "completed" | "waitlist";

export type CourseRow = ContentRow & {
  title_en: string | null;
  summary_en: string | null;
  description_en: string | null;
  duration_en: string | null;
  skills_en: string[];
  topics_en: string[];
  exercises_en: string[];
  track: CourseTrack;
  availability: CourseAvailability;
  skills: string[];
  topics: string[];
  exercises: string[];
  icon: string | null;
  photo_key: string | null;
};

export type ServiceRow = ContentRow & {
  title_en: string | null;
  summary_en: string | null;
  description_en: string | null;
  offerings_en: string[];
  availability: ServiceAvailability;
  offerings: string[];
  icon: string | null;
  photo_key: string | null;
};

export type CourseCategoryRow = {
  id: string;
  slug: string;
  code: string | null;
  name: string;
  description: string | null;
  track: CourseTrack;
  icon: string | null;
  sort_order: number;
  created_at: string;
};

export type CourseLessonRow = {
  id: string;
  course_id: string;
  title: string;
  summary: string | null;
  kind: LessonKind;
  video_url: string | null;
  content: string | null;
  duration_minutes: number | null;
  sort_order: number;
  is_preview: boolean;
  status: ContentStatus;
  created_at: string;
  updated_at: string;
};

export type CourseLessonOutlineRow = Pick<
  CourseLessonRow,
  "id" | "course_id" | "title" | "kind" | "duration_minutes" | "sort_order" | "is_preview"
>;

export type CourseMaterialRow = {
  id: string;
  course_id: string;
  title: string;
  kind: MaterialKind;
  /** Web link; null when the material is an uploaded file. */
  url: string | null;
  /** Object path in the private "course-materials" bucket for uploaded files. */
  file_path: string | null;
  file_name: string | null;
  file_size: number | null;
  members_only: boolean;
  sort_order: number;
  created_at: string;
};

export type CourseEnrollmentRow = {
  id: string;
  course_id: string;
  user_id: string;
  status: EnrollmentStatus;
  progress_percent: number;
  created_at: string;
  completed_at: string | null;
};

export type LessonProgressRow = {
  user_id: string;
  lesson_id: string;
  course_id: string;
  completed_at: string;
};

export type ServiceRequestRow = {
  id: string;
  service_id: string | null;
  service_title: string;
  request_type: "service" | "quote";
  name: string;
  email: string;
  phone: string | null;
  organization: string | null;
  budget: string | null;
  timeline: string | null;
  message: string;
  status: EnquiryStatus;
  admin_notes: string | null;
  handled_at: string | null;
  handled_by: string | null;
  user_id: string | null;
  created_at: string;
};

// ---------------------------------------------------------------------------
// Team space
// ---------------------------------------------------------------------------
export type TeamUpdateKind = "tangazo" | "tukio" | "fursa" | "rasilimali";

export type TeamUpdateRow = {
  id: string;
  interest_id: string;
  kind: TeamUpdateKind;
  title: string;
  body: string;
  title_en: string | null;
  body_en: string | null;
  event_at: string | null;
  location: string | null;
  link_url: string | null;
  is_pinned: boolean;
  is_published: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type NewsletterSubscriberRow = {
  id: string;
  email: string;
  language: "sw" | "en";
  source: string | null;
  created_at: string;
};

export type TeamMeetingRow = {
  id: string;
  interest_id: string;
  title: string;
  description: string | null;
  meet_url: string;
  starts_at: string;
  ends_at: string;
  status: "scheduled" | "cancelled";
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type TeamMeetingFeedRow = TeamMeetingRow & {
  organizer_name: string;
  organizer_avatar: string | null;
};

export type LibraryQuestionRow = {
  id: string;
  course_id: string;
  question: string;
  question_en: string | null;
  options: string[];
  options_en: string[] | null;
  correct_index: number;
  explanation: string | null;
  explanation_en: string | null;
  status: ContentStatus;
  sort_order: number;
  created_by: string | null;
  created_at: string;
  updated_at: string;
};

export type PracticeResultRow = {
  id: string;
  user_id: string;
  course_id: string;
  score: number;
  total: number;
  created_at: string;
};

export type StudyNoteRow = {
  id: string;
  user_id: string;
  course_id: string | null;
  title: string;
  body: string;
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
};

export type SimulationKind = "builtin" | "embed" | "link";
export type SimulationCategory =
  | "electronics"
  | "arduino-iot"
  | "robotics"
  | "networking"
  | "power-energy"
  | "programming"
  | "other";

export type SimulationRow = {
  id: string;
  slug: string | null;
  title: string;
  title_en: string | null;
  description: string;
  description_en: string | null;
  kind: SimulationKind;
  url: string | null;
  builtin_key: string | null;
  category: SimulationCategory;
  course_id: string | null;
  credit: string | null;
  credit_url: string | null;
  status: "pending" | "approved" | "rejected";
  review_note: string | null;
  /** Step-by-step tasks, one per line. */
  instructions: string | null;
  instructions_en: string | null;
  is_featured: boolean;
  sort_order: number;
  submitted_by: string | null;
  created_at: string;
  updated_at: string;
};

export type SimulationFeedRow = SimulationRow & { submitter_name: string };

export type NewsVideo =
  | { kind: "upload"; path: string; title?: string | null }
  | { kind: "link"; url: string; title?: string | null };

export type NewsCategory = "habari" | "matukio" | "matangazo" | "mafanikio";

export type NewsRow = {
  id: string;
  title: string;
  title_en: string | null;
  slug: string;
  summary: string | null;
  summary_en: string | null;
  body: string | null;
  body_en: string | null;
  category: NewsCategory;
  event_date: string | null;
  location: string | null;
  cover_image: string | null;
  images: ContentImage[];
  videos: NewsVideo[];
  status: ContentStatus;
  featured: boolean;
  created_by: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
};

export type CatalogItemImageRow = {
  category: string;
  item: string;
  image_path: string;
  updated_by: string | null;
  updated_at: string;
};

type AdminTables = {
  catalog_item_images: TableDef<CatalogItemImageRow>;
  news_posts: TableDef<NewsRow>;
  simulations: TableDef<SimulationRow>;
  team_updates: TableDef<TeamUpdateRow>;
  team_meetings: TableDef<TeamMeetingRow>;
  library_questions: TableDef<LibraryQuestionRow>;
  practice_results: TableDef<PracticeResultRow>;
  study_notes: TableDef<StudyNoteRow>;
  newsletter_subscribers: TableDef<NewsletterSubscriberRow>;
  projects: TableDef<ProjectRow>;
  products: TableDef<ContentRow>;
  services: TableDef<ServiceRow>;
  courses: TableDef<CourseRow>;
  course_categories: TableDef<CourseCategoryRow>;
  course_lessons: TableDef<CourseLessonRow>;
  course_materials: TableDef<CourseMaterialRow>;
  course_enrollments: TableDef<CourseEnrollmentRow>;
  lesson_progress: TableDef<LessonProgressRow>;
  service_requests: TableDef<ServiceRequestRow>;
  discussions: TableDef<DiscussionRow>;
  discussion_comments: TableDef<CommentRow>;
  hub_restrictions: TableDef<RestrictionRow>;
  admin_audit_log: TableDef<{
    id: number;
    actor_id: string | null;
    action: string;
    entity: string;
    entity_id: string | null;
    details: Record<string, unknown>;
    created_at: string;
  }>;
  // Student Hub
  hub_interests: TableDef<HubInterestRow>;
  communities: TableDef<CommunityRow>;
  profiles_extra: TableDef<ProfilesExtraRow>;
  student_interests: TableDef<StudentInterestRow>;
  community_members: TableDef<CommunityMemberRow>;
  hub_posts: TableDef<HubPostRow>;
  hub_comments: TableDef<HubCommentRow>;
  hub_post_likes: TableDef<HubPostLikeRow>;
  hub_team_requests: TableDef<HubTeamRequestRow>;
  hub_project_updates: TableDef<HubProjectUpdateRow>;
  hub_reports: TableDef<HubReportRow>;
  hub_notifications: TableDef<HubNotificationRow>;
};

type HubViews = {
  hub_member_directory: { Row: HubMemberRow; Relationships: [] };
  hub_community_stats: { Row: HubCommunityStatRow; Relationships: [] };
  hub_post_feed: { Row: HubPostFeedRow; Relationships: [] };
  team_meeting_feed: { Row: TeamMeetingFeedRow; Relationships: [] };
  simulation_feed: { Row: SimulationFeedRow; Relationships: [] };
  hub_comments_with_author: { Row: HubCommentViewRow; Relationships: [] };
  hub_team_requests_with_author: { Row: HubTeamRequestViewRow; Relationships: [] };
  hub_project_updates_with_author: { Row: HubProjectUpdateViewRow; Relationships: [] };
  hub_notifications_with_actor: { Row: HubNotificationViewRow; Relationships: [] };
  course_lesson_outline: { Row: CourseLessonOutlineRow; Relationships: [] };
};

type AdminFunctions = {
  admin_set_user_role: { Args: { _user_id: string; _role: UserRole }; Returns: undefined };
  admin_set_user_active: { Args: { _user_id: string; _active: boolean }; Returns: undefined };
  is_content_manager: { Args: Record<string, never>; Returns: boolean };
  can_post_in_hub: { Args: Record<string, never>; Returns: boolean };
  has_role: {
    Args: { _user_id: string; _role: UserRole };
    Returns: boolean;
  };
  is_admin: { Args: { _user_id: string }; Returns: boolean };
  is_community_member: { Args: { _community_id: string }; Returns: boolean };
  hub_can_access_post: { Args: { _post_id: string }; Returns: boolean };
  hub_is_post_author: { Args: { _post_id: string }; Returns: boolean };
  hub_is_team_member: { Args: { _post_id: string }; Returns: boolean };
  hub_is_team_project: { Args: { _post_id: string }; Returns: boolean };
  hub_toggle_solution: { Args: { p_comment_id: string }; Returns: undefined };
  hub_set_primary_team: { Args: { p_interest_id: string }; Returns: undefined };
  course_enroll: { Args: { p_course_id: string }; Returns: EnrollmentStatus };
  course_set_lesson_done: { Args: { p_lesson_id: string; p_done: boolean }; Returns: number };
  is_enrolled: { Args: { p_course_id: string }; Returns: boolean };
  is_team_member: { Args: { _interest_id: string }; Returns: boolean };
  newsletter_subscribe: {
    Args: { p_email: string; p_language?: string; p_source?: string | null };
    Returns: undefined;
  };
  hub_set_team_membership: {
    Args: { p_interest_id: string; p_join: boolean };
    Returns: undefined;
  };
};

type ExtendedProfiles = {
  profiles: TableDef<ProfileRow>;
  user_roles: TableDef<UserRoleRow>;
  contact_inquiries: TableDef<EnquiryRow>;
};

export type AdminDatabase = {
  public: {
    Tables: GeneratedDatabase["public"]["Tables"] & ExtendedProfiles & AdminTables;
    Views: GeneratedDatabase["public"]["Views"] & HubViews;
    Functions: GeneratedDatabase["public"]["Functions"] & AdminFunctions;
    Enums: GeneratedDatabase["public"]["Enums"] & {
      content_status: ContentStatus;
      moderation_status: ModerationStatus;
      enquiry_status: EnquiryStatus;
      hub_restriction_kind: RestrictionKind;
      hub_skill_level: HubSkillLevel;
      hub_post_tag: HubPostTag;
      hub_project_status: HubProjectStatus;
      hub_request_status: HubRequestStatus;
      hub_report_reason: HubReportReason;
      hub_report_status: HubReportStatus;
      hub_notification_kind: HubNotificationKind;
    };
    CompositeTypes: GeneratedDatabase["public"]["CompositeTypes"];
  };
};

/** Typed Supabase client that also knows the admin tables. */
export const db = generatedClient as unknown as SupabaseClient<AdminDatabase>;

/** Content tables that share the same editor shape. */
export type ContentTable = "products" | "services" | "courses";

/** Storage bucket per content table. */
export const BUCKETS: Record<"projects" | ContentTable, string> = {
  projects: "project-images",
  products: "product-images",
  services: "service-images",
  courses: "course-images",
};

/** Public bucket for news photos and videos. */
export const NEWS_BUCKET = "news-media";

/** Bucket for Student Hub post photos. */
export const HUB_BUCKET = "hub-images";

export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** Safely parse a jsonb list of strings (skills, topics, offerings...). */
export function asStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim() !== "");
}

/** Safely parse a jsonb `images` / `components` value coming from Postgres. */
export function asImages(value: unknown): ContentImage[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const path = typeof record["path"] === "string" ? record["path"] : null;
    if (!path) return [];
    const alt = typeof record["alt"] === "string" ? record["alt"] : "";
    return [{ path, alt }];
  });
}

export function asComponents(value: unknown): ProjectComponent[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const name = typeof record["name"] === "string" ? record["name"] : "";
    if (!name.trim()) return [];
    const qtyValue = record["qty"];
    const qty = typeof qtyValue === "number" ? qtyValue : Number(qtyValue);
    return [{ name, qty: Number.isFinite(qty) && qty > 0 ? Math.floor(qty) : 1 }];
  });
}

/** Turn a title into a url-safe slug. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Human readable Supabase/Postgres error for a toast. */
export function dbErrorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.includes("TEAM_INACTIVE")) {
      return tStatic("Timu hii haipokei wanachama wapya kwa sasa.");
    }
    if (typeof message === "string" && message.trim()) return message;
  }
  return fallback;
}
