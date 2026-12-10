// Real reading time from the post body (about 200 words a minute).
export function readMinutes(post) {
  const words = post.content.map((b) => b.text).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
