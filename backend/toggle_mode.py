#!/usr/bin/env python3
"""
Toggle between development and production modes for AI credit management.
"""
import os
import sys

def toggle_mode():
    env_file = '.env'
    
    if not os.path.exists(env_file):
        print("❌ .env file not found!")
        return
    
    # Read current .env file
    with open(env_file, 'r') as f:
        lines = f.readlines()
    
    # Find and toggle ENVIRONMENT line
    for i, line in enumerate(lines):
        if line.startswith('ENVIRONMENT='):
            current_env = line.strip().split('=')[1]
            if current_env == 'development':
                lines[i] = 'ENVIRONMENT=production\n'
                new_env = 'production'
                print("🚀 Switched to PRODUCTION mode")
                print("⚠️  AI providers will now consume credits")
            else:
                lines[i] = 'ENVIRONMENT=development\n'
                new_env = 'development'
                print("🛡️ Switched to DEVELOPMENT mode")
                print("✅ AI providers disabled - no credits consumed")
            break
    else:
        # ENVIRONMENT line not found, add it
        lines.append('ENVIRONMENT=development\n')
        new_env = 'development'
        print("🛡️ Added DEVELOPMENT mode")
        print("✅ AI providers disabled - no credits consumed")
    
    # Write back to .env file
    with open(env_file, 'w') as f:
        f.writelines(lines)
    
    print(f"\n📝 Updated .env file")
    print(f"🔄 Restart your backend server to apply changes")
    print(f"💡 Run this script again to toggle back")

if __name__ == "__main__":
    toggle_mode()