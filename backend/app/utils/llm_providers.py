"""
Multi-LLM Provider Service for Healthcare Consultation
Supports Gemini, OpenAI ChatGPT, and Anthropic Claude as fallback providers
"""

import logging
import os
from typing import Optional, Dict, Any, List
from dotenv import load_dotenv

load_dotenv()
logger = logging.getLogger(__name__)

class LLMProviderManager:
    """Manages multiple LLM providers with fallback support."""
    
    def __init__(self):
        self.providers = []
        self._initialize_providers()
    
    def _initialize_providers(self):
        """Initialize available LLM providers in order of preference."""
        
        # Check if we're in development mode to avoid consuming credits
        environment = os.getenv('ENVIRONMENT', 'production')
        if environment == 'development':
            logger.info("Running in DEVELOPMENT mode - AI providers disabled to save credits")
            logger.info("Set ENVIRONMENT=production in .env to enable AI providers")
            return
        
        # 1. Gemini (Primary)
        try:
            if os.getenv('GEMINI_API_KEY'):
                import google.generativeai as genai
                genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
                # Try multiple model names for Gemini
                for model_name in ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro', 'models/gemini-1.5-flash', 'models/gemini-1.5-pro']:
                    try:
                        model = genai.GenerativeModel(model_name)
                        # Don't test the model during initialization to save quota
                        self.providers.append({
                            'name': 'gemini',
                            'model': model,
                            'priority': 1,
                            'model_name': model_name
                        })
                        logger.info(f"Gemini model {model_name} initialized successfully")
                        break
                    except Exception as model_error:
                        logger.warning(f"Failed to initialize Gemini model {model_name}: {model_error}")
                        continue
        except Exception as e:
            logger.warning(f"Failed to initialize Gemini: {e}")
        
        # 2. OpenAI (GPT family – can optionally enable GPT-5 if available)
        try:
            if os.getenv('OPENAI_API_KEY'):
                try:
                    import openai

                    # Initialize OpenAI client explicitly
                    client = openai.OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

                    enable_gpt5 = os.getenv('ENABLE_GPT5', 'false').lower() in ('1', 'true', 'yes', 'on')
                    custom_gpt5 = os.getenv('OPENAI_GPT5_MODEL')

                    # Ordered candidate model lists
                    gpt5_candidates: List[str] = []
                    if enable_gpt5:
                        if custom_gpt5:
                            gpt5_candidates.append(custom_gpt5)
                        # Common speculative / emerging GPT-5 model naming conventions
                        gpt5_candidates.extend([
                            'gpt-5-turbo',
                            'gpt-5',
                            'gpt-5-preview',
                            'gpt-5-experimental'
                        ])

                    # Non GPT-5 fallbacks (newest first)
                    standard_candidates: List[str] = [
                        'gpt-4.1',
                        'gpt-4o',
                        'gpt-4-turbo',
                        'gpt-3.5-turbo'
                    ]

                    selected_model = None
                    is_gpt5 = False

                    # Try GPT-5 candidates first if enabled
                    if gpt5_candidates:
                        for m in gpt5_candidates:
                            try:
                                # We do not invoke a completion here to avoid cost; rely on lazy failure in use
                                selected_model = m
                                is_gpt5 = True
                                logger.info(f"Configured OpenAI model candidate (GPT-5 tier): {m}")
                                break
                            except Exception:  # pragma: no cover - defensive
                                continue

                    # If none selected, fallback to standard list
                    if not selected_model:
                        for m in standard_candidates:
                            try:
                                selected_model = m
                                logger.info(f"Configured OpenAI model candidate: {m}")
                                break
                            except Exception:
                                continue

                    if not selected_model:
                        raise RuntimeError("No suitable OpenAI model name could be selected")

                    priority = 1 if is_gpt5 else 2  # GPT-5 (if enabled) sits just beneath Gemini if desired

                    self.providers.append({
                        'name': 'openai',
                        'client': client,
                        'priority': priority,
                        'model_name': selected_model,
                        'is_gpt5': is_gpt5
                    })
                    tier = 'GPT-5 ENABLED' if is_gpt5 else 'standard GPT'
                    logger.info(f"OpenAI initialized using model '{selected_model}' ({tier})")

                except ImportError:
                    logger.warning("OpenAI package not installed. Install with: pip install openai")
                except Exception as openai_error:
                    logger.warning(f"OpenAI initialization failed: {openai_error}")
        except Exception as e:
            logger.warning(f"Failed to initialize OpenAI: {e}")
        
        # 3. Anthropic Claude (Tertiary)
        try:
            if os.getenv('ANTHROPIC_API_KEY'):
                try:
                    import anthropic
                    client = anthropic.Anthropic(api_key=os.getenv('ANTHROPIC_API_KEY'))
                    self.providers.append({
                        'name': 'anthropic',
                        'client': client,
                        'priority': 3,
                        'model_name': 'claude-3-sonnet-20240229'
                    })
                    logger.info("Anthropic Claude initialized successfully")
                except ImportError:
                    logger.warning("Anthropic package not installed. Install with: pip install anthropic")
        except Exception as e:
            logger.warning(f"Failed to initialize Anthropic: {e}")
        
        # Sort providers by priority
        self.providers.sort(key=lambda x: x['priority'])
        logger.info(f"Initialized {len(self.providers)} LLM providers: {[p['name'] for p in self.providers]}")
    
    async def generate_response(self, prompt: str, max_tokens: int = 1000) -> Optional[str]:
        """Generate response using available providers with fallback."""
        
        if not self.providers:
            logger.error("No LLM providers available")
            return None
        
        for provider in self.providers:
            try:
                logger.info(f"Attempting to generate response using {provider['name']}")
                
                if provider['name'] == 'gemini':
                    response = provider['model'].generate_content(prompt)
                    return response.text.strip()
                
                elif provider['name'] == 'openai':
                    response = provider['client'].chat.completions.create(
                        model=provider['model_name'],
                        messages=[
                            {"role": "system", "content": "You are Dr. AROGO, an experienced medical doctor conducting a consultation."},
                            {"role": "user", "content": prompt}
                        ],
                        max_tokens=max_tokens,
                        temperature=0.7
                    )
                    return response.choices[0].message.content.strip()
                
                elif provider['name'] == 'anthropic':
                    response = provider['client'].messages.create(
                        model=provider['model_name'],
                        max_tokens=max_tokens,
                        messages=[
                            {"role": "user", "content": prompt}
                        ]
                    )
                    return response.content[0].text.strip()
                
            except Exception as e:
                logger.error(f"Provider {provider['name']} failed: {e}")
                continue
        
        logger.error("All LLM providers failed")
        return None
    
    def get_available_providers(self) -> list:
        """Get list of available provider names."""
        return [p['name'] for p in self.providers]
    
    def get_primary_provider(self) -> Optional[str]:
        """Get the primary (highest priority) provider name."""
        return self.providers[0]['name'] if self.providers else None
    
    def reload_providers(self):
        """Reload all providers with fresh API keys from environment."""
        logger.info("Reloading LLM providers with fresh API keys...")
        self.providers = []
        load_dotenv()  # Reload environment variables
        self._initialize_providers()
        logger.info(f"Reloaded {len(self.providers)} providers: {[p['name'] for p in self.providers]}")


# Global instance
llm_manager = LLMProviderManager()