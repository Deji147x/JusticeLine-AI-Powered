# Deployment Guide for JusticeLine

This guide explains how to deploy the JusticeLine demo application to Vercel (Free Tier).

## Prerequisites
- A GitHub account.
- A Vercel account (linked to GitHub).

## Steps

1.  **Push to GitHub**:
    - Initialize a git repository (if not already done):
        ```bash
        git init
        git add .
        git commit -m "Initial commit"
        ```
    - Create a new repository on GitHub.
    - Push your code:
        ```bash
        git remote add origin <your-repo-url>
        git push -u origin main
        ```

2.  **Deploy on Vercel**:
    - Go to [vercel.com/new](https://vercel.com/new).
    - Import your JusticeLine repository.
    - **Framework Preset**: Next.js (should detect automatically).
    - **Root Directory**: `apps/justiceline` (IMPORTANT: Since the app is in a subfolder, you must specify this).
    - Click **Deploy**.

## Configuration
- **Environment Variables**: Use the Vercel dashboard to add variables if you enable real AI features later (e.g., `OPENAI_API_KEY`).

## Demo Script
To demonstrate the app:
1.  Open the deployed URL.
2.  Click "Start Case".
3.  Click "Tap to Speak" and narrate a worker issue (or use the simulated mode).
4.  Wait for the "Simulated AI" to analyze the speech.
5.  Show the "Legal Translation" result.
6.  Navigate to `/dashboard` to show the "Collective Pattern Detection" heatmap.
