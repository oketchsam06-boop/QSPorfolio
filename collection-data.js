/*
 * Add real entries to the matching array when content is ready.
 * Keep `id` unique within its collection and use a local featuredImage path.
 * Every entry may use: id, title, category, categoryKey, date, year, location,
 * description, featuredImage, imageAlt, searchText, featured, readingTime, media,
 * and details. Research searchText can include the question and subject terms.
 * `categoryKey` must match that collection page's filter key.
 * Project keys: academic-project, practical-assignment, professional-contribution.
 * Experience keys: construction-sites, buildings-infrastructure,
 * industry-events-conversations, professional-experiences.
 * Research keys: construction-technology-digitalisation,
 * construction-economics-commercial-practice, materials-methods-sustainability,
 * african-construction-infrastructure, industry-practices-professional-development.
 * Project detail fields: overview, context, role, approach, outcome, reflections.
 * Experience detail fields: context, encountered, observed, takeaways.
 * Research detail fields: question, subject, findings, implications, perspective,
 * sources, related. Story detail fields: context, story, constructionPerspective,
 * takeaway, peopleProjects, media, credits. Use `basis` for Original reporting,
 * Researched story, or Industry commentary. Optional interview details use
 * details.interviewee = { name, title, photo } and details.qa = [{ question, answer }].
 */
window.collectionEntries = {
    projects: [],
    experiences: [],
    research: [],
    stories: []
};
