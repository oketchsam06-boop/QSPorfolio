/*
 * Gallery content is managed in this file. Add, edit or remove photo records
 * here; categories may be combined. Leave date, location, credit and related
 * links empty when those details are unknown or not applicable.
 */
window.galleryAlbums = [
    {
        id: "construction-perspectives",
        title: "Construction Perspectives",
        introduction: "A developing visual collection of construction work, people, machinery and the built environment.",
        cover: "construction_building.png",
        photoIds: ["building-under-construction", "concrete-site-work", "construction-professionals", "excavator-at-work"]
    }
];

window.galleryPhotos = [
    {
        id: "building-under-construction",
        title: "Building under construction",
        src: "construction_building.png",
        alt: "Multi-storey building structure under construction",
        categories: ["architecture-buildings", "infrastructure-development", "places-perspectives"],
        albumId: "construction-perspectives"
    },
    {
        id: "concrete-site-work",
        title: "Concrete work on site",
        src: "construction_concrete_work.png",
        alt: "Construction workers placing and finishing concrete",
        categories: ["construction-sites", "people-industry-events"],
        albumId: "construction-perspectives"
    },
    {
        id: "construction-professionals",
        title: "Professionals reviewing plans",
        src: "construction_engineers.png",
        alt: "Construction professionals reviewing project plans together",
        categories: ["people-industry-events", "places-perspectives"],
        albumId: "construction-perspectives"
    },
    {
        id: "excavator-at-work",
        title: "Excavator at work",
        src: "construction_excavator.png",
        alt: "Excavator operating at a construction site",
        categories: ["construction-sites", "infrastructure-development", "technology-innovation"],
        albumId: "construction-perspectives"
    }
];
