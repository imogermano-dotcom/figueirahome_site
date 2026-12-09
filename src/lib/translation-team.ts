import type { TeamMember } from "./team";
import { currentTranslation, type StoredTranslation, type TranslationLocale, type TranslationSegment } from "./translation-contract";

/** Only copy already published in the site's profiles. Names, phone numbers,
 * email addresses, aliases and image paths are never separate model inputs. */
export function teamTranslationSegments(member:TeamMember):TranslationSegment[] {
  const result:TranslationSegment[] = [];
  if (member.role?.trim()) result.push({ id:"role", text:member.role });
  if (member.bio.trim()) result.push({ id:"bio", text:member.bio });
  member.profile_bio?.forEach((text,index) => { if (text.trim()) result.push({ id:`profile.${index}`, text }); });
  return result;
}

export async function applyTeamTranslation(member:TeamMember, locale:TranslationLocale, glossaryVersion:string, stored:StoredTranslation | null) {
  const source = teamTranslationSegments(member);
  if (!source.length) return { member, translated:false };
  const segments = await currentTranslation(source, locale, glossaryVersion, stored);
  if (!segments) return { member, translated:false };
  const text = new Map(segments.map((segment) => [segment.id, segment.text]));
  return { translated:true, member:{
    ...member,
    role:member.role === null ? null : text.get("role") ?? member.role,
    bio:text.get("bio") ?? member.bio,
    profile_bio:member.profile_bio?.map((paragraph,index) => text.get(`profile.${index}`) ?? paragraph),
  } };
}
