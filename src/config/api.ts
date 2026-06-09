export const PLANT_ID_API_CONFIG = {
  baseUrl: 'https://api.plant.id/v2',
  endpoints: {
    identify: '/identify'
  },
  defaultOptions: {
    modifiers: ["crops_fast", "similar_images"],
    plant_language: "en",
    plant_details: [
      "common_names",
      "url",
      "name_authority",
      "wiki_description",
      "taxonomy",
      "synonyms"
    ]
  }
};