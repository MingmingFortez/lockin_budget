# AI Code Explainer

A lightweight full-stack web application that helps users understand code by generating beginner-friendly explanations using AI.

## Overview

This project allows users to paste a code snippet and receive a structured explanation tailored to their experience level. It was designed as an educational tool to support beginner programmers in learning core programming concepts.

## Features

* Paste any code snippet and receive an explanation
* Select explanation level (beginner or intermediate)
* AI-generated breakdown including:

  * What the code does
  * Key programming concepts
  * Summary of behavior
* Clean and minimal user interface
* Copy-to-clipboard functionality

## Tech Stack

Frontend:

* HTML
* CSS
* JavaScript

Backend:

* Node.js
* Express

AI Integration:

* OpenAI API (gpt-4o-mini)

## How It Works

1. User inputs a code snippet in the frontend
2. The frontend sends a POST request to the backend (`/explain`)
3. The backend formats a prompt and sends it to the OpenAI API
4. The AI returns a structured explanation
5. The explanation is displayed in the UI

## Installation

Clone the repository and install dependencies:

```
npm install
```

## Environment Variables

Create a `.env` file in the root directory and add:

```
OPENAI_API_KEY=your_api_key_here
```

## Running the App

Start the server:

```
npm start
```

Then open:

```
http://localhost:3000
```

## Example

Input:

```
for i in range(5):
    print(i)
```

Output:

* This code uses a loop to repeat an action
* It prints numbers from 0 to 4
* Demonstrates iteration and output

## Motivation

As a computer science student and tutor, I’ve seen how beginners often struggle to understand code beyond copying it. This project explores how AI can be used to support learning by breaking down code into simple, understandable explanations.

## Future Improvements

* Support for multiple programming languages
* Line-by-line explanations
* Interactive quizzes based on input code
* UI enhancements and dark mode
* Deployment for public access

## Note

This project is currently in active development. The current version is a lightweight prototype designed to explore the core idea of using AI to support code comprehension for beginners.

I am in the process of expanding this into a more robust application with improved explanation quality, better handling of longer inputs, and a more refined user experience. The current implementation may occasionally produce limited or inconsistent results due to API usage constraints and token limits, which I am actively working to address.

Future iterations will focus on enhancing reliability, optimizing prompt design, and scaling the system to handle more complex code examples effectively.

