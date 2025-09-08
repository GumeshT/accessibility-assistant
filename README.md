## Accessibility Assistant

An AI-powered web app that helps developers and content creators improve web accessibility.
The tool checks text or HTML snippets for accessibility issues, such as:

- Missing or unclear alt text for images

- Complicated, hard-to-read sentences

It then provides AI-generated suggestions to make content more inclusive and user-friendly.

Built with React, styled with TailwindCSS, and powered by the Google Gemini API.

## Demo

Paste some HTML or text and click Check Accessibility.
Example input:
<img src="dog.png"> This text is unnecessarily complicated.

Example output:

- Alt text suggestions:
  - "A dog"
  - "A happy golden retriever playing fetch"
  - alt="" (for decorative images)
- Improved sentence:
  - "This is Buster, our family pet."

## Getting Started

Prerequisites

- Node.js (v18 or later recommended)
- npm

Installation
Clone the repo and install dependencies:
git clone https://github.com/your-username/accessibility-assistant.git
cd accessibility-assistant
npm install

Environment Variables
Create a .env file in the project root and add your Gemini API key:
REACT_APP_GEMINI_API_KEY=your_api_key_here
You can get a free key from Google AI Studio

Run the app
npm start

## Tech Stack

- React – UI framework
- TailwindCSS – styling
- Google Gemini API – AI text generation for accessibility suggestions

## Features

- Detects missing or unclear alt text in images
- Suggests multiple accessibility-friendly options
- Simplifies complex text for better readability
- Clean and responsive UI

## Why This Project

Web accessibility is often overlooked, leaving many users excluded from digital content. This project demonstrates how AI can lower the barrier to adopting accessibility best practices, helping developers and creators build more inclusive websites.

## 📸 Screenshot

Here’s an example of the app in action:
![Accessibility Assistant screenshot](demo-screenshot.png)
