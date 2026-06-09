export interface PlantTaxonomy {
  family: string;
  genus: string;
  species: string;
}

export interface PlantDetails {
  common_names?: string[];
  scientific_name?: string;
  wiki_description?: {
    value: string;
  };
  taxonomy: PlantTaxonomy;
}

export interface PlantSuggestion {
  plant_name: string;
  plant_details: PlantDetails;
  probability: number;
}

export interface PlantIdentificationResponse {
  suggestions: PlantSuggestion[];
}

export interface IdentifiedPlant {
  name: string;
  scientificName: string;
  commonNames: string[];
  description: string;
  family: string;
  probability: number;
}