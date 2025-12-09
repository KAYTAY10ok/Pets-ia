export enum ResponseType {
  TEXT = 'TEXT',
  CODE = 'CODE',
  IMAGE = 'IMAGE',
}

export interface AiResponse {
  type: ResponseType;
  content: string; // The text, the code, or the base64 image data
  language?: string; // For code
  filename?: string; // For downloads
}

export enum WeatherType {
  SUNNY = 'SUNNY',
  NIGHT = 'NIGHT',
  SUNSET = 'SUNSET',
  SNOW = 'SNOW',
  RAINY = 'RAINY',
}

export interface ChatState {
  isLoading: boolean;
  lastResponse: AiResponse | null;
  error: string | null;
}