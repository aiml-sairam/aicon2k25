#!/usr/bin/env python3
"""
Script to convert all image file extensions to .webp in source code files.
This script will recursively search through all code files and replace
image file extensions (jpg, jpeg, png, svg) with .webp extensions.
"""

import os
import re
import argparse
from pathlib import Path

# File extensions to search in (code files)
CODE_EXTENSIONS = {'.js', '.jsx', '.ts', '.tsx', '.html', '.css', '.scss', '.json', '.md'}

# Image extensions to replace
IMAGE_EXTENSIONS = {'jpg', 'jpeg', 'png', 'svg'}

def should_process_file(file_path):
    """Check if file should be processed based on extension."""
    return file_path.suffix.lower() in CODE_EXTENSIONS

def convert_images_in_content(content, file_path):
    """Convert image file extensions in content to .webp"""
    changes_made = []
    
    # Pattern to match image file references
    # This pattern looks for: filename.extension where extension is jpg|jpeg|png|svg
    # It handles both quoted and unquoted paths
    pattern = r'(["\']?)([^"\'\s]*?)\.({})(["\']?)'.format('|'.join(IMAGE_EXTENSIONS))
    
    def replace_extension(match):
        quote_start = match.group(1)
        filename = match.group(2)
        old_ext = match.group(3)
        quote_end = match.group(4)
        
        # Create new filename with .webp extension
        new_filename = f"{filename}.webp"
        replacement = f"{quote_start}{new_filename}{quote_end}"
        
        # Log the change
        old_filename = f"{filename}.{old_ext}"
        changes_made.append(f"  {old_filename} → {new_filename}")
        
        return replacement
    
    # Replace all image extensions
    new_content = re.sub(pattern, replace_extension, content, flags=re.IGNORECASE)
    
    return new_content, changes_made

def process_file(file_path, dry_run=False):
    """Process a single file to convert image extensions."""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            original_content = f.read()
        
        new_content, changes = convert_images_in_content(original_content, file_path)
        
        if changes:
            print(f"\n📁 {file_path}:")
            for change in changes:
                print(change)
            
            if not dry_run:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"  ✅ Updated {len(changes)} image references")
            else:
                print(f"  🔍 Found {len(changes)} image references (dry run)")
        
        return len(changes)
    
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return 0

def main():
    parser = argparse.ArgumentParser(description='Convert image file extensions to .webp in source code')
    parser.add_argument('--directory', '-d', default='.', help='Directory to search (default: current directory)')
    parser.add_argument('--dry-run', action='store_true', help='Show what would be changed without making changes')
    parser.add_argument('--exclude', nargs='*', default=['node_modules', '.git', 'dist', 'build'], 
                       help='Directories to exclude (default: node_modules .git dist build)')
    
    args = parser.parse_args()
    search_dir = args.directory
    
    print(f"🔍 Searching for image references in: {search_dir}")
    print(f"📝 Code file extensions: {', '.join(sorted(CODE_EXTENSIONS))}")
    print(f"🖼️  Image extensions to convert: {', '.join(sorted(IMAGE_EXTENSIONS))}")
    print(f"🚫 Excluding directories: {', '.join(args.exclude)}")
    
    if args.dry_run:
        print("🔍 DRY RUN MODE - No files will be modified")
    
    print("-" * 60)
    
    total_files_processed = 0
    total_changes = 0
    
    # Walk through all files recursively
    for root, dirs, files in os.walk(search_dir):
        # Remove excluded directories
        dirs[:] = [d for d in dirs if d not in args.exclude]
        
        for file in files:
            file_path = Path(root) / file
            
            if should_process_file(file_path):
                total_files_processed += 1
                changes = process_file(file_path, args.dry_run)
                total_changes += changes
    
    print("-" * 60)
    print(f"📊 Summary:")
    print(f"   Files processed: {total_files_processed}")
    print(f"   Total image references converted: {total_changes}")
    
    if args.dry_run:
        print("\n💡 Run without --dry-run to apply changes")
    elif total_changes > 0:
        print("\n✅ All image references have been converted to .webp!")
    else:
        print("\n📝 No image references found to convert")

if __name__ == "__main__":
    main()
