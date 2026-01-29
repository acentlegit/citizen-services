# AWS Deployment Guide: S3 + EC2 (PuTTY & WinSCP)

This guide explains how to deploy the **CSA (Citizen Services)** app to AWS using:
- **S3** – static frontend (React build)
- **EC2** – Node.js backend (Express + MongoDB)
- **PuTTY** – SSH into EC2 (Windows)
- **WinSCP** – Upload files to EC2 (Windows)

---

## 1. What Goes Where

### Files for S3 (frontend – static website)

Upload the **contents** of the `frontend/dist/` folder (created by `npm run build`):

| Path in `dist/` | Description |
|-----------------|-------------|
| `index.html` | Main HTML |
| `assets/*.js` | JS bundles (e.g. `index-xxxxx.js`) |
| `assets/*.css` | CSS bundles (e.g. `index-xxxxx.css`) |
| `vite.svg` | Favicon (from `public/`) |

**Do not upload:** `frontend/src/`, `node_modules/`, `package.json`, etc. Only the built `dist/` output.

---

### Files for EC2 (backend – Node.js API)

Upload these from the `backend/` folder:

| File / folder | Upload? | Notes |
|---------------|---------|--------|
| `server.js` | ✅ Yes | Main app |
| `package.json` | ✅ Yes | Dependencies |
| `package-lock.json` | ✅ Yes | Lockfile |
| `.env` | ✅ Yes | Create/edit on EC2 with production values (see below) |
| `node_modules/` | ❌ No | Run `npm install` (or `npm ci`) on EC2 |

**On EC2 you will:**  
`npm install --production` (or `npm ci`) to create `node_modules` from `package.json`.

---

## 2. Prerequisites

- AWS account
- [PuTTY](https://www.putty.org/) + [PuTTYgen](https://www.putty.org/)
- [WinSCP](https://winscp.net/)
- EC2 key pair `.pem` from AWS
- Node.js 18+ on your PC (for building frontend)

---

## 3. EC2 Setup

### 3.1 Launch EC2

1. **AMI:** Ubuntu 22.04 LTS (or 24.04).
2. **Instance type:** e.g. `t2.micro` (free tier).
3. **Key pair:** Create/download `.pem`. Save it (e.g. `csa-key.pem`).
4. **Security group:**
   - **22 (SSH)** – Your IP (or `0.0.0.0/0` only for testing).
   - **5000 (HTTP)** – `0.0.0.0/0` so the frontend (S3) can call the API.
5. **Storage:** 8–20 GB.
6. Launch and note the **Public IP** (e.g. `3.xxx.xxx.xxx`).

### 3.2 Convert `.pem` to `.ppk` (for PuTTY / WinSCP)

1. Open **PuTTYgen**.
2. **Conversions → Load key** → select `csa-key.pem`.
3. **Save private key** → save as `csa-key.ppk` (overwrite “PuTTY” format if asked).

---

## 4. Connect with PuTTY and Prepare EC2

### 4.1 PuTTY

1. **Host:** `ubuntu@<EC2-PUBLIC-IP>` (e.g. `ubuntu@3.xxx.xxx.xxx`).
2. **Connection → SSH → Auth → Credentials:** Browse to `csa-key.ppk`.
3. **Open** and accept the host key.

### 4.2 Install Node.js and (optional) MongoDB on EC2

In the PuTTY session:

```bash
# Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify
node -v   # v20.x
npm -v
```

**MongoDB options:**

- **A) MongoDB on EC2 (simple for learning):**
  ```bash
  sudo apt-get update
  sudo apt-get install -y mongodb
  sudo systemctl start mongodb
  sudo systemctl enable mongodb
  ```
  Use in `.env`: `MONGO_URI=mongodb://127.0.0.1:27017/csa`

- **B) MongoDB Atlas (recommended for production):**  
  Create a cluster, get a connection string, and use it in `.env` as `MONGO_URI=...`.

### 4.3 Create app directory on EC2

```bash
mkdir -p ~/csa-backend
cd ~/csa-backend
```

---

## 5. Upload Backend to EC2 with WinSCP

### 5.1 WinSCP

1. **File protocol:** SCP.
2. **Host:** `<EC2-PUBLIC-IP>`.
3. **User:** `ubuntu`.
4. **Advanced → SSH → Authentication → Private key:** `csa-key.ppk`.
5. **Login.**

### 5.2 What to upload

From your project `backend/` folder, upload into `~/csa-backend` on EC2:

- `server.js`
- `package.json`
- `package-lock.json`

**Do not upload** `node_modules` or `.env` from your PC. Create `.env` on the server.

### 5.3 Create `.env` on EC2

In PuTTY (or WinSCP’s terminal):

```bash
cd ~/csa-backend
nano .env
```

Paste (replace with your values):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/csa
JWT_SECRET=your-strong-secret-here
CORS_ORIGIN=http://YOUR-S3-WEBSITE-URL
```

- If using **MongoDB Atlas:** set `MONGO_URI` to the Atlas connection string.
- Replace `YOUR-S3-WEBSITE-URL` with your S3 website URL (you’ll get it after creating the bucket). Example:  
  `http://csa-frontend.s3-website-us-east-1.amazonaws.com`

Save (`Ctrl+O`, Enter) and exit (`Ctrl+X`).

### 5.4 Install deps and run backend

```bash
cd ~/csa-backend
npm install --production
node server.js
```

Check: `curl http://localhost:5000` (or from your PC: `http://<EC2-IP>:5000`).  
To keep it running after you close PuTTY, use **PM2**:

```bash
sudo npm install -g pm2
pm2 start server.js --name csa-api
pm2 save
pm2 startup
```

Your API base URL will be: **`http://<EC2-PUBLIC-IP>:5000`**. Use this when building the frontend.

---

## 6. Build Frontend for Production

On your **Windows PC** (in the project folder):

```powershell
cd c:\Users\SHARMILA\Desktop\csa\frontend
```

Set the API URL to your EC2 (replace with your EC2 public IP):

```powershell
$env:VITE_API_URL="http://<EC2-PUBLIC-IP>:5000"
npm run build
```

Example:

```powershell
$env:VITE_API_URL="http://3.xxx.xxx.xxx:5000"
npm run build
```

This creates `frontend/dist/` with:

- `index.html`
- `assets/*.js`, `assets/*.css`
- `vite.svg` (if in `public/`)

---

## 7. S3 Setup and Upload (Frontend)

### 7.1 Create bucket

1. S3 → **Create bucket**.
2. **Name:** e.g. `csa-frontend-unique` (must be globally unique).
3. **Region:** Same as EC2 (e.g. `us-east-1`).
4. **Block Public Access:** Uncheck “Block all public access” and confirm (needed for static hosting).
5. Create bucket.

### 7.2 Enable static website hosting

1. Bucket → **Properties**.
2. **Static website hosting** → **Edit**.
3. **Enable**.
4. **Hosting type:** Host a static website.
5. **Index document:** `index.html`.
6. **Error document:** `index.html` (for React Router / SPA).
7. **Save changes.**

Note the **Bucket website endpoint**, e.g.:  
`http://csa-frontend-unique.s3-website-us-east-1.amazonaws.com`

### 7.3 Bucket policy (public read)

Bucket → **Permissions** → **Bucket policy** → **Edit**:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::csa-frontend-unique/*"
    }
  ]
}
```

Replace `csa-frontend-unique` with your bucket name. Save.

### 7.4 Upload `dist/` contents to S3

1. Bucket → **Objects** → **Upload**.
2. **Add files** → select **all files and folders inside** `frontend/dist/`:
   - `index.html` (at root of bucket)
   - `assets/` folder (with all `.js`, `.css`)
   - `vite.svg` (if present)

Do **not** upload the `dist` folder itself; upload the **contents** so `index.html` is at the bucket root.

3. **Upload.**

### 7.5 CORS on S3 (if you use direct S3 links for assets)

For plain static hosting it’s often not required. If you need CORS:

Bucket → **Permissions** → **CORS**:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedOrigins": ["*"],
    "ExposeHeaders": []
  }
]
```

---

## 8. Point Frontend to Backend and CORS

- Frontend already uses `VITE_API_URL` (from the build step) to call `http://<EC2-IP>:5000`.
- On EC2, `CORS_ORIGIN` in `.env` must allow your S3 website URL.

Set in `backend/.env` on EC2:

```env
CORS_ORIGIN=http://csa-frontend-unique.s3-website-us-east-1.amazonaws.com
```

(Use your real S3 website URL.)  
Restart the backend:

```bash
pm2 restart csa-api
```

---

## 9. Summary: Files by Destination

### S3 (from `frontend/dist/` after `npm run build`)

| Upload to S3 (bucket root) | Source |
|----------------------------|--------|
| `index.html`               | `frontend/dist/index.html` |
| `assets/*.js`              | `frontend/dist/assets/*.js` |
| `assets/*.css`             | `frontend/dist/assets/*.css` |
| `vite.svg`                 | `frontend/dist/vite.svg` |

### EC2 (into `~/csa-backend`)

| Upload to EC2   | Source                |
|-----------------|-----------------------|
| `server.js`     | `backend/server.js`   |
| `package.json`  | `backend/package.json`|
| `package-lock.json` | `backend/package-lock.json` |
| `.env`          | Create on EC2 (do not copy from dev) |

**Do not upload to EC2:** `node_modules`, `frontend/`, or `.env` from your dev machine.

---

## 10. Quick Checks

| Step | Check |
|------|--------|
| EC2 API | `http://<EC2-IP>:5000` in browser or Postman (may get 404 for `/`, but `/api/login` should respond). |
| S3 site | Open `http://<bucket>.s3-website-<region>.amazonaws.com` and test Login/Signup. |
| CORS | If login fails from S3 with CORS errors, fix `CORS_ORIGIN` in `.env` and restart `pm2`. |
| MongoDB | If API returns 500 on login/signup, check `MONGO_URI` and that MongoDB is running (or Atlas is reachable). |

---

## 11. Optional: Domain and HTTPS

- **Frontend:** Put **CloudFront** in front of the S3 website and use a custom domain + ACM certificate.
- **Backend:** Put **Application Load Balancer** or **API Gateway** in front of EC2, or use **Nginx** on EC2 as reverse proxy with **Let’s Encrypt** for HTTPS on a domain.

For the first deployment, the S3 website URL and `http://<EC2-IP>:5000` are enough to validate the full flow with PuTTY and WinSCP.
