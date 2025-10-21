/**
 * Convert audio blob to base64 string
 */
export const encodeAudioToBase64 = (audioBlob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = () => {
      const arrayBuffer = reader.result as ArrayBuffer;
      const uint8Array = new Uint8Array(arrayBuffer);
      
      // Convert to base64 in chunks to avoid memory issues
      let binary = '';
      const chunkSize = 0x8000; // 32KB chunks
      
      for (let i = 0; i < uint8Array.length; i += chunkSize) {
        const chunk = uint8Array.subarray(i, Math.min(i + chunkSize, uint8Array.length));
        binary += String.fromCharCode.apply(null, Array.from(chunk));
      }
      
      resolve(btoa(binary));
    };
    
    reader.onerror = () => reject(new Error('Failed to encode audio'));
    reader.readAsArrayBuffer(audioBlob);
  });
};

/**
 * Create audio element from base64 data
 */
export const createAudioFromBase64 = (base64Data: string, mimeType: string = 'audio/webm'): HTMLAudioElement => {
  const audio = new Audio();
  const blob = base64ToBlob(base64Data, mimeType);
  audio.src = URL.createObjectURL(blob);
  return audio;
};

/**
 * Convert base64 string to blob
 */
export const base64ToBlob = (base64: string, mimeType: string): Blob => {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mimeType });
};

/**
 * Format duration in seconds to MM:SS format
 */
export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

/**
 * Check if browser supports audio recording
 */
export const isAudioRecordingSupported = (): boolean => {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
};

/**
 * Get supported MIME types for audio recording
 */
export const getSupportedMimeTypes = (): string[] => {
  const types = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus'
  ];
  
  return types.filter(type => MediaRecorder.isTypeSupported(type));
};