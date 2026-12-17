import os
import ftplib
import sys
from concurrent.futures import ThreadPoolExecutor

# Credentials provided by user or environment variables
env_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env")
if os.path.exists(env_path):
    with open(env_path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip())

FTP_HOST = os.environ.get("FTP_HOST", "ftp.grivetto.eu")
FTP_USER = os.environ.get("FTP_USER", "")
FTP_PASS = os.environ.get("FTP_PASS", "") # Usa le variabili d'ambiente per la password in locale
if not FTP_USER or not FTP_PASS:
    raise SystemExit("FTP_USER/FTP_PASS mancanti: esporta le variabili o crea .env")
LOCAL_DIST_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "dist")

def upload_file(ftp, local_path, remote_path):
    try:
        with open(local_path, 'rb') as f:
            ftp.storbinary(f'STOR {remote_path}', f)
        print(f"Uploaded: {remote_path}")
    except Exception as e:
        print(f"Failed to upload {remote_path}: {e}")

def upload_directory(ftp, local_dir):
    # Walk through the directory content
    for root, dirs, files in os.walk(local_dir):
        # Calculate relative path
        rel_path = os.path.relpath(root, local_dir)
        
        # Skip .well-known
        if ".well-known" in rel_path:
            continue
            
        if rel_path == "." or rel_path == "":
            remote_root = ""
        else:
            remote_root = rel_path.replace("\\", "/")
        
        # Create remote directories
        for d in dirs:
            if d == ".well-known":
                continue
            remote_dir_path = (remote_root + "/" + d) if remote_root else d
            try:
                ftp.mkd(remote_dir_path)
            except:
                pass

        # Upload files
        for f in files:
            local_file_path = os.path.join(root, f)
            remote_file_path = os.path.join(remote_root, f).replace("\\", "/")
            
            # Force overwrite by deleting first if possible
            try:
                ftp.delete(remote_file_path)
            except:
                pass

            with open(local_file_path, 'rb') as file_obj:
                print(f"Uploading {remote_file_path}...")
                ftp.storbinary(f'STOR {remote_file_path}', file_obj)

def main():
    print(f"Connecting to {FTP_HOST} (Plain FTP, Passive Mode)...")
    try:
        ftp = ftplib.FTP(FTP_HOST)
        ftp.login(FTP_USER, FTP_PASS)
        ftp.set_pasv(True) # Force Passive Mode
        print("Authenticated via Plain FTP (Passive Mode).")
    except Exception as e:
        print(f"Connection failed: {e}")
        sys.exit(1)

    print(f"Authenticated.")

    # Verify local dist exists
    if not os.path.exists(LOCAL_DIST_DIR):
        print(f"CRITICAL ERROR: Local dist directory does not exist: {LOCAL_DIST_DIR}")
        print("Did you run 'npm run build'?")
        sys.exit(1)

    print(f"Starting upload from {LOCAL_DIST_DIR}...")
    
    # Force navigation to www.grivetto.eu
    domain = "www.grivetto.eu"
    try:
        print(f"Navigating to {domain}...")
        ftp.cwd(domain)
        print(f"Success. Current dir: {ftp.pwd()}")
    except Exception as e:
        print(f"Could not cwd to {domain}: {e}")
        try:
             print("Trying 'grivetto.eu'...")
             ftp.cwd("grivetto.eu")
             print(f"Success. Current dir: {ftp.pwd()}")
        except:
             print("Could not find domain folder. Trying root upload...")

    # Upload
    try:
        upload_directory(ftp, LOCAL_DIST_DIR)
        print("\nDeployment execution finished.")
    except Exception as e:
         print(f"Upload failed: {e}")
         import traceback
         traceback.print_exc()

    ftp.quit()

if __name__ == "__main__":
    main()
