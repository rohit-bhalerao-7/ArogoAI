// src/services/bhasiniService.js

/**
 * Bhasini API Service for Language Detection and Translation
 * 
 * To set up Bhasini API access:
 * 1. Register at https://bhashini.gov.in/
 * 2. Get API credentials from the developer portal
 * 3. Add the following to your .env file:
 *    REACT_APP_BHASINI_API_KEY=your_api_key_here
 *    REACT_APP_BHASINI_USER_ID=your_user_id_here
 *    REACT_APP_BHASINI_BASE_URL=https://meity-auth.ulcacontrib.org
 */

class BhasiniService {
  constructor() {
    this.apiKey = process.env.REACT_APP_BHASINI_API_KEY;
    this.userId = process.env.REACT_APP_BHASINI_USER_ID;
    this.baseUrl = process.env.REACT_APP_BHASINI_BASE_URL || 'https://meity-auth.ulcacontrib.org';
    
    // Language codes supported by Bhasini
    this.supportedLanguages = {
      'hi': 'Hindi',
      'en': 'English',
      'bn': 'Bengali',
      'te': 'Telugu',
      'ta': 'Tamil',
      'gu': 'Gujarati',
      'kn': 'Kannada',
      'ml': 'Malayalam',
      'mr': 'Marathi',
      'or': 'Odia',
      'pa': 'Punjabi',
      'as': 'Assamese',
      'ur': 'Urdu'
    };
  }

  /**
   * Get authentication token from Bhasini
   */
  async getAuthToken() {
    try {
      const response = await fetch(`${this.baseUrl}/ulca/apis/v0/model/getModelsPipeline`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'userID': this.userId,
          'ulcaApiKey': this.apiKey
        },
        body: JSON.stringify({
          "pipelineTasks": [
            {
              "taskType": "translation",
              "config": {
                "language": {
                  "sourceLanguage": "hi",
                  "targetLanguage": "en"
                }
              }
            }
          ],
          "pipelineRequestConfig": {
            "pipelineId": "64392f96daac500b55c543cd"
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Authentication failed: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Bhasini authentication error:', error);
      throw error;
    }
  }

  /**
   * Detect language from text input
   */
  async detectLanguage(text) {
    try {
      if (!text || text.trim().length === 0) {
        return { language: 'en', confidence: 1.0 };
      }

      // Simple regex-based detection for common patterns
      const patterns = {
        'hi': /[\u0900-\u097F]/, // Devanagari script
        'bn': /[\u0980-\u09FF]/, // Bengali script
        'te': /[\u0C00-\u0C7F]/, // Telugu script
        'ta': /[\u0B80-\u0BFF]/, // Tamil script
        'gu': /[\u0A80-\u0AFF]/, // Gujarati script
        'kn': /[\u0C80-\u0CFF]/, // Kannada script
        'ml': /[\u0D00-\u0D7F]/, // Malayalam script
        'mr': /[\u0900-\u097F]/, // Marathi (also Devanagari)
        'or': /[\u0B00-\u0B7F]/, // Odia script
        'pa': /[\u0A00-\u0A7F]/, // Punjabi script
        'as': /[\u0980-\u09FF]/, // Assamese (also Bengali script)
        'ur': /[\u0600-\u06FF]/, // Arabic script for Urdu
      };

      // Check for script patterns
      for (const [langCode, pattern] of Object.entries(patterns)) {
        if (pattern.test(text)) {
          return {
            language: langCode,
            languageName: this.supportedLanguages[langCode],
            confidence: 0.9,
            detectionMethod: 'script-based'
          };
        }
      }

      // If no script match, assume English
      return {
        language: 'en',
        languageName: 'English',
        confidence: 0.8,
        detectionMethod: 'default'
      };

    } catch (error) {
      console.error('Language detection error:', error);
      // Fallback to English
      return {
        language: 'en',
        languageName: 'English',
        confidence: 0.5,
        detectionMethod: 'fallback'
      };
    }
  }

  /**
   * Translate text using Bhasini API
   */
  async translateText(text, sourceLanguage, targetLanguage = 'en') {
    try {
      if (!this.apiKey || !this.userId) {
        console.warn('Bhasini API credentials not configured. Using mock translation.');
        return {
          translatedText: text,
          sourceLanguage,
          targetLanguage,
          confidence: 0.5,
          method: 'mock'
        };
      }

      // Get auth token first
      const authData = await this.getAuthToken();
      
      if (!authData || !authData.pipelineResponseConfig) {
        throw new Error('Failed to get pipeline configuration');
      }

      const pipelineConfig = authData.pipelineResponseConfig[0];
      const serviceId = pipelineConfig.config[0].serviceId;
      const callbackUrl = pipelineConfig.config[0].callbackUrl;

      // Make translation request
      const translationResponse = await fetch(callbackUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authData.authorizationToken}`
        },
        body: JSON.stringify({
          "pipelineTasks": [
            {
              "taskType": "translation",
              "config": {
                "language": {
                  "sourceLanguage": sourceLanguage,
                  "targetLanguage": targetLanguage
                },
                "serviceId": serviceId
              }
            }
          ],
          "inputData": {
            "input": [
              {
                "source": text
              }
            ]
          }
        })
      });

      const translationData = await translationResponse.json();
      
      if (translationData && translationData.pipelineResponse && translationData.pipelineResponse[0]) {
        const translatedText = translationData.pipelineResponse[0].output[0].target;
        return {
          translatedText,
          sourceLanguage,
          targetLanguage,
          confidence: 0.9,
          method: 'bhasini-api'
        };
      }

      throw new Error('Invalid translation response');

    } catch (error) {
      console.error('Translation error:', error);
      // Fallback to returning original text
      return {
        translatedText: text,
        sourceLanguage,
        targetLanguage,
        confidence: 0.1,
        method: 'fallback',
        error: error.message
      };
    }
  }

  /**
   * Process speech input and detect language
   */
  async processSpeechInput(audioBlob, options = {}) {
    try {
      // This would integrate with browser's Speech Recognition API
      // and then use Bhasini for language detection
      
      if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        throw new Error('Speech recognition not supported in this browser');
      }

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = options.language || 'hi-IN'; // Default to Hindi

      return new Promise((resolve, reject) => {
        recognition.onresult = async (event) => {
          const transcript = event.results[0][0].transcript;
          const confidence = event.results[0][0].confidence;

          // Detect language of the transcript
          const languageDetection = await this.detectLanguage(transcript);

          resolve({
            transcript,
            confidence,
            detectedLanguage: languageDetection,
            timestamp: new Date().toISOString()
          });
        };

        recognition.onerror = (event) => {
          reject(new Error(`Speech recognition error: ${event.error}`));
        };

        recognition.start();
      });

    } catch (error) {
      console.error('Speech processing error:', error);
      throw error;
    }
  }

  /**
   * Get list of supported languages
   */
  getSupportedLanguages() {
    return this.supportedLanguages;
  }

  /**
   * Check if API is properly configured
   */
  isConfigured() {
    return !!(this.apiKey && this.userId);
  }

  /**
   * Get configuration status and instructions
   */
  getConfigurationStatus() {
    return {
      isConfigured: this.isConfigured(),
      hasApiKey: !!this.apiKey,
      hasUserId: !!this.userId,
      instructions: !this.isConfigured() ? [
        "1. Register at https://bhashini.gov.in/",
        "2. Get API credentials from the developer portal",
        "3. Add REACT_APP_BHASINI_API_KEY to your .env file",
        "4. Add REACT_APP_BHASINI_USER_ID to your .env file",
        "5. Restart the development server"
      ] : []
    };
  }
}

const bhasiniService = new BhasiniService();
export default bhasiniService;