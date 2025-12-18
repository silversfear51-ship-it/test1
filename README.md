# AI Image Canvas

A real-time AI image generation canvas built with Next.js and React. Generate stunning images using AI with a beautiful, responsive interface.

## Features

- **Real-time Image Generation**: Generate images from text prompts
- **Interactive Canvas**: Display and interact with generated images
- **Generation History**: Keep track of previously generated images
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Theme**: Beautiful dark-themed UI with Tailwind CSS

## Getting Started

First, install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### Configuration

To use the AI image generation feature, set up your Hugging Face API key:

```bash
export HUGGINGFACE_API_KEY=your_api_key_here
```

The application uses the [Flux.1 Dev](https://huggingface.co/black-forest-labs/FLUX.1-dev) model for image generation.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
