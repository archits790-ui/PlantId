import axios, { AxiosError } from 'axios';
import { PLANT_ID_API_CONFIG } from '../config/api';
import { ApiResponse, ApiError } from '../types/api';
import { PlantIdentificationResponse, IdentifiedPlant } from '../types/plant';
import { cleanBase64Image } from '../utils/imageProcessing';

function createApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string }>;
    return {
      message: axiosError.response?.data?.message || axiosError.message,
      status: axiosError.response?.status,
      details: axiosError.response?.data
    };
  }
  return {
    message: error instanceof Error ? error.message : 'An unknown error occurred'
  };
}

async function makeApiRequest<T>(
  endpoint: string,
  data: unknown
): Promise<ApiResponse<T>> {
  try {
    const response = await axios.post<T>(
      `${PLANT_ID_API_CONFIG.baseUrl}${endpoint}`,
      data,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    return { data: response.data };
  } catch (error) {
    return { data: null as T, error: createApiError(error) };
  }
}

function transformPlantData(response: PlantIdentificationResponse): IdentifiedPlant {
  const suggestion = response.suggestions[0];
  if (!suggestion) {
    throw new Error('No plant matches found');
  }

  const { plant_name, plant_details, probability } = suggestion;

  return {
    name: plant_name,
    scientificName: plant_details.scientific_name || plant_name,
    commonNames: plant_details.common_names || [],
    description: plant_details.wiki_description?.value || 'No description available',
    family: plant_details.taxonomy.family || 'Unknown',
    probability
  };
}

export async function identifyPlant(base64Image: string): Promise<IdentifiedPlant> {
  const apiKey = import.meta.env.VITE_PLANT_ID_API_KEY;
  
  if (!apiKey) {
    throw new Error('Plant.ID API key is not configured');
  }

  const imageData = cleanBase64Image(base64Image);
  
  const requestData = {
    api_key: apiKey,
    images: [imageData],
    ...PLANT_ID_API_CONFIG.defaultOptions
  };

  const { data, error } = await makeApiRequest<PlantIdentificationResponse>(
    PLANT_ID_API_CONFIG.endpoints.identify,
    requestData
  );

  if (error) {
    throw new Error(`Failed to identify plant: ${error.message}`);
  }

  if (!data) {
    throw new Error('No response data received');
  }

  return transformPlantData(data);
}