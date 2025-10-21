#!/usr/bin/env python3
"""
Smart Mode Toggle Script for AROGO Medical Assistant

Modes:
- development: Intelligent responses, no AI credits consumed
- smart: Try AI first, intelligent fallback on failure  
- production: Full AI usage with credit consumption
"""

import os
import sys
from pathlib import Path

def read_env_file():
    """Read current .env file content."""
    env_path = Path(".env")
    if not env_path.exists():
        print("❌ .env file not found!")
        return None
    
    with open(env_path, 'r') as f:
        return f.read()

def write_env_file(content):
    """Write updated .env file content."""
    env_path = Path(".env")
    with open(env_path, 'w') as f:
        f.write(content)

def get_current_mode():
    """Get current environment mode."""
    content = read_env_file()
    if not content:
        return None
    
    for line in content.split('\n'):
        if line.startswith('ENVIRONMENT='):
            return line.split('=')[1].strip()
    return 'development'  # default

def set_mode(new_mode):
    """Set new environment mode."""
    content = read_env_file()
    if not content:
        return False
    
    lines = content.split('\n')
    updated = False
    
    for i, line in enumerate(lines):
        if line.startswith('ENVIRONMENT='):
            lines[i] = f'ENVIRONMENT={new_mode}'
            updated = True
            break
    
    if not updated:
        # Add ENVIRONMENT line if not found
        lines.append(f'ENVIRONMENT={new_mode}')
    
    write_env_file('\n'.join(lines))
    return True

def main():
    """Main function to handle mode switching."""
    current_mode = get_current_mode()
    
    if len(sys.argv) > 1:
        # Mode specified as argument
        new_mode = sys.argv[1].lower()
        if new_mode not in ['development', 'smart', 'production']:
            print("❌ Invalid mode. Use: development, smart, or production")
            sys.exit(1)
    else:
        # Interactive mode selection
        print("🏥 AROGO Medical Assistant - Mode Selection")
        print("=" * 50)
        print(f"Current mode: {current_mode}")
        print()
        print("Available modes:")
        print("1. development  - Intelligent responses, no AI credits used")
        print("2. smart        - AI when available, intelligent fallback")  
        print("3. production   - Full AI usage (consumes credits)")
        print()
        
        choice = input("Select mode (1-3): ").strip()
        mode_map = {'1': 'development', '2': 'smart', '3': 'production'}
        
        if choice not in mode_map:
            print("❌ Invalid choice!")
            sys.exit(1)
        
        new_mode = mode_map[choice]
    
    if set_mode(new_mode):
        print(f"✅ Mode changed to: {new_mode}")
        
        # Mode descriptions
        descriptions = {
            'development': "🛡️ Credit protection active - intelligent responses without AI costs",
            'smart': "🧠 Balanced mode - AI when available, smart fallback when not",
            'production': "🚀 Full AI power - best responses but consumes credits"
        }
        
        print(f"   {descriptions[new_mode]}")
        print()
        print("💡 Restart the backend server to apply changes:")
        print("   cd backend && python -m uvicorn app.main:app --reload")
    else:
        print("❌ Failed to update .env file")

if __name__ == "__main__":
    main()